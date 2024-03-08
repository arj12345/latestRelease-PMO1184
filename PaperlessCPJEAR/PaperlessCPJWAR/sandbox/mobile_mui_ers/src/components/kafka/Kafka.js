import axios from "axios";
import { TURN_ON_KAFKA_NOTIFY_DETAILS} from "../../Configs";
import { CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";
import notify, { ERROR } from "../alerts/notifier";
import stopWatch from "../debugLive/stopWatch";

export default class Kafka {
  constructor(
    xref,
    xrefSeq,
    routingType,
    signType,
    signDetails,
    processType,
    userInfo,
    ebGatherAllData,
    info,
  ) {
    this.xref = xref;
    this.xrefSeq = xrefSeq;
    this.routingType = routingType;
    this.signType = signType;
    this.signDetails = signDetails;
    this.processType = processType;
    this.userInfo = userInfo;
    this.ebGatherAllData = ebGatherAllData;
    this.info = info;
  }

  async postSignEvent() {

    const startTime = Date.now();

    let eventCode;

    //Get the correct kafka event type
    const getKafkaEventBody = {
      action: this.routingType,
      signType: this.signType,  // S, Z, K
      signDetails: this.signDetails,  //Always Regular for S, Z, K   Other option to match with DB is Validation
      processType: this.processType,
    }

    //Code For Event Response
    const cfeR = await axios.post(`${MOBILE_ERS_BASE}/getKafkaCodeForEvent`, getKafkaEventBody, CREDS_LOCAL);

    const responseStatus = await cfeR.status;


    if (responseStatus === 200) {
      eventCode = cfeR.data.data;
      const postEventResponse = await axios.post(`${MOBILE_ERS_BASE}/postKafkaEvent`, this.kafkaPostEventBody(eventCode), CREDS_LOCAL);

      console.log(`***********  Kafka Post Message Response using event code ${eventCode}`)
      console.log(postEventResponse)

      const postEventStatus = await postEventResponse.status;

      if(postEventStatus === 200){
        const elapsedTime = stopWatch(startTime);
        console.log(`Success, ${postEventResponse.data.data}. Time Elapsed: ${elapsedTime}`)
        TURN_ON_KAFKA_NOTIFY_DETAILS && notify(`${postEventResponse.data.data}. Time Elapsed: ${elapsedTime}`)
      }
      else{
        const elapsedTime = stopWatch(startTime);
        console.log(`Failed, ${postEventResponse.data.data}. Time Elapsed: ${elapsedTime}`)
        TURN_ON_KAFKA_NOTIFY_DETAILS && notify(`${postEventResponse.data.data}. Time Elapsed: ${elapsedTime}`, ERROR)
      }
    }
    else {
      console.log("Kafka Event Code service call failed. /getKafkaCodeForEvent")
    }
  }

  kafkaPostEventBody = (eventCode) => {
    // console.log(this.info)
    console.log(this.ebGatherAllData)
    const payload = {
      // id: null, //No Need to Set  Raw
      badge: this.userInfo.badge,  //Need to get from SSO or personInfo Service //8 char max
      xref: this.xref, // 16 char max
      sequence: this.currentXrefSeq,  //8 char max
      // event_category: null,  //No Need to Set  //16 char max
      event_code: eventCode,     //128 char max
      event_details: eventCode, //No Need to Set   //255 char max
      foreman_code: this.info.foremanCode,   //From DXC CPJ info with details Service call on XREF  //16 char max, needs at least one whitespace space else 500 response
      department: this.userInfo.departmentnumber,   //8 char max
      supervisor_badge: "NA",  //From DXC CPJ info with details Service call on XREF  //8 char max, needs at least one whitespace space else 500 response
      lead_trade: this.info.leadTrade, //From DXC CPJ info with details Service call on XREF  // 8 char max
      ship: this.info.hull, //From DXC CPJ info with details Service call on XREF   // 4 char max
      work_order: this.info.order, //From DXC CPJ info with details Service call on XREF  //16 char max
      item_designator_type: "JOINT_NUMBER", //From DXC CPJ info with details Service call on XREF   //16 char max, has to be JOINT_NUMBER or BAY_NUMBER
      item_designator: this.info.jointNum, //From DXC CPJ info with details Service call on XREF   //16 char max
      // creator: "",   //20 char max
      // created: null,  //TimeStamp
    }
    
    return payload;
  }

}
