package com.gdeb.pplscpj.rest.services;

import javax.annotation.PostConstruct;
import javax.ejb.EJB;
import javax.naming.InitialContext;
import javax.naming.NamingException;
import javax.ws.rs.DELETE;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.Response;
import javax.ws.rs.core.SecurityContext;

import com.gdeb.pplscpj.ejb.PPLSCPJLocal;
import com.gdeb.pplscpj.rest.app.PPLSCPJApplication;

@Path("/")
public class RootService {

	public static final String GET_USEFUL_INFO_BY_JOINT_HULL = "/getInfo/{joint}/{hull}";
	public static final String GET_USEFUL_INFO = "/getInfo";
	public static final String GET_SIGNATURES = "/getSignatures/{xref}/{sequence}";
	public static final String GET_ALL_SIGNATURES = "/getSignatures/{xref}";
	public static final String GET_PENDING_SIGNATURES = "/getPendingSignatures/{xref}/{sequence}";
	public static final String GET_ROUTINGS = "/getRoutings";
	public static final String GET_ROUTINGS_SUMMARY = "/getRoutingsSummary/{xref}/{sequence}";
	public static final String GET_ALL_ROUTINGS_SUMMARY = "/getRoutingsSummary/{xref}";
	public static final String GET_CURRENT_ROUTING = "/getCurrentRouting/{xref}/{sequence}";
	public static final String GET_COMMENTS = "/getComments/{xref}";
	public static final String GET_OVERALL_DATA = "/getOverallData/{xref}";
	public static final String GATHER_ALL_DATA = "/gatherAllData/{xref}/{sequence}/{processType}";
	public static final String GET_OQE = "/getOqe/{processType}/{routing}";
	public static final String INSERT_ROUTING = "/addRouting";
	public static final String INSERT_COMMENT = "/addComment/{xref}";
	public static final String INSERT_UPDATE_ROUTING_SUMMARY = "/addOrUpdateRoutingSummary/{xref}/{sequence}";
	public static final String INSERT_UPDATE_ROUTING_SUMMARY_METHOD2 = "/routingSummary/{command}/{xref}/{sequence}";
	public static final String INIT_ROUTINGS_SUMMARY = "/initRoutingsSummary/{xref}/{sequence}/{processType}";
	public static final String INITIALIZE_JOINT = "/initializeJoint";
	public static final String EXECUTE_SIGN = "/executeSign";
	public static final String EXECUTE_HYBRID_SIGN = "/executeHybridSign";
	public static final String GET_NEXT_STATE = "/getNextState/{processType}/{routingType}/{action}/{condition}";
	public static final String GET_CURRENT_LAYER = "/getCurrentLayer/{xref}/{sequence}/{processType}/{currentRouting}";
	public static final String VERIFY_WELDER_COUNT = "/verifyWelderCountAndCheckForFinalSign/{xref}/{sequence}/{welderCount}/{currentLayer}";
	public static final String ADMIN_UPDATE_EDITORIAL = "/adminUpdateEditorial";
	public static final String EXECUTE_CUTCHIT = "/cutChit";
	public static final String GET_OQE_FOR_FINAL_LAYER = "/getOQEForFinalLayer/{xref}/{sequence}/{weldLayer}";
	public static final String GET_SIGNATURES_FOR_REWORK = "/getSignaturesForRework/{xref}/{sequence}/{processType}";
	public static final String GET_SIGNATURES_FOR_CUTCHIT = "/getSignaturesForCutChit/{xref}/{sequence}/{processType}";
	public static final String GET_PREVIOUS_SEQUENCE_STATUS = "/getPreviousSeqStatus/{xref}/{sequence}";
	public static final String ADMIN_UPDATE_REWORK = "/adminUpdateRework";
	public static final String GET_KAFKA_CODE_FOR_EVENT = "/getKafkaCodeForEvent";
	public static final String GET_ALL_KAFKA_CODES = "/getAllKafkaCodes";
	public static final String GET_KAFKA_CONSUMER_DATA = "/getKafkaConsumerData/{environment}/{auth}";
	public static final String CHECK_FOR_PERMISSIONS = "/checkForPermissions/{processType}";
	public static final String GET_OVERALL_SEQ_DATA = "/getOverallSeqData/{xref}";
	public static final String DELETE_FOR_JFP2 = "/deleteForJFP2/{xref}/{sequence}/{processType}";
	public static final String INITIALIZE = "/initialize";
	public static final String TEST_KAFKA_SERVICE = "/testKafkaService";
	public static final String POST_KAFKA_EVENT = "/postKafkaEvent";
	public static final String GET_NEXT_WITH_CONDITION_CHECK = "/getNextStateWithConditionCheck";
	public static final String GET_STOP_LIGHT_STATUS = "/getStopLightStatus/{xref}/{sequence}";
	public static final String GET_ALL_STOP_LIGHT_STATUS = "/getAllStopLightStatuses/{xref}";
	public static final String GET_THICKNESS_SUMMARY="/getThicknessSummary/{xref}/{sequence}";
	public static final String GET_ALL_THICKNESS_SUMMARYS="/getAllThicknessSummarys/{xref}/{sequence}";
	public static final String VALIDATE_MULTIPLE_SIGNERS="/validateMultipleSigners/{xref}/{sequence}/{processType}/{routingType}/{badge}";
	public static final String GET_NUMBER_OF_LEAD_LAYERS="/getNumberOfLeadLayers/{xref}/{sequence}";
	public static final String GET_LEAD_THICKNESS="/getLeadThickness/{xref}/{sequence}/{processType}";
	public static final String GET_POLY_FIRST_LAYER_TYPE="/getPolyFirstLayerType/{xref}/{sequence}";
	public static final String IS_XREF_UP_TO_DATE="/isXrefUpToDate";
	public static final String GET_OQE_FOR_PROCESS_TYPE = "/getOqeForProcessType/{processType}";
	public static final String INSERT_OVERRIDE = "/insertOverride";
	public static final String DISABLE_OVERRIDE = "/disableOverride";
	public static final String GET_OVERRIDES = "/getOverrides/{xref}/{sequence}/{processType}";
	public static final String INSERT_ATTACHMENT = "/insertAttachment";
	public static final String DELETE_ATTACHMENT = "/deleteAttachment";
	public static final String GET_ATTACHMENTS = "/getAttachments/{xref}/{processType}";
	public static final String DEACTIVATE_ATTACHMENT = "/deactivateAttachment";
	public static final String GET_CORNERSTONE_EXPIRED = "/getCornerstoneExpired/{badge}";
	//PMO-1184 Phase 1 - CGOLDM-2794
	public static final String GET_EXPIRED_USER_CERTIFICATIONS = "/getExpiredUserCertifications/{badge}";
	public static final String GET_REQUIRED_VALIDATIONS = "/getRequiredValidations/{processType}/{routingType}";
	public static final String CRITICAL_DATA_CHANGE = "/criticalDataChange/{xref}";
	public static final String GET_ATTACHMENT_BLOBS = "/getAttachmentBlobs";
	public static final String GET_STATE_TRANSITION = "/getStateTransition/{processType}/{routingType}";
	public static final String PREFERENCES = "/preferences";
	public static final String USER_PROFILE = "/userProfile/{badge}";
	public static final String GET_XREFS_SIGN_DATA = "/getXREFSSignData/{processType}/{hull}";  //PMO-798 - FLEXHOSE

