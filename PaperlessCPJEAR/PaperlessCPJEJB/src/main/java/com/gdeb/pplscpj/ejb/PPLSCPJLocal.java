package com.gdeb.pplscpj.ejb;

import javax.ejb.Local;
import javax.ws.rs.core.Response;

@Local
public interface PPLSCPJLocal {
	
	Response getUsefulInfo(String joint, String hull);
	
	Response getUsefulInfo();
	
	Response getSignatures(String xref);
	
	Response getSignatures(String xref, String sequence);
	
	Response getPendingSignatures(String xref, String sequence);
	
	Response getCommentsForXref(String xref);
	
	Response getRoutings();
	
	Response getRoutingsSummary(String xref);
	
	Response getRoutingsSummary(String xref, String sequence);
	
	Response getCurrentRouting(String xref, String sequence);
	
	Response getOverallDataForXref(String xref);
	
	Response gatherAllData(String xref, String sequence, String processType);
	
	Response getOqe(String processType, String routing);
	
    Response insertRouting(byte[] body);
    
	Response insertComment(String xref, byte[] body);
	
	Response insertOrUpdateRoutingSummary(String xref, String sequence, byte[] body);
	
	Response insertOrUpdateRoutingSummaryMethod2(String command, String xref, String sequence, byte[] body);
    
	Response initAllRoutingsSummary(String xref, String sequence, String processType);
	
	Response initializeJoint(byte[] body);

	Response executeSign(byte[] body);

	Response executeHybridSign(byte[] body);  //PMO-798 - Flex Hose

	Response getNextState(String processType, String routingType, String action, String condition);

	Response getStateTransition(String processType, String routingType);

	Response getCurrentLayer(String xref, String sequence, String processType, String currentRouting);
	
	Response verifyWelderCount(String xref, String sequence, String welderCount, String currentLayer);
	
	Response adminUpdateEditorial(byte[] body);
	
	Response executeCutChit(byte[] body);
	
	Response getOQEForFinalLayer(String xref, String sequence, String weldLayer);
	
	Response getSignaturesForRework(String xref, String sequence, String processType);

	Response getSignaturesForCutChit(String xref, String sequence, String processType);

	Response getPreviousSequenceStatus(String xref, String sequence);
	
	Response adminUpdateRework(byte[] body);
	
	Response getKafkaCodeForEvent(byte[] body);
	
	Response getAllKafkaCodes();
	
	Response getKafkaConsumerData(String environment, String auth);
	
	Response checkForPermissions(String processType);

	Response getOverallSeqDataForXref(String xref);
	
	Response deleteForJFP2(String xref, String sequence, String processType);
	
	Response initialize();
	
	Response testKafkaService();
	
	Response postKafkaEvent(byte[] body);
	
	Response getNextStateWithConditionCheck(byte[] body);
	
	Response getStopLightStatus(String xref, String sequence);
	
	Response getAllStopLightStatus(String xref);
	
	Response getThicknessSummary(String xref, String sequence);
	
	Response getAllThicknessSummarys(String xref, String sequence);
	
	Response validateMultipleSigners(String xref, String sequence, String processType, String routingType, String badge);
	
	Response getNumberOfLeadLayers(String xref, String sequence);

	Response getLeadThickness(String xref, String sequence, String processType);
	
	Response getPolyFirstLayerType(String xref, String sequence);
	
	Response isXrefUpToDate(byte[] body);
	
	Response getOqeForProcessType(String processType);
	
	Response insertOverride(byte[] body);
	
	Response disableOverride(byte[] body);
	
	Response getOverrides(String xref, String sequence, String processType);
	
	Response insertAttachment(byte[] body);
	
	Response deleteAttachment(byte[] body);
	
	Response getAttachments(String xref, String processType);
	
	Response deactivateAttachment(byte[] body);
	
	Response getCornerstoneExpired(String badge);

	//PMO-1184
	Response getExpiredUserCertifications(String badge);

	Response getRequiredValidations(String processType, String routingType);
	
	Response criticalDataChange(String xref);
	
	Response getAttachmentBlobs(byte[] body);

	//LDAP
	Response getUserProfileByBadge(String badge);
	
	// Preferences	
	Response getUserPreferences();
		
	Response saveUserPreferences(byte[] content);
		
	Response deleteUserPreferences();

	//PMO-798 - FLEXHOSE
	Response getXREFsSignData(String processType, String hull);

	// PMO-1184 - CPJ Drop 3
	Response getErrorCode(String code);

	// PMO-1184 - CPJ Drop 3
	Response getAllErrorCodes();

	// PMO-1184 - CPJ Drop 3
	Response getLogsByErrorCode(String errorCode);

	// PMO-1184 - CPJ Drop 3
	Response insertLog(byte[] body);

	// PMO-1184 - CPJ Drop 3
	Response getVPartDetailByCatalogNumber(String catalogNumber);
	
	// PMO-1184 - CPJ Drop 3
	Response biMetallicPreHeatValidation(String techSheet, String thickestDim, String preHeat, String jiMaterial, String jointType);

}
