package com.gdeb.pplscpj.ejb;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.sql.SQLException;

import javax.annotation.Resource;
import javax.annotation.Resource.AuthenticationType;
import javax.annotation.security.DeclareRoles;
import javax.annotation.security.RolesAllowed;
import javax.ejb.EJBAccessException;
import javax.ejb.Local;
import javax.ejb.SessionContext;
import javax.ejb.Stateless;
import javax.inject.Inject;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.persistence.PersistenceException;
import javax.ws.rs.BadRequestException;
import javax.ws.rs.NotFoundException;
import javax.ws.rs.core.Response;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.ldap.ActiveDirectoryConnection;
import com.gdeb.pplscpj.backend.ldap.TopLevelException;
import com.gdeb.pplscpj.backend.preferences.DeleteUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.preferences.GetUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.preferences.SaveUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.query.types.RoutingSummaryQueryTypes;
import com.gdeb.pplscpj.backend.transaction.*;
import com.gdeb.pplscpj.util.AlreadyExistsException;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.UserAuthException;

@DeclareRoles({ AccessRoles.EDT_VIEWONLY, AccessRoles.CPJ_AU, AccessRoles.CPJAU_P2, AccessRoles.CPJAUQA,
		AccessRoles.CPJCC, AccessRoles.CPJCC_P2, AccessRoles.CPJCCQA, AccessRoles.CPJFIT, AccessRoles.CPJFITNAV,
		AccessRoles.CPJGRADEA, AccessRoles.CPJISSUE, AccessRoles.CPJSUPER, AccessRoles.CPJSUPER_P2, AccessRoles.CPJVT,
		AccessRoles.CPJWELDER, AccessRoles.NQCE_REVIEW, AccessRoles.POLY_SUPERADMIN, AccessRoles.POLY_SUPERVISOR,
		AccessRoles.POLY_INSTALL, AccessRoles.POLY_INSPNQCI, AccessRoles.LEAD_SHIELDING, AccessRoles.LEAD_SUPERADMIN,
		AccessRoles.LEAD_SUPERVISOR, AccessRoles.LEAD_ROASSIGN, AccessRoles.LEAD_LEADTRADE, AccessRoles.LEAD_INSPNQCI,
		AccessRoles.FLEXHOSE_NONWELD, AccessRoles.FLEXHOSE_NONWELD_INSP, AccessRoles.FLEXHOSE_REVIEW, AccessRoles.CPJ_PPLS_OWNER,
		AccessRoles.CPJEU_P2, AccessRoles.CPJPREV_P2, AccessRoles.CPJISSUE_P2, AccessRoles.CPJFIT_P2, AccessRoles.CPJVT_P2,
		AccessRoles.CPJW_ENG, AccessRoles.CPJWELDER_P2, AccessRoles.CPJSUPERVISOR_P2})
@Stateless
@Local(PPLSCPJLocal.class)
public class PPLSCPJProvider implements PPLSCPJLocal {

	private static final String GENERIC_FAILURE = "Unable to process your request.";
	private static final String GENERIC_UNAUTH = "You are not authorized to use this function.";

	private static final org.apache.logging.log4j.Logger logger = org.apache.logging.log4j.LogManager.getLogger();

	@Resource(authenticationType = AuthenticationType.CONTAINER)
	private SessionContext sc;

	@PersistenceContext(unitName = "PPLSCPJ_DB")
	protected EntityManager em;

	@Inject
	ActiveDirectoryConnection ad;