	public static final String GET_ERROR_CODE = "/getErrorCode/{code}";  //PMO-1184
	public static final String GET_ALL_ERROR_CODES = "/getAllErrorCodes";  //PMO-1184
	public static final String GET_LOGS_BY_ERROR_CODE = "/getLogsByErrorCode/{errorCode}";
	public static final String INSERT_LOG = "/insertLog";
	public static final String GET_VPART_DETAIL_BY_CATALOG_NUMBER = "/getVPartDetailByCatalogNumber/{catalogNumber}";
	public static final String BI_METALLIC_PRE_HEAT_VALIDATION = "/biMetallicPreHeatValidation/{techSheet}/{thickestDim}/{preHeat}/{jiMaterial}/{jointType}";
	

	
	@EJB
	PPLSCPJLocal resource;

	@Context
	private SecurityContext securityContext;

	@PostConstruct
	public void grabBean() {
		try {
			InitialContext ctx = new InitialContext();
			String lookupName = PPLSCPJApplication.PPLSCPJ_EJB_JNDI;
			resource = (PPLSCPJLocal) ctx.lookup(lookupName);
		} catch (NamingException e) {
			e.printStackTrace();
		}
	}


	@GET
	@Path(PREFERENCES)
	@Produces("application/json")
	public Response getUserPreferences() {
		return resource.getUserPreferences();
	}

