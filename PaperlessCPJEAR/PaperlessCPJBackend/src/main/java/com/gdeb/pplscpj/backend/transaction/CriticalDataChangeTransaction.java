package com.gdeb.pplscpj.backend.transaction;

import java.io.UnsupportedEncodingException;
import java.nio.charset.StandardCharsets;
import java.sql.Timestamp;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.bea.httppubsub.json.JSONObject;
import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldItemJson;
import com.gdeb.pplscpj.backend.json.CriticalChangeOqeFieldListJson;
import com.gdeb.pplscpj.backend.json.CriticalDataChangeRequest;
import com.gdeb.pplscpj.backend.json.CriticalDataChangeResponse;
import com.gdeb.pplscpj.backend.json.CutChitDXCJson;
import com.gdeb.pplscpj.backend.json.CutChitDXCRoutingJson;
import com.gdeb.pplscpj.backend.json.NextJobDXCJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.rest.client.HttpResponse;
import com.gdeb.rest.client.RestClient;
import com.gdeb.rest.client.auth.BasicAuth;
import com.gdeb.rest.client.constants.MethodType;

public class CriticalDataChangeTransaction extends Transaction{

	private String xrefId;
	private String currentSeq;
	private String nextSeq;
	private String nextJob = "";
	private String cpjStatus = "";
	private String processType = "";
	private String partialUrl = "https://ebdtw-stg.ebnet.gdeb.com/rest/cpj/signature/signoff/";
	private String cutChitAndNextJobUrl = "https://ebdtw-stg.ebnet.gdeb.com/rest/cpj/routing";
	private final String GET_OVERALL_DATA_QUERY = "SELECT A FROM OverallData A where a.xrefId = :arg1";
	private String output;
	
	public CriticalDataChangeTransaction(EntityManager em, SessionContext sc, String xrefId) {
		super(em, sc);
		this.xrefId = xrefId;
	}

	@Override
	public void execute() {
		
		String user = "";
		String pw = "";
		
		RestClient client = new RestClient(new BasicAuth(user, pw));
		
		System.out.println("CREDENTIALS");
		System.out.println("USER " + user);
		
		cpjStatus = "NOT ISSUED";
		
		Query query = em.createQuery(GET_OVERALL_DATA_QUERY);
		query.setParameter("arg1", xrefId);
		List<OverallData> overallDataRecords = query.getResultList();
		OverallData overallDataRecord = null;
		
		if(overallDataRecords != null && overallDataRecords.size()>0) {
			overallDataRecord = overallDataRecords.get(0);
			currentSeq = overallDataRecord.getCurrentXrefSeq();
			
			Integer nextSequenceI = Integer.parseInt(currentSeq) + 1;
			
			String paddedNextSequence = nextSequenceI.toString();

			// If the next sequence number is less than it needs to be padded with a leading
			// zero to match with ERS sequence number pattern
			if (nextSequenceI < 10) {
				DecimalFormat df = new DecimalFormat("00");
				paddedNextSequence = df.format(nextSequenceI);
			}
			
			nextSeq = paddedNextSequence;
			
			processType = overallDataRecord.getProcessType();
		}
		
		String partialResponse = partialSign(client);
		
		// If the partial Sign was succesful, do a cut chit in the mobile tables
		if(partialResponse != null && partialResponse.equals("Success")) {
			String cutChitResponse = dxcCutChit(client);
			
			if(cutChitResponse != null && cutChitResponse.equals("Success")) {
				
				String nextJobResponse = nextJobService(client);
				
				if(nextJobResponse != null && nextJobResponse.equals("Success")) {
					if(overallDataRecord!=null) {
						updateOverallDataRecord(overallDataRecord);
					}
				}
				else {
					throw new RuntimeException("Next Job service failed");
				}
			}
			else {
				throw new RuntimeException("Cut Chit service failed");
			}
		}
		else {
			throw new RuntimeException("Partial Sign service failed");
		}
		
		CriticalDataChangeResponse responseJson = new CriticalDataChangeResponse();
		responseJson.setXrefId(xrefId);
		responseJson.setXrefSeq(nextSeq);
		responseJson.setNextJob(nextJob);
		responseJson.setProcessType(processType);
		
		
		SimpleResponse response = createResponse(responseJson);
		setOutput(response);
	}
	
