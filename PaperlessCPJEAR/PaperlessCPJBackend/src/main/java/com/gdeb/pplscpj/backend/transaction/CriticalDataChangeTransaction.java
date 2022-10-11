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
import com.gdeb.pplscpj.backend.json.OverallDataJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.config.CPJProperties;
import com.gdeb.pplscpj.config.SystemCheck;
import com.gdeb.pplscpj.db.model.OverallData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqData;
import com.gdeb.pplscpj.db.model.OverallXrefSeqDataPK;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.rest.client.HttpResponse;
import com.gdeb.rest.client.RestClient;
import com.gdeb.rest.client.auth.BasicAuth;
import com.gdeb.rest.client.constants.MethodType;
import com.gdeb.pplscpj.payloadERS.Payload;

import com.gdeb.pplscpj.config.CPJProperties;

public class CriticalDataChangeTransaction extends Transaction{
	
	String xrefId;
	private String mobileEnv;
	private String partialUrl = "/rest/cpj/signature/signoff/";
	private String infoServiceUrl = "/rest/ersso/info/";
	//private String cutChitAndNextJobUrl = "https://ebdtw-stg.ebnet.gdeb.com/rest/cpj/routing";
	private final String GET_SIGNATURES_QUERY = "Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2";
	private final String OVERALL_DATA_QUERY = "Select a from OverallData a where a.xrefId = :arg1";
	private String output;
	
	String currentSeq;
	String jointType;
	String currentNextJobRouting;
	
	public CriticalDataChangeTransaction(EntityManager em, SessionContext sc, String xrefId) {
		super(em, sc);
		
		CPJProperties.loadPropertiesFile();
		
		mobileEnv = CPJProperties.getMobileEnv();
		
		this.xrefId = xrefId;
	}

	@Override
	public void execute() {
		
//		String currentSeq = "";
//		String jointType = "";
		String nextJob = "";
		boolean signaturesExist = false;
		
		String user = CPJProperties.getMobileUser();
		
		RestClient client = new RestClient(new BasicAuth(user, CPJProperties.getMobilePW()));
		
		System.out.println("CREDENTIALS");
		System.out.println("USER " + user);

		
		setInfoServiceValues(client);
		
		Query query = em.createQuery(GET_SIGNATURES_QUERY);
		query.setParameter("arg1", xrefId);
		query.setParameter("arg2", this.currentSeq);
		List<RoutingSignature> signatureRecords = query.getResultList();
		
		if(signatureRecords != null && signatureRecords.size()>0) {
			signaturesExist = true;
			nextJob = "NOT ISSUED";
		}
		
		// if signatures exist, then we have to do a partial sign
		if(signaturesExist == true) {
			String processType = getProcessTypeFromOverallData();
			
			Payload cpjPayload = new Payload(em, signatureRecords, this.jointType, this.currentNextJobRouting, "Partial");
			
			String partialResponse = partialSign(client, cpjPayload);
			
			if(processType !=null && (processType.equals("P2") || processType.equals("P1"))) {
				// If the partial Sign was succesful, do a cut chit in the mobile tables
				if(!partialResponse.equals("Success")) {
					throw new RuntimeException("Partial Sign service failed");
				}
			}
		}
		
		CriticalDataChangeResponse responseJson = new CriticalDataChangeResponse();
		responseJson.setXrefId(xrefId);
		responseJson.setNextJob(nextJob);
		responseJson.setSignaturesExist(signaturesExist);
		
		
		SimpleResponse response = createResponse(responseJson);
		setOutput(response);
	}
	
	private void setInfoServiceValues(RestClient client) {
		
		String urlWithXref = mobileEnv + infoServiceUrl + xrefId;
		
		HttpResponse nextJobResponse = client.newRequest(urlWithXref).setContentType("application/json; charset=utf-8").setMethodType(MethodType.GET).setAcceptHeader("application/json").execute();
		
		System.out.println("Response code " + nextJobResponse.getResponseCode());
		
		//System.out.println("Response code " + partialResponse.getBody());
		String bytesToString = new String(nextJobResponse.getBody(), StandardCharsets.UTF_8);
		System.out.println(bytesToString);
		//because of the way dxc structures their services, they always return a 200 even if the task failed.
		//we need to step in to the json and grab the "status" JSON object, which contains the "status" field that will be "Failed" or "Success"
		JSONObject jsonResponse = new JSONObject(bytesToString);
		//JSONObject erssoJson = new JSONObject(jsonResponse.getString("erssoRecord"));
		this.currentSeq= jsonResponse.getString("latestSeq");
		this.jointType= jsonResponse.getString("jointType");
		this.currentNextJobRouting= jsonResponse.getString("nextJob");
		
		System.out.println(this.currentSeq);
		System.out.println(this.jointType);
		System.out.println(this.currentNextJobRouting);
		
}
	
	private String getProcessTypeFromOverallData() {
		String processType = "";
		
		Query query = em.createQuery(OVERALL_DATA_QUERY);
		
		query.setParameter("arg1", xrefId);
		
		List<OverallData> resultList = query.getResultList();

		if(resultList != null && resultList.size()>0) {
			OverallData record = resultList.get(0);
			processType = record.getProcessType();
		}
		
		return processType;
	}
	