	@POST
	@Path(PREFERENCES)
	@Produces("application/json")
	public Response saveUserPreferences(byte[] body) {
		return resource.saveUserPreferences(body);
	}

	@DELETE
	@Path(PREFERENCES)
	@Produces("application/json")
	public Response deleteUserPreferences() {
		return resource.deleteUserPreferences();
	}

	@GET
	@Path(GET_USEFUL_INFO_BY_JOINT_HULL)
	@Produces("application/json")
	public Response getUsefulInfo(@PathParam("joint") String joint, @PathParam("hull") String hull){

		return resource.getUsefulInfo(joint, hull);
	}

	@GET
	@Path(GET_USEFUL_INFO)
	@Produces("application/json")
	public Response getUsefulInfo(){

		return resource.getUsefulInfo();
	}

	@POST
	@Path(INITIALIZE_JOINT)
	@Produces("application/json")
	public Response initializeJoint(byte[] body) {
		return resource.initializeJoint(body);
	}

	@POST
	@Path(INIT_ROUTINGS_SUMMARY)
	@Produces("application/json")
	public Response initAllRoutingsSummary(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType) {
		return resource.initAllRoutingsSummary(xref, sequence, processType);
	}

	@POST
	@Path(INSERT_ROUTING)
	@Produces("application/json")
	public Response insertRouting (byte[] body){
		return resource.insertRouting(body);
	}

	@POST
	@Path(INSERT_COMMENT)
	@Produces("application/json")
	public Response insertComment (@PathParam("xref") String xref, byte[] body){
		return resource.insertComment(xref, body);
	}

	@POST
	@Path(INSERT_UPDATE_ROUTING_SUMMARY)
	@Produces("application/json")
	public Response insertOrUpdateRoutingSummary(@PathParam("xref") String xref, @PathParam("sequence") String sequence, byte[] body){
		return resource.insertOrUpdateRoutingSummary(xref, sequence, body);
	}

	@POST
	@Path(INSERT_UPDATE_ROUTING_SUMMARY_METHOD2)
	@Produces("application/json")
	public Response insertOrUpdateRoutingSummaryMethod2(@PathParam("command") String command, @PathParam("xref") String xref, @PathParam("sequence") String sequence, byte[] body){
		return resource.insertOrUpdateRoutingSummaryMethod2(command, xref, sequence, body);
	}

	@GET
	@Path(GET_SIGNATURES)
	@Produces("application/json")
	public Response getSignatures(@PathParam("xref") String xref, @PathParam("sequence") String sequence){

		return resource.getSignatures(xref, sequence);
	}

	@GET
	@Path(GET_ALL_SIGNATURES)
	@Produces("application/json")
	public Response getSignatures(@PathParam("xref") String xref){

		return resource.getSignatures(xref);
	}

	@GET
	@Path(GET_PENDING_SIGNATURES)
	@Produces("application/json")
	public Response getPendingSignatures(@PathParam("xref") String xref, @PathParam("sequence") String sequence){

		return resource.getPendingSignatures(xref, sequence);
	}

	@GET
	@Path(GET_COMMENTS)
	@Produces("application/json")
	public Response getCommentsForXref(@PathParam("xref") String xref){

		return resource.getCommentsForXref(xref);
	}

	@GET
	@Path(GET_ROUTINGS_SUMMARY)
	@Produces("application/json")
	public Response getRoutingsSummary(@PathParam("xref") String xref, @PathParam("sequence") String sequence){

		return resource.getRoutingsSummary(xref, sequence);
	}

	@GET
	@Path(GET_ALL_ROUTINGS_SUMMARY)
	@Produces("application/json")
	public Response getRoutingsSummary(@PathParam("xref") String xref){

		return resource.getRoutingsSummary(xref);
	}

	@GET
	@Path(GET_CURRENT_ROUTING)
	@Produces("application/json")
	public Response getCurrentRouting(@PathParam("xref") String xref, @PathParam("sequence") String sequence){

		return resource.getCurrentRouting(xref, sequence);
	}

	@GET
	@Path(GET_ROUTINGS)
	@Produces("application/json")
	public Response getRoutings(){

		return resource.getRoutings();
	}

	@GET
	@Path(GET_OVERALL_DATA)
	@Produces("application/json")
	public Response getOverallDataForXref(@PathParam("xref") String xref){
		return resource.getOverallDataForXref(xref);
	}