	@RolesAllowed({ AccessRoles.EDT_VIEWONLY })
	@Override
	public Response getUserPreferences() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getUserPreferences");
		GetUserPreferencesTransaction transaction = new GetUserPreferencesTransaction(em, sc);
		return executeTransaction(transaction);
	}

	@RolesAllowed({ AccessRoles.EDT_VIEWONLY })
	@Override
	public Response saveUserPreferences(byte[] content) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "saveUserPreferences");
		SaveUserPreferencesTransaction transaction = new SaveUserPreferencesTransaction(em, sc, content);
		return executeTransaction(transaction);
	}

	@RolesAllowed({ AccessRoles.EDT_VIEWONLY })
	@Override
	public Response deleteUserPreferences() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "deleteUserPreferences");
		DeleteUserPreferencesTransaction transaction = new DeleteUserPreferencesTransaction(em, sc);
		return executeTransaction(transaction);
	}

	@Override
	public Response getStopLightStatus(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getStopLightStatus");
		GetStopLightStatus transaction = new GetStopLightStatus(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getAllStopLightStatus(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAllStopLightStatus");
		GetAllStopLightStatus transaction = new GetAllStopLightStatus(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response getUsefulInfo(String joint, String hull) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getUsefulInfo");
		GetUsefulInfoByJointHullTransaction transaction = new GetUsefulInfoByJointHullTransaction(em, sc, joint, hull);

		return executeTransaction(transaction);
	}

	@Override
	public Response getUsefulInfo() {

		logger.info(sc.getCallerPrincipal().getName() + " called " + "getUsefulInfo");
		GetUsefulInfoTransaction transaction = new GetUsefulInfoTransaction(em, sc);

		return executeTransaction(transaction);

	}

	@Override
	public Response getSignatures(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getSignatures");

		GetSignaturesForXrefTransaction transaction = new GetSignaturesForXrefTransaction(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response getSignatures(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getSignatures");

		GetSignaturesForXrefAndSeqTransaction transaction = new GetSignaturesForXrefAndSeqTransaction(em, sc, xref,
				sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getPendingSignatures(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getPendingSignatures");

		GetPendingSignsTransaction transaction = new GetPendingSignsTransaction(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getCommentsForXref(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getCommentsForXref");

		GetCommentsForXrefTransaction transaction = new GetCommentsForXrefTransaction(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOverallDataForXref(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOverallDataForXref");

		GetOverallDataForXrefTransaction transaction = new GetOverallDataForXrefTransaction(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response gatherAllData(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "gatherAllData");

		GatherAllDataTransaction transaction = new GatherAllDataTransaction(em, sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOqe(String processType, String routing) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOqe");

		GetOqeTransaction transaction = new GetOqeTransaction(em, sc, processType, routing);

		return executeTransaction(transaction);
	}

	@Override
	public Response getRoutings() {

		logger.info(sc.getCallerPrincipal().getName() + " called " + "getRoutings");

		GetRoutingsTransactions transaction = new GetRoutingsTransactions(em, sc);

		return executeTransaction(transaction);

	}

	@Override
	public Response getRoutingsSummary(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getRoutingsSummary");

		GetAllRoutingsSummaryTransactions transaction = new GetAllRoutingsSummaryTransactions(em, sc, xref,
				RoutingSummaryQueryTypes.ALL_ROUTINGS_SUMMARY_QUERY);

		return executeTransaction(transaction);
	}

	@Override
	public Response getRoutingsSummary(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getRoutingsSummary");

		GetRoutingsSummaryTransactions transaction = new GetRoutingsSummaryTransactions(em, sc, xref, sequence,
				RoutingSummaryQueryTypes.ROUTINGS_SUMMARY_QUERY);

		return executeTransaction(transaction);
	}

	@Override
	public Response getCurrentRouting(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getCurrentRouting");

		GetRoutingsSummaryTransactions transaction = new GetRoutingsSummaryTransactions(em, sc, xref, sequence,
				RoutingSummaryQueryTypes.CURRENT_ROUTING_QUERY);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertRouting(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertRouting");
		InsertRoutingTransaction transaction = new InsertRoutingTransaction(em, sc, body);
		return executeTransaction(transaction);
	}

	@Override
	public Response insertComment(String xref, byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertComment");
		InsertCommentTransaction transaction = new InsertCommentTransaction(em, sc, xref, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertOrUpdateRoutingSummary(String xref, String sequence, byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertOrUpdateRoutingSummary");
		InsertOrUpdateRoutingSummaryTransaction transaction = new InsertOrUpdateRoutingSummaryTransaction(em, sc, xref,
				sequence, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertOrUpdateRoutingSummaryMethod2(String command, String xref, String sequence, byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertOrUpdateRoutingSummaryMethod2");
		InsertOrUpdateRoutingSummaryTransactionMethod2 transaction = new InsertOrUpdateRoutingSummaryTransactionMethod2(
				em, sc, command, xref, sequence, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response executeSign(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "executeSign");

		ExecuteSignTransaction transaction = new ExecuteSignTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response executeHybridSign(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "executeHybridSign");

		ExecuteHybridSignTransaction transaction = new ExecuteHybridSignTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response initAllRoutingsSummary(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "initAllRoutingsSummary");
		InitializeRoutingsSummaryTransaction transaction = new InitializeRoutingsSummaryTransaction(em, sc, xref,
				sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response initializeJoint(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "initializeJoint");
		InitializeJointTransaction transaction = new InitializeJointTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getNextState(String processType, String routingType, String action, String condition) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getNextState");
		GetNextStateTransaction transaction = new GetNextStateTransaction(em, sc, processType, routingType, action,
				condition);

		return executeTransaction(transaction);
	}

	@Override
	public Response getStateTransition(String processType, String routingType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getStateTransition");
		GetStateTransitionTransaction transaction = new GetStateTransitionTransaction(em, sc, processType, routingType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getCurrentLayer(String xref, String sequence, String processType, String currentRouting) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getCurrentLayer");
		GetCurrentLayerTransaction transaction = new GetCurrentLayerTransaction(em, sc, xref, sequence, processType,
				currentRouting);

		return executeTransaction(transaction);
	}

	@Override
	public Response verifyWelderCount(String xref, String sequence, String welderCount, String currentLayer) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "verifyWelderCount");
		VerifyWelderCountTransaction transaction = new VerifyWelderCountTransaction(em, sc, xref, sequence, welderCount,
				currentLayer);

		return executeTransaction(transaction);
	}

	@Override
	public Response adminUpdateEditorial(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "adminUpdateEditorial");
		AdminUpdateEditorialTransaction transaction = new AdminUpdateEditorialTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response executeCutChit(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "executeCutChit");
		ExecuteCutChitTransaction transaction = new ExecuteCutChitTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOQEForFinalLayer(String xref, String sequence, String weldLayer) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOQEForFinalLayer");
		CheckOQEForFinalLayerTransaction transaction = new CheckOQEForFinalLayerTransaction(em, sc, xref, sequence,
				weldLayer);

		return executeTransaction(transaction);
	}

	@Override
	public Response getSignaturesForRework(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getSignaturesForRework");
		GetSignaturesForAdminUpdateReworkTransaction transaction = new GetSignaturesForAdminUpdateReworkTransaction(em,
				sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getSignaturesForCutChit(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getSignaturesForCutChit");
		GetSignaturesForCutChitTransaction transaction = new GetSignaturesForCutChitTransaction(em, sc, xref, sequence,
				processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getPreviousSequenceStatus(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getPreviousSequenceStatus");
		GetPreviousSequenceStatusTransaction transaction = new GetPreviousSequenceStatusTransaction(em, sc, xref,
				sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response adminUpdateRework(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "adminUpdateRework");
		AdminUpdateReworkTransaction transaction = new AdminUpdateReworkTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getKafkaCodeForEvent(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getKafkaCodeForEvent");
		GetKafkaCodeForEventTransaction transaction = new GetKafkaCodeForEventTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getAllKafkaCodes() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAllKafkaCodes");
		GetAllKafkaCodsTransaction transaction = new GetAllKafkaCodsTransaction(em, sc);

		return executeTransaction(transaction);
	}

	@Override
	public Response getKafkaConsumerData(String environment, String auth) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getKafkaConsumerData");
		GetKafkaConsumerData transaction = new GetKafkaConsumerData(em, sc, environment, auth);

		return executeTransaction(transaction);
	}

	@Override
	public Response checkForPermissions(String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "checkForPermissions");
		CheckForPermissionsTransaction transaction = new CheckForPermissionsTransaction(em, sc, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOverallSeqDataForXref(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOverallSeqDataForXref");
		GetOverallSeqDataForXrefTransaction transaction = new GetOverallSeqDataForXrefTransaction(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response deleteForJFP2(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "deleteForJFP2");
		DeleteForJFP2Transaction transaction = new DeleteForJFP2Transaction(em, sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response initialize() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "initialize");
		InitializeCPJ transaction = new InitializeCPJ(em, sc);

		return executeTransaction(transaction);
	}

	@Override
	public Response testKafkaService() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "testKafkaService");
		TestKafkaServiceTransaction transaction = new TestKafkaServiceTransaction(em, sc);

		return executeTransaction(transaction);
	}

	@Override
	public Response postKafkaEvent(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "postKafkaEvent");
		PostKafkaEventCode transaction = new PostKafkaEventCode(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getNextStateWithConditionCheck(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getNextStateWithConditionCheck");
		GetNextStateWithConditionCheckTransaction transaction = new GetNextStateWithConditionCheckTransaction(em, sc,
				body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getThicknessSummary(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getThicknessSummary");
		GetSummaryThicknessTransaction transaction = new GetSummaryThicknessTransaction(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getAllThicknessSummarys(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAllThicknessSummarys");
		GetAllSummaryThicknessTransaction transaction = new GetAllSummaryThicknessTransaction(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response validateMultipleSigners(String xref, String sequence, String processType, String routingType,
			String badge) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "validateMultipleSigners");
		ValidateMultipleSignersTransaction transaction = new ValidateMultipleSignersTransaction(em, sc, xref, sequence,
				processType, routingType, badge);

		return executeTransaction(transaction);
	}

	@Override
	public Response getNumberOfLeadLayers(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getNumberOfLeadLayers");
		GetNumberOfLeadLayersTransaction transaction = new GetNumberOfLeadLayersTransaction(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getLeadThickness(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getLeadThickness");
		GetLeadThicknessTransaction transaction = new GetLeadThicknessTransaction(em, sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response getPolyFirstLayerType(String xref, String sequence) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getPolyFirstLayerType");
		GetPolyFirstLayerTypeTransaction transaction = new GetPolyFirstLayerTypeTransaction(em, sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response isXrefUpToDate(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "isXrefUpToDate");
		IsXrefUpToDateTransaction transaction = new IsXrefUpToDateTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOqeForProcessType(String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOqeForProcessType");
		GetOqeForProcessTypeTransaction transaction = new GetOqeForProcessTypeTransaction(em, sc, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertOverride(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertOverride");
		InsertOverrideTransaction transaction = new InsertOverrideTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response disableOverride(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "disableOverride");
		DisableOverrideTransaction transaction = new DisableOverrideTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getOverrides(String xref, String sequence, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getOverrides");
		GetOverridesTransaction transaction = new GetOverridesTransaction(em, sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertAttachment(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "insertAttachment");
		InsertAttachmentTransaction transaction = new InsertAttachmentTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response deleteAttachment(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "deleteAttachment");
		DeleteAttachmentTransaction transaction = new DeleteAttachmentTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getAttachments(String xref, String processType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAttachments");
		GetAttachmentsTransaction transaction = new GetAttachmentsTransaction(em, sc, xref, processType);

		return executeTransaction(transaction);
	}

	@Override
	public Response deactivateAttachment(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "deactivateAttachment");
		DeactivateAttachmentTransaction transaction = new DeactivateAttachmentTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getCornerstoneExpired(String badge) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getCornerstoneExpired");
		GetCornerstoneExpiredTransaction transaction = new GetCornerstoneExpiredTransaction(em, sc, badge);

		return executeTransaction(transaction);
	}

	@Override
	public Response getExpiredUserCertifications(String badge) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getExpiredUserCertifications");
		GetExpiredUserCertificationsTransaction transaction = new GetExpiredUserCertificationsTransaction(em, sc, badge);

		return executeTransaction(transaction);
	}

	@Override
	public Response getRequiredValidations(String processType, String routingType) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getRequiredValidations");
		GetRequiredValidationsTransaction transaction = new GetRequiredValidationsTransaction(em, sc, processType,
				routingType);

		return executeTransaction(transaction);
	}

	@Override
	public Response criticalDataChange(String xref) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "criticalDataChange");
		CriticalDataChangeTransaction transaction = new CriticalDataChangeTransaction(em, sc, xref);

		return executeTransaction(transaction);
	}

	@Override
	public Response getAttachmentBlobs(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAttachmentBlobs");
		GetAttachmentBlobsTransaction transaction = new GetAttachmentBlobsTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	// LDAP
	@Override
	public Response getUserProfileByBadge(String badge) {
		GetUserProfileByBadgeTransaction transaction = new GetUserProfileByBadgeTransaction(em, sc, ad, badge);
		return executeTransaction(transaction);
	}

	// PMO-798 - FLEXHOSE
	@Override
	public Response getXREFsSignData(String processType, String hull) {
		GetXREFsSignatureDataTransaction transaction = new GetXREFsSignatureDataTransaction(em, sc, processType, hull);
		return executeTransaction(transaction);
	}

	// PMO-1184 - CPJ Drop 3
	@Override
	public Response getErrorCode(String code) {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getErrorCode");
		GetErrorCodeTransaction transaction = new GetErrorCodeTransaction(em, sc, code);

		return executeTransaction(transaction);
	}

	// PMO-1184 - CPJ Drop 3
	@Override
	public Response getAllErrorCodes() {
		logger.info(sc.getCallerPrincipal().getName() + " called " + "getAllErrorCodes");
		GetAllErrorCodesTransaction transaction = new GetAllErrorCodesTransaction(em, sc);

		return executeTransaction(transaction);
	}

	@Override
	public Response getLogsByErrorCode(String errorCode) {
		logger.info(sc.getCallerPrincipal().getName() + " called getLogsByErrorCode");

		GetLogsByErrorCodeTransaction transaction =
				new GetLogsByErrorCodeTransaction(em, sc, errorCode);

		return executeTransaction(transaction);
	}

	@Override
	public Response insertLog(byte[] body) {
		logger.info(sc.getCallerPrincipal().getName() + " called insertLog");

		InsertLogTransaction transaction = new InsertLogTransaction(em, sc, body);

		return executeTransaction(transaction);
	}

	@Override
	public Response getVPartDetailByCatalogNumber(String catalogNumber) {
		logger.info(sc.getCallerPrincipal().getName() + " called getVPartDetailByCatalogNumber");

		GetVPartDetailByCatalogNumberTransaction transaction =
				new GetVPartDetailByCatalogNumberTransaction(em, sc, catalogNumber);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response biMetallicPreHeatValidation(String techSheet, String thickestDim, String preHeat, String jiMaterial, String jointType) {
		logger.info(sc.getCallerPrincipal().getName() + " called biMetallicPreHeatValidation");
		
		BiMetallicPreHeatValidationTransaction transaction =
				new BiMetallicPreHeatValidationTransaction(em, sc, techSheet, thickestDim, preHeat, jiMaterial, jointType);

		return executeTransaction(transaction);
	}

	// --------------------------------------------------------------------------------------------
	private String getGenericFailure() {
		return Chason.toString(new SimpleResponse(false, GENERIC_FAILURE).generateJson());
	}

	private Response executeTransaction(Transaction transaction) {
		try {
			transaction.execute();
			return Response.ok().entity(transaction.getOutput())
					.header("Cache-Control", "no-cache")
					.header("Pragma", "no-cache")
					.header("Expires", "0")
					.build();
		} catch (BadRequestException e) {
			transaction.setRollback();
			return Response.status(400).entity(getBadRequest(e)).build();
		} catch (EJBAccessException e) {
			transaction.setRollback();
			return Response.status(403).entity(getUnauth()).build();
		} catch (NotFoundException e) {
			transaction.setRollback();
			return Response.status(404).entity(getNotFound(e)).build();
		} catch (UserAuthException e) {
			transaction.setRollback();
			return Response.status(403).entity(getUserUnauth(e)).build();
		} catch (OutOfSyncException e) {
			transaction.setRollback(); // 409 is conflict server response
			return Response.status(409).entity(getOutOfSync(e)).build();
		} catch (AlreadyExistsException e) {
			transaction.setRollback();
			return Response.status(409).entity(getAlreadyExists(e)).build();
		} catch (TopLevelException e) {
			transaction.setRollback();
			return Response.status(500).entity(getTopLevelException(e)).build();
		} catch (PersistenceException e) {
			transaction.setRollback();
			SQLException sqlEx = null;
			Throwable t = (Throwable) e;
			String errorString = " Database Error";
			while(t != null) {
				if(t instanceof SQLException) {
					sqlEx = (SQLException) t;
					break;
				}
				t = t.getCause();
			}
			// If we are able to get a vendor code from the sql exception, then add it to the string
			if(sqlEx != null) {
				int vendorCode = sqlEx.getErrorCode();
 
				errorString += ". Code: " + Integer.toString(vendorCode);
			}
			return Response.status(500).entity(Chason.toString(new SimpleResponse(false, GENERIC_FAILURE + errorString).generateJson())).build();
		}
		catch (Throwable e) {
			transaction.setRollback();
			StringWriter sw = new StringWriter();
			PrintWriter pw = new PrintWriter(sw);
			e.printStackTrace(pw);
			String sStackTrace = sw.toString(); // stack trace as a string
			System.out.println(sStackTrace);
			return Response.status(500).entity(getGenericFailure()).build();
		}
	}

	// Error thrown when a PK is violated and a record already exists
	private String getAlreadyExists(AlreadyExistsException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}

	// Error thrown when an xref is not in sync with the database
	private String getOutOfSync(OutOfSyncException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}

	// Error thrown when a user does not have the required roles to perform an
	// action based on our AUTHORIZATION table
	private String getUserUnauth(UserAuthException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}

	private String getNotFound(NotFoundException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage(), null).generateJson());
	}

	private String getBadRequest(BadRequestException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage(), null).generateJson());
	}

	private String getTopLevelException(TopLevelException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage(), null).generateJson());
	}

	private String getUnauth() {
		return Chason.toString(new SimpleResponse(false, GENERIC_UNAUTH).generateJson());
	}

}
