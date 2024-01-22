package com.gdeb.pplscpj.ejb;

import java.io.PrintWriter;
import java.io.StringWriter;

import javax.annotation.Resource;
import javax.annotation.Resource.AuthenticationType;
import javax.annotation.security.DeclareRoles;
import javax.annotation.security.RolesAllowed;
import javax.ejb.EJBAccessException;
import javax.ejb.Local;
import javax.ejb.SessionContext;
import javax.ejb.Stateless;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.ws.rs.BadRequestException;
import javax.ws.rs.NotFoundException;
import javax.ws.rs.core.Response;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.preferences.DeleteUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.preferences.GetUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.preferences.SaveUserPreferencesTransaction;
import com.gdeb.pplscpj.backend.query.types.RoutingSummaryQueryTypes;
import com.gdeb.pplscpj.backend.transaction.AdminUpdateEditorialTransaction;
import com.gdeb.pplscpj.backend.transaction.AdminUpdateReworkTransaction;
import com.gdeb.pplscpj.backend.transaction.CheckForPermissionsTransaction;
import com.gdeb.pplscpj.backend.transaction.CheckOQEForFinalLayerTransaction;
import com.gdeb.pplscpj.backend.transaction.CriticalDataChangeTransaction;
import com.gdeb.pplscpj.backend.transaction.DeactivateAttachmentTransaction;
import com.gdeb.pplscpj.backend.transaction.DeleteAttachmentTransaction;
import com.gdeb.pplscpj.backend.transaction.DeleteForJFP2Transaction;
import com.gdeb.pplscpj.backend.transaction.DisableOverrideTransaction;
import com.gdeb.pplscpj.backend.transaction.ExecuteCutChitTransaction;
import com.gdeb.pplscpj.backend.transaction.ExecuteSignTransaction;
import com.gdeb.pplscpj.backend.transaction.GatherAllDataTransaction;
import com.gdeb.pplscpj.backend.transaction.GetAllKafkaCodsTransaction;
import com.gdeb.pplscpj.backend.transaction.GetAllRoutingsSummaryTransactions;
import com.gdeb.pplscpj.backend.transaction.GetAllStopLightStatus;
import com.gdeb.pplscpj.backend.transaction.GetAllSummaryThicknessTransaction;
import com.gdeb.pplscpj.backend.transaction.GetAttachmentBlobsTransaction;
import com.gdeb.pplscpj.backend.transaction.GetAttachmentsTransaction;
import com.gdeb.pplscpj.backend.transaction.GetCommentsForXrefTransaction;
import com.gdeb.pplscpj.backend.transaction.GetCornerstoneExpiredTransaction;
import com.gdeb.pplscpj.backend.transaction.GetCurrentLayerTransaction;
import com.gdeb.pplscpj.backend.transaction.GetKafkaCodeForEventTransaction;
import com.gdeb.pplscpj.backend.transaction.GetKafkaConsumerData;
import com.gdeb.pplscpj.backend.transaction.GetLeadThicknessTransaction;
import com.gdeb.pplscpj.backend.transaction.GetNextStateTransaction;
import com.gdeb.pplscpj.backend.transaction.GetStateTransitionTransaction;
import com.gdeb.pplscpj.backend.transaction.GetNextStateWithConditionCheckTransaction;
import com.gdeb.pplscpj.backend.transaction.GetNumberOfLeadLayersTransaction;
import com.gdeb.pplscpj.backend.transaction.GetOqeForProcessTypeTransaction;
import com.gdeb.pplscpj.backend.transaction.GetOqeTransaction;
import com.gdeb.pplscpj.backend.transaction.GetOverallDataForXrefTransaction;
import com.gdeb.pplscpj.backend.transaction.GetOverallSeqDataForXrefTransaction;
import com.gdeb.pplscpj.backend.transaction.GetOverridesTransaction;
import com.gdeb.pplscpj.backend.transaction.GetPendingSignsTransaction;
import com.gdeb.pplscpj.backend.transaction.GetPolyFirstLayerTypeTransaction;
import com.gdeb.pplscpj.backend.transaction.GetPreviousSequenceStatusTransaction;
import com.gdeb.pplscpj.backend.transaction.GetRequiredValidationsTransaction;
import com.gdeb.pplscpj.backend.transaction.GetRoutingsSummaryTransactions;
import com.gdeb.pplscpj.backend.transaction.GetRoutingsTransactions;
import com.gdeb.pplscpj.backend.transaction.GetSignaturesForAdminUpdateReworkTransaction;
import com.gdeb.pplscpj.backend.transaction.GetSignaturesForCutChitTransaction;
import com.gdeb.pplscpj.backend.transaction.GetSignaturesForXrefAndSeqTransaction;
import com.gdeb.pplscpj.backend.transaction.GetSignaturesForXrefTransaction;
import com.gdeb.pplscpj.backend.transaction.GetStopLightStatus;
import com.gdeb.pplscpj.backend.transaction.GetSummaryThicknessTransaction;
import com.gdeb.pplscpj.backend.transaction.GetUsefulInfoByJointHullTransaction;
import com.gdeb.pplscpj.backend.transaction.GetUsefulInfoTransaction;
import com.gdeb.pplscpj.backend.transaction.InitializeCPJ;
import com.gdeb.pplscpj.backend.transaction.InitializeJointTransaction;
import com.gdeb.pplscpj.backend.transaction.InitializeRoutingsSummaryTransaction;
import com.gdeb.pplscpj.backend.transaction.InsertAttachmentTransaction;
import com.gdeb.pplscpj.backend.transaction.InsertCommentTransaction;
import com.gdeb.pplscpj.backend.transaction.InsertOrUpdateRoutingSummaryTransaction;
import com.gdeb.pplscpj.backend.transaction.InsertOrUpdateRoutingSummaryTransactionMethod2;
import com.gdeb.pplscpj.backend.transaction.InsertOverrideTransaction;
import com.gdeb.pplscpj.backend.transaction.InsertRoutingTransaction;
import com.gdeb.pplscpj.backend.transaction.IsXrefUpToDateTransaction;
import com.gdeb.pplscpj.backend.transaction.PostKafkaEventCode;
import com.gdeb.pplscpj.backend.transaction.TestKafkaServiceTransaction;
import com.gdeb.pplscpj.backend.transaction.Transaction;
import com.gdeb.pplscpj.backend.transaction.ValidateMultipleSignersTransaction;
import com.gdeb.pplscpj.backend.transaction.VerifyWelderCountTransaction;
import com.gdeb.pplscpj.util.AlreadyExistsException;
import com.gdeb.pplscpj.util.OutOfSyncException;
import com.gdeb.pplscpj.util.UserAuthException;