	@GET
	@Path(GATHER_ALL_DATA)
	@Produces("application/json")
	public Response gatherAllData(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){
		return resource.gatherAllData(xref, sequence, processType);
	}

	@GET
	@Path(GET_OQE)
	@Produces("application/json")
	public Response getOqe(@PathParam("processType") String processType, @PathParam("routing") String routing){
		return resource.getOqe(processType, routing);
	}

	@POST
	@Path(EXECUTE_SIGN)
	@Produces("application/json")
	public Response executeSign(byte[] body){
		//logger.info("HIT EXECUTE SIGN IN THE WAR");
		return resource.executeSign(body);
	}

	@POST
	@Path(EXECUTE_HYBRID_SIGN)
	@Produces("application/json")
	public Response executeHybridSign(byte[] body){
		//logger.info("HIT EXECUTE HYBRID SIGN IN THE WAR");
		return resource.executeHybridSign(body);
	}

	@GET
	@Path(GET_NEXT_STATE)
	@Produces("application/json")
	public Response getNextState(@PathParam("processType") String processType, @PathParam("routingType") String routingType, @PathParam("action") String action, @PathParam("condition") String condition ){

		return resource.getNextState(processType, routingType, action, condition);
	}
	@GET
	@Path(GET_STATE_TRANSITION)
	@Produces("application/json")
	public Response getStateTransition(@PathParam("processType") String processType, @PathParam("routingType") String routingType){

		return resource.getStateTransition(processType, routingType);
	}

	@GET
	@Path(GET_CURRENT_LAYER)
	@Produces("application/json")
	public Response getCurrentWeldLayer(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType, @PathParam("currentRouting") String currentRouting){

		return resource.getCurrentLayer(xref, sequence, processType, currentRouting);
	}

	@GET
	@Path(VERIFY_WELDER_COUNT)
	@Produces("application/json")
	public Response verifyWelderCount(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("welderCount") String welderCount, @PathParam("currentLayer") String currentLayer){

		return resource.verifyWelderCount(xref, sequence, welderCount, currentLayer);
	}

	@POST
	@Path(EXECUTE_CUTCHIT)
	@Produces("application/json")
	public Response executeCutChit(byte[] body){
		return resource.executeCutChit(body);
	}

	@POST
	@Path(ADMIN_UPDATE_EDITORIAL)
	@Produces("application/json")
	public Response adminUpdateEditorial(byte[] body){
		return resource.adminUpdateEditorial(body);
	}

	@GET
	@Path(GET_OQE_FOR_FINAL_LAYER)
	@Produces("application/json")
	public Response getOQEForFinalLayer(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("weldLayer") String weldLayer){
		return resource.getOQEForFinalLayer(xref, sequence, weldLayer);
	}

	@GET
	@Path(GET_SIGNATURES_FOR_REWORK)
	@Produces("application/json")
	public Response getSignaturesForRework(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){
		return resource.getSignaturesForRework(xref, sequence, processType);
	}

	@GET
	@Path(GET_SIGNATURES_FOR_CUTCHIT)
	@Produces("application/json")
	public Response getSignaturesForCutChit(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){
		return resource.getSignaturesForCutChit(xref, sequence, processType);
	}

	@GET
	@Path(GET_STOP_LIGHT_STATUS)
	@Produces("application/json")
	public Response getStopLightStatus(@PathParam("xref") String xref, @PathParam("sequence") String sequence){
		return resource.getStopLightStatus(xref, sequence);
	}

	@GET
	@Path(GET_ALL_STOP_LIGHT_STATUS)
	@Produces("application/json")
	public Response getStopLightStatus(@PathParam("xref") String xref){
		return resource.getAllStopLightStatus(xref);
	}

	@GET
	@Path(GET_PREVIOUS_SEQUENCE_STATUS)
	@Produces("application/json")
	public Response getPreviousSequenceStatus(@PathParam("xref") String xref, @PathParam("sequence") String sequence){
		return resource.getPreviousSequenceStatus(xref, sequence);
	}

	@POST
	@Path(ADMIN_UPDATE_REWORK)
	@Produces("application/json")
	public Response adminUpdateRework(byte[] body){
		return resource.adminUpdateRework(body);
	}

	@POST
	@Path(GET_KAFKA_CODE_FOR_EVENT)
	@Produces("application/json")
	public Response getKafkaCodeForEvent(byte[] body){
		return resource.getKafkaCodeForEvent(body);
	}