	private String nextJobService(RestClient client) {
		
		NextJobDXCJson nextJobRequest = new NextJobDXCJson();
		
		nextJobRequest.setXref(xrefId);
		nextJobRequest.setSeq(nextSeq);
		nextJobRequest.setCpj_status(cpjStatus);
		nextJobRequest.setNext_job(nextJob);

	
		byte[] body = null;
		try {
			String testBody = Chason.getGson().toJson(nextJobRequest);
			System.out.println(testBody);
			body = Chason.getGson().toJson(nextJobRequest).getBytes("UTF-8");
		} catch (UnsupportedEncodingException e) {
			e.printStackTrace();
		}
		
		HttpResponse nextJobResponse = client.newRequest(cutChitAndNextJobUrl).setContentType("application/json; charset=utf-8").setMethodType(MethodType.POST).setAcceptHeader("application/json").setBody(body).execute();
		
		System.out.println("Response code " + nextJobResponse.getResponseCode());
		
		//System.out.println("Response code " + partialResponse.getBody());
		String bytesToString = new String(nextJobResponse.getBody(), StandardCharsets.UTF_8);
		System.out.println(bytesToString);
		//because of the way dxc structures their services, they always return a 200 even if the task failed.
		//we need to step in to the json and grab the "status" JSON object, which contains the "status" field that will be "Failed" or "Success"
		JSONObject jsonResponse = new JSONObject(bytesToString);
		JSONObject statusJson = new JSONObject(jsonResponse.getString("status"));
		String statusString = statusJson.getString("status");
		
		
		
		
		return statusString;
	}
	
	private String partialSign(RestClient client) {
		CriticalDataChangeRequest req = new CriticalDataChangeRequest();
		
		CriticalChangeOqeFieldListJson oqeList = new CriticalChangeOqeFieldListJson();
		
		List<CriticalChangeOqeFieldItemJson> oqe = new ArrayList<>();
		
		req.setSignoffOption("Partial");
		req.setComment("TESTING PARTIAL SERVICE IN SERVICE");
		
		CriticalChangeOqeFieldItemJson testOqe = new CriticalChangeOqeFieldItemJson("Rev Used", "Rev Used", "T", "A", "3", "1");
		
		oqe.add(testOqe);
		
		oqeList.setOqeField(oqe);
		
		req.setOqeFieldList(oqeList);
		
		byte[] body = null;
		try {
			String testBody = Chason.getGson().toJson(req);
			System.out.println(testBody);
			body = Chason.getGson().toJson(req).getBytes("UTF-8");
		} catch (UnsupportedEncodingException e) {
			e.printStackTrace();
		}
		
		String urlWithXref = partialUrl + xrefId;
		
		HttpResponse partialResponse = client.newRequest(urlWithXref).setContentType("application/json; charset=utf-8").setMethodType(MethodType.POST).setAcceptHeader("application/json").setBody(body).execute();
		
		System.out.println("Response code " + partialResponse.getResponseCode());
		
		//System.out.println("Response code " + partialResponse.getBody());
		String bytesToString = new String(partialResponse.getBody(), StandardCharsets.UTF_8);
		System.out.println(bytesToString);
		//because of the way dxc structures their services, they always return a 200 even if the task failed.
		//for this service, there is no "status" json object, just the status field
		JSONObject jsonResponse = new JSONObject(bytesToString);
		//JSONObject statusJson = new JSONObject(jsonResponse.getString("status"));
		String statusString = jsonResponse.getString("status");
		
		
		
		return statusString;
	}
	
	private String dxcCutChit(RestClient client) {
		CutChitDXCJson cutChitRequest = new CutChitDXCJson();
		ArrayList<CutChitDXCRoutingJson> routingList = new ArrayList<>();
		CutChitDXCRoutingJson cutChitRouting = new CutChitDXCRoutingJson("Joint Finish - P2","OPEN");
		routingList.add(cutChitRouting);
		
		cutChitRequest.setXref(xrefId);
		cutChitRequest.setSeq(currentSeq);
		cutChitRequest.setEvent_code("CC");
		cutChitRequest.setCause_code("A");
		cutChitRequest.setReason_code("1");
		cutChitRequest.setReason_and_cause("1A DESIGN ACCESS");
		cutChitRequest.setChange_reason("TEST");
		cutChitRequest.setRouting(routingList);
		
//		  [
//		  {
//			    "operation": "Joint Finish - P1",
//			    "status": "OPEN"
//			  }
//			]
		
		byte[] body = null;
		try {
			String testBody = Chason.getGson().toJson(cutChitRequest);
			System.out.println(testBody);
			body = Chason.getGson().toJson(cutChitRequest).getBytes("UTF-8");
		} catch (UnsupportedEncodingException e) {
			e.printStackTrace();
		}
		
		HttpResponse cutChitResponse = client.newRequest(cutChitAndNextJobUrl).setContentType("application/json; charset=utf-8").setMethodType(MethodType.PUT).setAcceptHeader("application/json").setBody(body).execute();
		
		System.out.println("Response code " + cutChitResponse.getResponseCode());
		
		//System.out.println("Response code " + partialResponse.getBody());
		String bytesToString = new String(cutChitResponse.getBody(), StandardCharsets.UTF_8);
		System.out.println(bytesToString);
		//because of the way dxc structures their services, they always return a 200 even if the task failed.
		//we need to step in to the json and grab the "status" JSON object, which contains the "status" field that will be "Failed" or "Success"
		JSONObject jsonResponse = new JSONObject(bytesToString);
		JSONObject statusJson = new JSONObject(jsonResponse.getString("status"));
		String statusString = statusJson.getString("status");
//		System.out.println("TEST HERE");
//		System.out.println(jsonResponse.getString("status"));
//		System.out.println(statusJson.getString("status"));
		
		
		
		
		return statusString;
	}
	
