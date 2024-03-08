package com.gdeb.pplscpj.util;

import java.io.UnsupportedEncodingException;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.KafkaMessageRequestJson;
import com.gdeb.pplscpj.config.CPJProperties;
import com.gdeb.pplscpj.db.model.KafkaCode;
import com.gdeb.rest.client.HttpResponse;
import com.gdeb.rest.client.RestClient;
import com.gdeb.rest.client.auth.BasicAuth;
import com.gdeb.rest.client.auth.SSOAuth;
import com.gdeb.rest.client.constants.MethodType;

public class KafkaUtilities {
	
	public static HttpResponse getConsumerData(EntityManager em, String url, String auth) {
		CPJProperties.loadPropertiesFile();
		
		String user = CPJProperties.getUser();
		
		String pw = CPJProperties.getPw();
		
		RestClient client = new RestClient(new BasicAuth(user, pw));
//		RestClient client = new RestClient(new SSOAuth(true));  //Default
		
		if(auth.equals("SSO")) {
			client = new RestClient(new SSOAuth(true)); 
		}
		
		System.out.println("KAFKA CREDENTIALS");
		System.out.println("USER " + user);
//		System.out.println("PW " + pw);
		
//		HttpResponse response = client.newRequest(url).setContentType("application/json; charset=utf-8").setMethodType(MethodType.POST).setAcceptHeader("application/json").setBody(body).execute();
//		HttpResponse response = client.newRequest(url).setContentType("application/json; charset=utf-8").setMethodType(MethodType.GET).setAcceptHeader("application/json").execute();
		
		HttpResponse response = client.newRequest(url).setMethodType(MethodType.GET).execute();

		
		System.out.println("Response code " + response.getResponseCode());
		
		return response;
	}
	
	public static HttpResponse createKafkaMessage(EntityManager em, KafkaMessageRequestJson req, String url) {
		CPJProperties.loadPropertiesFile();
		
		String user = CPJProperties.getUser();
		
		String pw = CPJProperties.getPw();
		
		RestClient client = new RestClient(new BasicAuth(user, pw));
		
		System.out.println("KAFKA CREDENTIALS");
		System.out.println("USER " + user);
//		System.out.println("PW " + pw);
		
//		KafkaMessageRequestJson req = new KafkaMessageRequestJson();
//		req.setId("");
//		req.setBadge("99999");
//		req.setXref("TestXREF");
//		req.setSequence("01");
//		req.setEvent_category("P2");
//		req.setEvent_code("1");
//		req.setForeman_code("TestFC");
//		req.setDepartment("604");
//		req.setSupervisor_badge("99990");
//		req.setLead_trade("TestLT");
//		req.setShip("Ship");
//		req.setWork_order("workOrder");
//		req.setItem_designator_type("testDesType");
//		req.setItem_designator("testDes");
//		req.setCreator("");
//		req.setCreated("");
		
		//Chason.toString(response.generateJson());
		
		byte[] body = null;
		try {
			//String testBody = Chason.getGson().toJson(req);
			//System.out.println(testBody);
			body = Chason.getGson().toJson(req).getBytes("UTF-8");
		} catch (UnsupportedEncodingException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
		
		//byte[] body = Chason.getGson().toString(body1).getBytes();
		
		//byte[] body = JaxbEncoder.toJaxbXMLEncoding(req);
		
		//String targetUrl = baseUrl + GET_MREF_BY_DOC_AND_MAT;
		//"https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages"
		
		HttpResponse response = client.newRequest(url).setContentType("application/json; charset=utf-8").setMethodType(MethodType.POST).setAcceptHeader("application/json").setBody(body).execute();
		
		//HttpResponse response = client.newRequest("https://ipde-mmap.ipde.gdeb.com:7082/MMAP/GetJointHullRecords").setMethodType(MethodType.GET).execute(); 
		
		System.out.println("Response code " + response.getResponseCode());
		
		return response;
	}

	
	public static String checkForKafkaURL(EntityManager em, String action, String signType, String signDetails, String processType) {
		
		String kafkaURL = "";
		
		Query query = em.createQuery("select a.url from KafkaCode a where a.id.action = :arg1 and a.id.signType = :arg2"
				+ " and a.id.signDetails = :arg3 and a.id.processType = :arg4");

		query.setParameter("arg1", action);
		query.setParameter("arg2", signType);
		query.setParameter("arg3", signDetails);
		query.setParameter("arg4", processType);
		
		// Need to get a "List" when you get the query results, however this should always just be one record.
		List<String> urlList = query.getResultList();
		
		if(urlList!=null && urlList.size()>0) {
			kafkaURL = urlList.get(0);
		}
		
		return kafkaURL;
	}
	
	public static KafkaCode getKafkaObject(EntityManager em, String action, String signType, String signDetails, String processType) {
		KafkaCode KafkaObject = null;
		
		Query query = em.createQuery("select a from KafkaCode a where a.id.action = :arg1 and a.id.signType = :arg2"
				+ " and a.id.signDetails = :arg3 and a.id.processType = :arg4");

		query.setParameter("arg1", action);
		query.setParameter("arg2", signType);
		query.setParameter("arg3", signDetails);
		query.setParameter("arg4", processType);
		
		// Need to get a "List" when you get the query results, however this should always just be one record.
		List<KafkaCode> kafkaCodeList = query.getResultList();
		
		if(kafkaCodeList!=null && kafkaCodeList.size()>0) {
			KafkaObject = kafkaCodeList.get(0);
		}
		
		return KafkaObject;
	}
	
	public static String getKafkaEventCode(EntityManager em, String action, String signType, String signDetails, String processType) {
		
		String eventCode = "";
		
		Query query = em.createQuery("select a.eventCode from KafkaCode a where a.id.action = :arg1 and a.id.signType = :arg2"
				+ " and a.id.signDetails = :arg3 and a.id.processType = :arg4");

		query.setParameter("arg1", action);
		query.setParameter("arg2", signType);
		query.setParameter("arg3", signDetails);
		query.setParameter("arg4", processType);
		
		// Need to get a "List" when you get the query results, however this should always just be one record.
		List<String> eventCodeList = query.getResultList();
		
		if(eventCodeList!=null && eventCodeList.size()>0) {
			eventCode = eventCodeList.get(0);
		}
		
		return eventCode;
	}
}