	@GET
	@Path(GET_ALL_KAFKA_CODES)
	@Produces("application/json")
	public Response getAllKafkaCodes(){
		return resource.getAllKafkaCodes();
	}

	@GET
	@Path(GET_KAFKA_CONSUMER_DATA)
	@Produces("application/json")
	public Response getKafkaConsumerData(@PathParam("environment") String environment, @PathParam("auth") String auth){
		return resource.getKafkaConsumerData(environment, auth);
	}

	@GET
	@Path(CHECK_FOR_PERMISSIONS)
	@Produces("application/json")
	public Response checkForPermissions(@PathParam("processType") String processType){
		return resource.checkForPermissions(processType);
	}

	@GET
	@Path(GET_OVERALL_SEQ_DATA)
	@Produces("application/json")
	public Response getOverallSeqDataForXref(@PathParam("xref") String xref){
		return resource.getOverallSeqDataForXref(xref);
	}
	@GET
	@Path(DELETE_FOR_JFP2)
	@Produces("application/json")
	public Response deleteForJFP2(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){
		return resource.deleteForJFP2(xref, sequence, processType);
	}
	@GET
	@Path(INITIALIZE)
	@Produces("application/json")
	public Response initialize(){
		return resource.initialize();
	}
	@GET
	@Path(TEST_KAFKA_SERVICE)
	@Produces("application/json")
	public Response testKafkaService(){

		return resource.testKafkaService();
	}

	@POST
	@Path(POST_KAFKA_EVENT)
	@Produces("application/json")
	public Response postKafkaEvent(byte[] body){
		return resource.postKafkaEvent(body);
	}

	@POST
	@Path(GET_NEXT_WITH_CONDITION_CHECK)
	@Produces("application/json")
	public Response getNextStateWithConditionCheck(byte[] body){
		return resource.getNextStateWithConditionCheck(body);
	}
	@GET
	@Path(GET_THICKNESS_SUMMARY)
	@Produces("application/json")
	public Response getThicknessSummary(@PathParam("xref") String xref, @PathParam("sequence") String sequence){
		return resource.getThicknessSummary(xref, sequence);
	}
	@GET
	@Path(GET_ALL_THICKNESS_SUMMARYS)
	@Produces("application/json")
	public Response getAllThicknessSummarys(@PathParam("xref") String xref, @PathParam("sequence") String sequence){
		return resource.getAllThicknessSummarys(xref, sequence);
	}
	@GET
	@Path(VALIDATE_MULTIPLE_SIGNERS)
	@Produces("application/json")
	public Response validateMultipleSigners(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType, @PathParam("routingType") String routingType, @PathParam("badge") String badge){
		return resource.validateMultipleSigners(xref, sequence, processType, routingType, badge);
	}
	@GET
	@Path(GET_NUMBER_OF_LEAD_LAYERS)
	@Produces("application/json")
	public Response getNumberOfLeadLayers(@PathParam("xref") String xref, @PathParam("sequence") String sequence){
		return resource.getNumberOfLeadLayers(xref, sequence);
	}
	@GET
	@Path(GET_LEAD_THICKNESS)
	@Produces("application/json")
	public Response getLeadThickness(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){
		return resource.getLeadThickness(xref, sequence, processType);
	}
	@GET
	@Path(GET_POLY_FIRST_LAYER_TYPE)
	@Produces("application/json")
	public Response getPolyFirstLayerType(@PathParam("xref") String xref, @PathParam("sequence") String sequence){

		return resource.getPolyFirstLayerType(xref, sequence);
	}
	@POST
	@Path(IS_XREF_UP_TO_DATE)
	@Produces("application/json")
	public Response isXrefUpToDate(byte[] body){

		return resource.isXrefUpToDate(body);
	}

	@GET
	@Path(GET_OQE_FOR_PROCESS_TYPE)
	@Produces("application/json")
	public Response getOqeForProcessType(@PathParam("processType") String processType){
		return resource.getOqeForProcessType(processType);
	}

	@POST
	@Path(INSERT_OVERRIDE)
	@Produces("application/json")
	public Response insertOverride(byte[] body){

		return resource.insertOverride(body);
	}

	@POST
	@Path(DISABLE_OVERRIDE)
	@Produces("application/json")
	public Response disableOverride(byte[] body){

		return resource.disableOverride(body);
	}