@DeclareRoles({AccessRoles.EDT_VIEWONLY, AccessRoles.CPJ_AU, AccessRoles.CPJAU_P2, AccessRoles.CPJAUQA, AccessRoles.CPJCC, AccessRoles.CPJCC_P2, AccessRoles.CPJCCQA, 
	AccessRoles.CPJFIT, AccessRoles.CPJFITNAV, AccessRoles.CPJGRADEA, AccessRoles.CPJISSUE, AccessRoles.CPJSUPER, AccessRoles.CPJSUPER_P2, AccessRoles.CPJVT, AccessRoles.CPJWELDER,
	AccessRoles.NQCE_REVIEW, AccessRoles.POLY_SUPERADMIN, AccessRoles.POLY_SUPERVISOR, AccessRoles.POLY_INSTALL, AccessRoles.POLY_INSPNQCI, AccessRoles.LEAD_SHIELDING, AccessRoles.LEAD_SUPERADMIN, AccessRoles.LEAD_SUPERVISOR,
	AccessRoles.LEAD_ROASSIGN, AccessRoles.LEAD_LEADTRADE, AccessRoles.LEAD_INSPNQCI})
@Stateless
@Local(PPLSCPJLocal.class)
public class PPLSCPJProvider implements PPLSCPJLocal{