	private void updateOverallDataRecord(OverallData overallDataRecord) {

		overallDataRecord.setCurrentXrefSeq(nextSeq);
		overallDataRecord.setCurrentRouting("NOT ISSUED");
		overallDataRecord.setStatus("O");

		em.persist(overallDataRecord);
	}
	
	// Do we need to do this for critical change??
	private void insertOrUpdateOverallSeqDataTable(String xref, String sequence, Integer nextSequenceI, String username,
			String processType, String jointNumber, String hull, String nextRouting, Timestamp dateTime,
			String processCode, String processDescription, String deficiencyCode, String deficiencyDescription,
			String comment) {
		Query queryForXref = em
				.createQuery("select a from OverallXrefSeqData a where a.id.xrefId = :arg1 and a.id.xrefSeq = :arg2");

		queryForXref.setParameter("arg1", xref);
		queryForXref.setParameter("arg2", sequence);

		List<OverallXrefSeqData> overallDataList = queryForXref.getResultList();

		OverallXrefSeqData existingRecord = null;

		OverallXrefSeqData overallSeqDataJpa = new OverallXrefSeqData();

		OverallXrefSeqDataPK overallSeqDataPK = new OverallXrefSeqDataPK();

		String paddedNextSequence = nextSequenceI.toString();

		// If the next sequence number is less than it needs to be padded with a leading
		// zero to match with ERS sequence number pattern
		if (nextSequenceI < 10) {
			DecimalFormat df = new DecimalFormat("00");
			paddedNextSequence = df.format(nextSequenceI);
		}

		if (nextRouting != null && nextRouting.equals("NOT ISSUED")) {
			existingRecord = overallDataList.get(0);

			if (existingRecord != null) {
				existingRecord.setDeficiencyCode(deficiencyCode);
				existingRecord.setDeficiencyDescription(deficiencyDescription);
				existingRecord.setOtherDescription(comment);
				existingRecord.setProcessCode(processCode);
				existingRecord.setProcessDescription(processDescription);
				existingRecord.setEventType("CC");
				existingRecord.setLastModifiedUser(username);
				existingRecord.setModifiedTime(dateTime);

				em.merge(existingRecord);
			}
		} else {
			overallSeqDataPK.setXrefId(xref);
			overallSeqDataPK.setXrefSeq(paddedNextSequence);

			overallSeqDataJpa.setId(overallSeqDataPK);
			overallSeqDataJpa.setCreatedTime(dateTime);
			overallSeqDataJpa.setCurrentRouting(nextRouting);
			overallSeqDataJpa.setDeficiencyCode(null);
			overallSeqDataJpa.setDeficiencyDescription(null);
			overallSeqDataJpa.setEventType("CC");
			overallSeqDataJpa.setHull(hull);
			overallSeqDataJpa.setIssuedTime(dateTime);
			overallSeqDataJpa.setJointNo(jointNumber);
			overallSeqDataJpa.setLastModifiedUser(username);
			overallSeqDataJpa.setModifiedTime(dateTime);
			overallSeqDataJpa.setOtherDescription(null);
			overallSeqDataJpa.setProcessCode(null);
			overallSeqDataJpa.setProcessDescription(null);
			overallSeqDataJpa.setProcessType(processType);
			overallSeqDataJpa.setStatus("O");
			overallSeqDataJpa.setCreatedTime(dateTime);
			overallSeqDataJpa.setIssuedTime(dateTime);

			// update the old record, and insert a new one
			if (overallDataList.size() > 0) {
				existingRecord = overallDataList.get(0);

				if (existingRecord != null) {
					existingRecord.setDeficiencyCode(deficiencyCode);
					existingRecord.setDeficiencyDescription(deficiencyDescription);
					existingRecord.setOtherDescription(comment);
					existingRecord.setProcessCode(processCode);
					existingRecord.setProcessDescription(processDescription);
					existingRecord.setEventType("CC");
					existingRecord.setLastModifiedUser(username);
					existingRecord.setModifiedTime(dateTime);

					em.merge(existingRecord);
				}
				em.persist(overallSeqDataJpa);
			}
			// if the xref does not yet exist, we need to insert it into the table
			else {
				em.persist(overallSeqDataJpa);
			}
		}
	}


	private SimpleResponse createResponse(CriticalDataChangeResponse results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response){
		output = Chason.toString(response.generateJson());
	}

	@Override
	public String getOutput() {
		return output;
	}
	
}