	@GET
	@Path(GET_OVERRIDES)
	@Produces("application/json")
	public Response getOverrides(@PathParam("xref") String xref, @PathParam("sequence") String sequence, @PathParam("processType") String processType){

		return resource.getOverrides(xref, sequence, processType);
	}

	@POST
	@Path(INSERT_ATTACHMENT)
	@Produces("application/json")
	public Response insertAttachment(byte[] body){

		return resource.insertAttachment(body);
	}

	@POST
	@Path(DELETE_ATTACHMENT)
	@Produces("application/json")
	public Response deleteAttachment(byte[] body){

		return resource.deleteAttachment(body);
	}

	@GET
	@Path(GET_ATTACHMENTS)
	@Produces("application/json")
	public Response getAttachments(@PathParam("xref") String xref, @PathParam("processType") String processType){

		return resource.getAttachments(xref, processType);
	}

	@POST
	@Path(DEACTIVATE_ATTACHMENT)
	@Produces("application/json")
	public Response deactivateAttachment(byte[] body){

		return resource.deactivateAttachment(body);
	}

	@GET
	@Path(GET_CORNERSTONE_EXPIRED)
	@Produces("application/json")
	public Response getCornerstoneExpired(@PathParam("badge") String badge){

		return resource.getCornerstoneExpired(badge);
	}

	@GET
	@Path(GET_EXPIRED_USER_CERTIFICATIONS)
	@Produces("application/json")
	public Response getExpiredUserCertifications(@PathParam("badge") String badge){

		return resource.getExpiredUserCertifications(badge);
	}

	@GET
	@Path(GET_REQUIRED_VALIDATIONS)
	@Produces("application/json")
	public Response getRequiredValidations(@PathParam("processType") String processType, @PathParam("routingType") String routingType){

		return resource.getRequiredValidations(processType, routingType);
	}

	@GET
	@Path(CRITICAL_DATA_CHANGE)
	@Produces("application/json")
	public Response criticalDataChange(@PathParam("xref") String xref){

		return resource.criticalDataChange(xref);
	}

	@POST
	@Path(GET_ATTACHMENT_BLOBS)
	@Produces("application/json")
	public Response getAttachmentBlobs(byte[] body){

		return resource.getAttachmentBlobs(body);
	}

	@GET
	@Path(USER_PROFILE)
	@Produces("application/json")
	public Response getUserProfileByBadge(@PathParam("badge") String badge) {
		return resource.getUserProfileByBadge(badge);
	}

	@GET
	@Path(GET_XREFS_SIGN_DATA)
	@Produces("application/json")
	public Response getXREFsSignData(@PathParam("processType") String processType, @PathParam("hull") String hull){

		return resource.getXREFsSignData(processType, hull);
	}

	@GET
	@Path(GET_ERROR_CODE)
	@Produces("application/json")
	public Response getErrorCode(@PathParam("code") String code){

		return resource.getErrorCode(code);
	}

	@GET
	@Path(GET_ALL_ERROR_CODES)
	@Produces("application/json")
	public Response getAllErrorCodes(){

		return resource.getAllErrorCodes();
	}

	@GET
	@Path(GET_LOGS_BY_ERROR_CODE)
	@Produces("application/json")
	public Response getLogsByErrorCode(@PathParam("errorCode") String errorCode){

		return resource.getLogsByErrorCode(errorCode);
	}

	@POST
	@Path(INSERT_LOG)
	@Produces("application/json")
	public Response insertLog(byte[] body){

		return resource.insertLog(body);
	}

	@GET
	@Path(GET_VPART_DETAIL_BY_CATALOG_NUMBER)
	@Produces("application/json")
	public Response getVPartDetailByCatalogNumber(@PathParam("catalogNumber") String catalogNumber){

		return resource.getVPartDetailByCatalogNumber(catalogNumber);
	}
	@GET
	@Path(BI_METALLIC_PRE_HEAT_VALIDATION)
	@Produces("application/json")
	public Response biMetallicPreHeatValidation(@PathParam("techSheet") String techSheet, @PathParam("thickestDim") String thickestDim, @PathParam("preHeat") String preHeat, @PathParam("jiMaterial") String jiMaterial, @PathParam("jointType") String jointType){
		return resource.biMetallicPreHeatValidation(techSheet, thickestDim, preHeat, jiMaterial, jointType);
	}
}

