package com.gdeb.pplscpj.util;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAccessor;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.LockModeType;
import javax.persistence.Query;

import com.gdeb.pplscpj.db.model.OverallData;

public class PaperlessUtils {

	public static boolean isXrefUpToDate(EntityManager em, String xrefId, String lastModified) {
		
		Query query = em.createQuery("Select a from OverallData a where a.xrefId = :arg1");
		
		query.setParameter("arg1", xrefId);
		query.setLockMode(LockModeType.PESSIMISTIC_WRITE); // This is JPQL's way of doing a SELECT FOR UPDATE statement
		
		OverallData overallDataRecord = null;
		
		
		List<OverallData> resultList = query.getResultList();
		
		for(OverallData result : resultList) {
			overallDataRecord = result;
		}

		
		if(lastModified == null || lastModified.isEmpty() && overallDataRecord == null) {//if the overall data doesnt exist yet than the last modified will be null and there will be no results from the table
			return true;																
		}		
		else if(lastModified == null || lastModified.isEmpty() && overallDataRecord != null) {//this covers the case where the xref is being initialized for the FIRST time
			return false;																//the user on the first computer initalized it and the user on the second computer went to as well since it was not in the overall data table when the user on the second computer loaded the webpage,
		}																				// there will be no last modified timestamp to pass in, if we are passing in null, and an overallData record exists, we are out of sync.
		else if(lastModified != null && !lastModified.isEmpty() && overallDataRecord == null) {//this covers the case where we revert to desktop on computer 1, and on computer 2 when the user tries to also convert to desktop
			return false;																		//the lastModified will be passed in from the frontend but there will be no overall data record in the table
		}						
		else {																			
			Timestamp overallDataTimestamp = overallDataRecord.getLastModified();
			
			String overallDataTimestampString = overallDataTimestamp.toString();
			
//			System.out.println("TIMESTAMP IS " + overallDataTimestamp.toString());
//			
//			System.out.println("TIMESTAMP IS " + lastModified);
			
			overallDataTimestampString = overallDataTimestampString.replaceAll("\\s","T");
	
			overallDataTimestampString = overallDataTimestampString + "Z"; // Adding in these changes to make the format match what is passed in for "lastModified" yyyy-MM-dd'T'HH:mm:ss.SSS'Z'
			
//			System.out.println("TIMESTAMP IS " + overallDataTimestampString);
			
			TemporalAccessor ta = DateTimeFormatter.ISO_INSTANT.parse(lastModified);
		    Instant time1 = Instant.from(ta);
//		    System.out.println(time1.toString());
		    
		    TemporalAccessor ta2 = DateTimeFormatter.ISO_INSTANT.parse(overallDataTimestampString);
		    Instant time2 = Instant.from(ta2);
//		    System.out.println(time2.toString());
			
		
		    // compare with what is passed in
			if(time1.isBefore(time2) || time1.isAfter(time2)) {
				// if different, return false       
				return false;
			}
			else {
				System.out.println("isXrefUpToDate check completed and is in Sync with DB.  Transaction will continue as normal.");
				// if the same return true
				return true;
			}
		}
	}
	
}