	private static final String GENERIC_FAILURE = "Unable to process your request.";
	private static final String GENERIC_UNAUTH = "You are not authorized to use this function.";

//	private static final org.apache.logging.log4j.Logger logger = org.apache.logging.log4j.LogManager.getLogger();
	
	@Resource(authenticationType=AuthenticationType.CONTAINER)
	private SessionContext sc;
	
	@PersistenceContext(unitName = "PPLSCPJ_DB")
	protected EntityManager em;
	
	
	
	@RolesAllowed({AccessRoles.EDT_VIEWONLY})
	@Override
	public Response getUserPreferences() {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getUserPreferences");
		GetUserPreferencesTransaction transaction = new GetUserPreferencesTransaction(em, sc);
		return executeTransaction(transaction);		
	}
	
	@RolesAllowed({AccessRoles.EDT_VIEWONLY})
	@Override
	public Response saveUserPreferences(byte[] content) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling saveUserPreferences");
		SaveUserPreferencesTransaction transaction = new SaveUserPreferencesTransaction(em, sc, content);
		return executeTransaction(transaction);		
	}

	@RolesAllowed({AccessRoles.EDT_VIEWONLY})
	@Override
	public Response deleteUserPreferences() {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling deleteUserPreferences");
		DeleteUserPreferencesTransaction transaction = new DeleteUserPreferencesTransaction(em, sc);
		return executeTransaction(transaction);		
	}
	
	@Override
	public Response getStopLightStatus(String xref, String sequence) {
		GetStopLightStatus transaction = new GetStopLightStatus(em,sc, xref, sequence);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getAllStopLightStatus(String xref) {
		GetAllStopLightStatus transaction = new GetAllStopLightStatus(em,sc, xref);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getUsefulInfo(String joint, String hull) {
		
		GetUsefulInfoByJointHullTransaction transaction = new GetUsefulInfoByJointHullTransaction(em,sc, joint, hull);
		
		return executeTransaction(transaction);
	}	
	
	@Override
	public Response getUsefulInfo() {

			
		GetUsefulInfoTransaction transaction = new GetUsefulInfoTransaction(em,sc);
			
			return executeTransaction(transaction);
	
	}
	
	@Override
	public Response getSignatures(String xref) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getSignatures");
		
		GetSignaturesForXrefTransaction transaction = new GetSignaturesForXrefTransaction(em,sc, xref);
		
		return executeTransaction(transaction);
	}	
	
	@Override
	public Response getSignatures(String xref, String sequence) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getSignatures");
		
		GetSignaturesForXrefAndSeqTransaction transaction = new GetSignaturesForXrefAndSeqTransaction(em,sc, xref, sequence);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getPendingSignatures(String xref, String sequence) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getPendingSigns");
		
		GetPendingSignsTransaction transaction = new GetPendingSignsTransaction(em,sc, xref, sequence);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getCommentsForXref(String xref) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getCommentsForXref");
		
		GetCommentsForXrefTransaction transaction = new GetCommentsForXrefTransaction(em,sc, xref);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getOverallDataForXref(String xref) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getOverallDataForXref");
		
		GetOverallDataForXrefTransaction transaction = new GetOverallDataForXrefTransaction(em,sc, xref);
		
		return executeTransaction(transaction);
	}	
	
	@Override
	public Response gatherAllData(String xref, String sequence, String processType) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling gatherAllData");
		
		GatherAllDataTransaction transaction = new GatherAllDataTransaction(em,sc, xref, sequence, processType);
		
		return executeTransaction(transaction);
	}	
	
	@Override
	public Response getOqe(String processType, String routing) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getOqe");
		
		GetOqeTransaction transaction = new GetOqeTransaction(em,sc, processType, routing);
		
		return executeTransaction(transaction);
	}	
	
	@Override
	public Response getRoutings() {

			System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getRoutings");
			
			GetRoutingsTransactions  transaction = new GetRoutingsTransactions(em,sc);
			
			return executeTransaction(transaction);
	
	}
	
	@Override
	public Response getRoutingsSummary(String xref) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getRoutingsSummary");
		
		GetAllRoutingsSummaryTransactions transaction = new GetAllRoutingsSummaryTransactions(em,sc, xref, RoutingSummaryQueryTypes.ALL_ROUTINGS_SUMMARY_QUERY);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getRoutingsSummary(String xref, String sequence) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getRoutingsSummary");
		
		GetRoutingsSummaryTransactions transaction = new GetRoutingsSummaryTransactions(em,sc, xref, sequence, RoutingSummaryQueryTypes.ROUTINGS_SUMMARY_QUERY);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getCurrentRouting(String xref, String sequence) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling getRoutingsSummary");
		
		GetRoutingsSummaryTransactions transaction = new GetRoutingsSummaryTransactions(em,sc, xref, sequence, RoutingSummaryQueryTypes.CURRENT_ROUTING_QUERY);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response insertRouting(byte[] body) {
		
		InsertRoutingTransaction transaction = new InsertRoutingTransaction(em, sc, body);
		return executeTransaction(transaction);
	}
	
	@Override
	public Response insertComment(String xref, byte[] body) {
		
		InsertCommentTransaction transaction = new InsertCommentTransaction(em, sc, xref, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response insertOrUpdateRoutingSummary(String xref, String sequence, byte[] body) {
		
		InsertOrUpdateRoutingSummaryTransaction transaction = new InsertOrUpdateRoutingSummaryTransaction(em, sc, xref, sequence, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response insertOrUpdateRoutingSummaryMethod2(String command, String xref, String sequence, byte[] body) {
		
		InsertOrUpdateRoutingSummaryTransactionMethod2 transaction = new InsertOrUpdateRoutingSummaryTransactionMethod2(em, sc, command, xref, sequence, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response executeSign(byte[] body) {
		System.out.println("User [" + sc.getCallerPrincipal().getName() + "] calling executeSign");
		
		ExecuteSignTransaction transaction = new ExecuteSignTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response initAllRoutingsSummary(String xref, String sequence, String processType) {

		InitializeRoutingsSummaryTransaction transaction = new InitializeRoutingsSummaryTransaction(em,sc, xref, sequence, processType);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response initializeJoint(byte[] body) {
		
		InitializeJointTransaction transaction = new InitializeJointTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getNextState(String processType, String routingType, String action, String condition) {
		
		GetNextStateTransaction transaction = new GetNextStateTransaction(em,sc, processType, routingType, action, condition);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response getStateTransition(String processType, String routingType) {

		GetStateTransitionTransaction transaction = new GetStateTransitionTransaction(em,sc, processType, routingType);

		return executeTransaction(transaction);
	}
	

	@Override
	public Response getCurrentLayer(String xref, String sequence, String processType, String currentRouting) {
		GetCurrentLayerTransaction transaction = new GetCurrentLayerTransaction(em,sc, xref, sequence, processType, currentRouting);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response verifyWelderCount(String xref, String sequence, String welderCount, String currentLayer) {
		VerifyWelderCountTransaction transaction = new VerifyWelderCountTransaction(em,sc, xref, sequence, welderCount, currentLayer);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response adminUpdateEditorial(byte[] body) {
		AdminUpdateEditorialTransaction transaction = new AdminUpdateEditorialTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response executeCutChit(byte[] body) {
		ExecuteCutChitTransaction transaction = new ExecuteCutChitTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getOQEForFinalLayer(String xref, String sequence, String weldLayer){
		CheckOQEForFinalLayerTransaction transaction = new CheckOQEForFinalLayerTransaction(em,sc, xref, sequence, weldLayer);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getSignaturesForRework(String xref, String sequence, String processType) {
		GetSignaturesForAdminUpdateReworkTransaction transaction = new GetSignaturesForAdminUpdateReworkTransaction(em,sc, xref, sequence, processType);
		
		return executeTransaction(transaction);
	}
	@Override
	public Response getSignaturesForCutChit(String xref, String sequence, String processType) {
		GetSignaturesForCutChitTransaction transaction = new GetSignaturesForCutChitTransaction(em,sc, xref, sequence, processType);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getPreviousSequenceStatus(String xref, String sequence) {
		GetPreviousSequenceStatusTransaction transaction = new GetPreviousSequenceStatusTransaction(em,sc, xref, sequence);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response adminUpdateRework(byte[] body) {
		AdminUpdateReworkTransaction transaction = new AdminUpdateReworkTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getKafkaCodeForEvent(byte[] body) {
		GetKafkaCodeForEventTransaction transaction = new GetKafkaCodeForEventTransaction(em,sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getAllKafkaCodes() {
		GetAllKafkaCodsTransaction transaction = new GetAllKafkaCodsTransaction(em, sc);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getKafkaConsumerData(String environment, String auth) {
		GetKafkaConsumerData transaction = new GetKafkaConsumerData(em, sc, environment, auth);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response checkForPermissions(String processType) {
		CheckForPermissionsTransaction transaction = new CheckForPermissionsTransaction(em,sc, processType);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getOverallSeqDataForXref(String xref) {
		GetOverallSeqDataForXrefTransaction transaction = new GetOverallSeqDataForXrefTransaction(em,sc, xref);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response deleteForJFP2(String xref, String sequence, String processType) {
		DeleteForJFP2Transaction transaction = new DeleteForJFP2Transaction(em,sc, xref, sequence, processType);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response initialize() {
		InitializeCPJ transaction = new InitializeCPJ(em,sc);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response testKafkaService() {
		TestKafkaServiceTransaction transaction = new TestKafkaServiceTransaction(em,sc);
		
		return executeTransaction(transaction);
	}
	
	
	@Override
	public Response postKafkaEvent(byte[] body) {
		PostKafkaEventCode transaction = new PostKafkaEventCode(em,sc,body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getNextStateWithConditionCheck(byte[] body) {
		GetNextStateWithConditionCheckTransaction transaction = new GetNextStateWithConditionCheckTransaction(em,sc,body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getThicknessSummary(String xref, String sequence) {

		GetSummaryThicknessTransaction transaction = new GetSummaryThicknessTransaction(em,sc,xref, sequence);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getAllThicknessSummarys(String xref, String sequence) {

		GetAllSummaryThicknessTransaction transaction = new GetAllSummaryThicknessTransaction(em,sc,xref, sequence);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response validateMultipleSigners(String xref, String sequence, String processType, String routingType, String badge) {
		
		ValidateMultipleSignersTransaction transaction = new ValidateMultipleSignersTransaction(em,sc, xref, sequence, processType, routingType, badge);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getNumberOfLeadLayers(String xref, String sequence) {
		
		GetNumberOfLeadLayersTransaction transaction = new GetNumberOfLeadLayersTransaction(em,sc, xref, sequence);

		return executeTransaction(transaction);
	}

	@Override
	public Response getLeadThickness(String xref, String sequence, String processType) {

		GetLeadThicknessTransaction transaction = new GetLeadThicknessTransaction(em,sc,xref, sequence, processType);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getPolyFirstLayerType(String xref, String sequence) {
		
		GetPolyFirstLayerTypeTransaction transaction = new GetPolyFirstLayerTypeTransaction(em,sc,xref, sequence);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response isXrefUpToDate(byte[] body) {
		IsXrefUpToDateTransaction transaction = new IsXrefUpToDateTransaction(em,sc,body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getOqeForProcessType(String processType) {
		GetOqeForProcessTypeTransaction transaction = new GetOqeForProcessTypeTransaction(em,sc,processType);
		
		return executeTransaction(transaction);
	}

	@Override
	public Response insertOverride(byte[] body) {
		InsertOverrideTransaction transaction = new InsertOverrideTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response disableOverride(byte[] body) {
		DisableOverrideTransaction transaction = new DisableOverrideTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getOverrides(String xref, String sequence, String processType) {

		GetOverridesTransaction transaction = new GetOverridesTransaction(em,sc,xref, sequence, processType);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response insertAttachment(byte[] body) {
		InsertAttachmentTransaction transaction = new InsertAttachmentTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response deleteAttachment(byte[] body) {
		DeleteAttachmentTransaction transaction = new DeleteAttachmentTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getAttachments(String xref, String processType) {

		GetAttachmentsTransaction transaction = new GetAttachmentsTransaction(em,sc,xref, processType);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response deactivateAttachment(byte[] body) {
		DeactivateAttachmentTransaction transaction = new DeactivateAttachmentTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	
	@Override
	public Response getCornerstoneExpired(String badge) {

		GetCornerstoneExpiredTransaction transaction = new GetCornerstoneExpiredTransaction(em,sc, badge);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getRequiredValidations(String processType, String routingType) {

		GetRequiredValidationsTransaction transaction = new GetRequiredValidationsTransaction(em,sc, processType, routingType);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response criticalDataChange(String xref) {

		CriticalDataChangeTransaction transaction = new CriticalDataChangeTransaction(em,sc, xref);

		return executeTransaction(transaction);
	}
	
	@Override
	public Response getAttachmentBlobs(byte[] body) {
		GetAttachmentBlobsTransaction transaction = new GetAttachmentBlobsTransaction(em, sc, body);
		
		return executeTransaction(transaction);
	}
	//--------------------------------------------------------------------------------------------
	private String getGenericFailure() {
		return Chason.toString(new SimpleResponse(false, GENERIC_FAILURE).generateJson());
	}
	
	private Response executeTransaction(Transaction transaction) {
		try{
			transaction.execute();
			return Response.ok().entity(transaction.getOutput()).build();
		} catch (BadRequestException e){
			transaction.setRollback();
			return Response.status(400).entity(getBadRequest(e)).build();
		} catch (EJBAccessException e){
			transaction.setRollback();
			return Response.status(403).entity(getUnauth()).build();
		} catch (NotFoundException e){
			transaction.setRollback();
			return Response.status(404).entity(getNotFound(e)).build();	
		}
		catch(UserAuthException e){
			transaction.setRollback();
			return Response.status(500).entity(getUserUnauth(e)).build();
		}
		catch(OutOfSyncException e){
			transaction.setRollback();
			return Response.status(500).entity(getOutOfSync(e)).build();
		}catch(AlreadyExistsException e){
			transaction.setRollback();
			return Response.status(500).entity(getAlreadyExists(e)).build();
		}
		catch (Throwable e){
			transaction.setRollback();
			StringWriter sw = new StringWriter();
			PrintWriter pw = new PrintWriter(sw);
			e.printStackTrace(pw);
			String sStackTrace = sw.toString(); // stack trace as a string
			System.out.println(sStackTrace);
			return Response.status(500).entity(getGenericFailure()).build();
		}
	}

	//Error thrown when a PK is violated and a record already exists
	private String getAlreadyExists(AlreadyExistsException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}
	//Error thrown when an xref is not in sync with the database
	private String getOutOfSync(OutOfSyncException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}
	//Error thrown when a user does not have the required roles to perform an action based on our AUTHORIZATION table
	private String getUserUnauth(UserAuthException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage()).generateJson());
	}
	
	private String getNotFound(NotFoundException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage(), null).generateJson());
	}

	private String getBadRequest(BadRequestException e) {
		return Chason.toString(new SimpleResponse(false, e.getMessage(), null).generateJson());
	}

	private String getUnauth() {
		return Chason.toString(new SimpleResponse(false, GENERIC_UNAUTH).generateJson());
	}

}