	private String partialSign(RestClient client, Payload cpjPayload ) {
		CriticalDataChangeRequest req = new CriticalDataChangeRequest();
		
//		CriticalChangeOqeFieldListJson oqeList = new CriticalChangeOqeFieldListJson();
		
		List<CriticalChangeOqeFieldItemJson> oqe = new ArrayList<>();
		
		req.setSignoffOption("Partial");
		req.setComment("TESTING PARTIAL SERVICE IN SERVICE");
		
//		CriticalChangeOqeFieldItemJson testOqe = new CriticalChangeOqeFieldItemJson("Rev Used", "Rev Used", "T", "A", "3", "1");
		
//		oqe.add(testOqe);
//		
//		oqeList.setOqeField(oqe);
		
		req.setOqeFieldList(cpjPayload.getOQEsPayload());
		
		byte[] body = null;
		try {
			String testBody = Chason.getGson().toJson(req);
			System.out.println(testBody);
			body = Chason.getGson().toJson(req).getBytes("UTF-8");
		} catch (UnsupportedEncodingException e) {
			e.printStackTrace();
		}
		
		String urlWithXref = mobileEnv + partialUrl + xrefId;
		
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
	
//	private String nextJobService(RestClient client) {
//		
//		NextJobDXCJson nextJobRequest = new NextJobDXCJson();
//		
//		nextJobRequest.setXref(xrefId);
//		nextJobRequest.setSeq(nextSeq);
//		nextJobRequest.setCpj_status(cpjStatus);
//		nextJobRequest.setNext_job(nextJob);
//
//	
//		byte[] body = null;
//		try {
//			String testBody = Chason.getGson().toJson(nextJobRequest);
//			System.out.println(testBody);
//			body = Chason.getGson().toJson(nextJobRequest).getBytes("UTF-8");
//		} catch (UnsupportedEncodingException e) {
//			e.printStackTrace();
//		}
//		
//		HttpResponse nextJobResponse = client.newRequest(cutChitAndNextJobUrl).setContentType("application/json; charset=utf-8").setMethodType(MethodType.POST).setAcceptHeader("application/json").setBody(body).execute();
//		
//		System.out.println("Response code " + nextJobResponse.getResponseCode());
//		
//		//System.out.println("Response code " + partialResponse.getBody());
//		String bytesToString = new String(nextJobResponse.getBody(), StandardCharsets.UTF_8);
//		System.out.println(bytesToString);
//		//because of the way dxc structures their services, they always return a 200 even if the task failed.
//		//we need to step in to the json and grab the "status" JSON object, which contains the "status" field that will be "Failed" or "Success"
//		JSONObject jsonResponse = new JSONObject(bytesToString);
//		JSONObject statusJson = new JSONObject(jsonResponse.getString("status"));
//		String statusString = statusJson.getString("status");
//		
//		
//		
//		
//		return statusString;
//	}
	
	
	
//	private String dxcCutChit(RestClient client) {
//		CutChitDXCJson cutChitRequest = new CutChitDXCJson();
//		ArrayList<CutChitDXCRoutingJson> routingList = new ArrayList<>();
//		CutChitDXCRoutingJson cutChitRouting = new CutChitDXCRoutingJson("Joint Finish - P2","OPEN");
//		routingList.add(cutChitRouting);
//		
//		cutChitRequest.setXref(xrefId);
//		cutChitRequest.setSeq(currentSeq);
//		cutChitRequest.setEvent_code("CC");
//		cutChitRequest.setCause_code("A");
//		cutChitRequest.setReason_code("1");
//		cutChitRequest.setReason_and_cause("1A DESIGN ACCESS");
//		cutChitRequest.setChange_reason("TEST");
//		cutChitRequest.setRouting(routingList);
//		
////		  [
////		  {
////			    "operation": "Joint Finish - P1",
////			    "status": "OPEN"
////			  }
////			]
//		
//		byte[] body = null;
//		try {
//			String testBody = Chason.getGson().toJson(cutChitRequest);
//			System.out.println(testBody);
//			body = Chason.getGson().toJson(cutChitRequest).getBytes("UTF-8");
//		} catch (UnsupportedEncodingException e) {
//			e.printStackTrace();
//		}
//		
//		HttpResponse cutChitResponse = client.newRequest(cutChitAndNextJobUrl).setContentType("application/json; charset=utf-8").setMethodType(MethodType.PUT).setAcceptHeader("application/json").setBody(body).execute();
//		
//		System.out.println("Response code " + cutChitResponse.getResponseCode());
//		
//		//System.out.println("Response code " + partialResponse.getBody());
//		String bytesToString = new String(cutChitResponse.getBody(), StandardCharsets.UTF_8);
//		System.out.println(bytesToString);
//		//because of the way dxc structures their services, they always return a 200 even if the task failed.
//		//we need to step in to the json and grab the "status" JSON object, which contains the "status" field that will be "Failed" or "Success"
//		JSONObject jsonResponse = new JSONObject(bytesToString);
//		JSONObject statusJson = new JSONObject(jsonResponse.getString("status"));
//		String statusString = statusJson.getString("status");
////		System.out.println("TEST HERE");
////		System.out.println(jsonResponse.getString("status"));
////		System.out.println(statusJson.getString("status"));
//		
//		
//		
//		
//		return statusString;
//	}
	
//	private void updateOverallDataRecord(OverallData overallDataRecord) {
//
//		overallDataRecord.setCurrentXrefSeq(nextSeq);
//		overallDataRecord.setCurrentRouting("NOT ISSUED");
//		overallDataRecord.setStatus("O");
//
//		em.persist(overallDataRecord);
//	}
	
}
