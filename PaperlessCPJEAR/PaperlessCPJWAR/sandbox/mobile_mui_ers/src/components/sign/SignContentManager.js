import React from "react";
import SignatureContent from "./SignatureContent";
import SignatureContentCPJ from "./SignatureContentCPJ";
import SignatureContentCPJ_AU from "./SignatureContentCPJ_AU";

//Wrapper manager component to divert to the correct sign off pages.  Currently we only need to support CPJ P2 joints
//and non CPJ joints such as structural joints which should be handled only using DXC web services.
//Additional CPJ joints will be added in future drops.  P1, P3, Mechanical, NAVS
const SignContentManager = ({
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData,
  currentWeldLayer,
  cpjSignatures,
  currentRoutingCPJ
}) => {
  const findPendingSigns = () => {
    // console.log("Current Routing: " + currentRoutingCPJ)

    //Filter out based on the current routing and if it is a Pending.
    const routingPendingSign = cpjSignatures.filter(
      signature =>
        signature.signature.routingType === currentRoutingCPJ &&
        signature.signature.pending === "P"
    );

    //  cpjSignatures.map((signature, index) => {
    //   // const oqesList = signature ? getOQEDetails(signature) : null;

    //   let routingName = signature.signature.routingType;  //Default, next check if it's in WELD INT OR FINAL routing and if so append with Layer count".

    //   console.log(`Pending Signatures? ${routingName} Sign Type: ${signature.signature.signType}`)

    //   // signatureRows.push({
    //   //   key: index,
    //   //   username: signature.signature.username,
    //   //   routingType: routingName,
    //   //   dateTime: formattedDate,
    //   //   badge: signature.signature.badge,
    //   //   signType: signature.signature.signType,
    //   //   pending: signature.signature.pending,
    //   //   kicked: signature.signature.kicked,
    //   //   modifiedTime: formattedModifiedDate,
    //   //   changeNumber: signature.signature.changeNumber,
    //   //   details: oqesList
    //   // });

    console.log("Pending Sign: " + routingPendingSign);
    // console.log("Pending Sign: " + routingPendingSign[0].signature.signType);

    //If there is a pending there should only be one at most for each routing.  Flag error notify if more than one Pending is returned?
    //notify(ERROR multiple Pendings for this routing)

    return routingPendingSign;
  };

  //List of all signatures for this xref/seq.  If we find a Pending "P" sign for this routing then we know this is a administrative update
  // Editoral, Rework or Cut Chit scenario.
  const pendingSign = cpjSignatures ? findPendingSigns() : null;

  console.log("Pendings: " + pendingSign)

  // console.log("Pending Length: " + pendingSign.length)

  const content =
    processType === "P2" ? (
      pendingSign.length > 0 ? (
        <SignatureContentCPJ_AU
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
          xref={xref}
          xrefSequence={xrefSequence}
          processType={processType} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
          hull={hull}
          jointNumber={jointNumber}
          handleSubmit={handleSubmit}
          nextJob={nextJob}
          openCloseSignDrawer={openCloseSignDrawer}
          currentWeldLayer={currentWeldLayer}
          pendingSign={pendingSign}
          cpjSignatures={cpjSignatures}
        />
      ) : (
        <SignatureContentCPJ
          oqeData={oqeData}
          userInfo={userInfo}
          ebGatherAllData={ebGatherAllData}
          xref={xref}
          xrefSequence={xrefSequence}
          processType={processType} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
          hull={hull}
          jointNumber={jointNumber}
          handleSubmit={handleSubmit}
          nextJob={nextJob}
          openCloseSignDrawer={openCloseSignDrawer}
          currentWeldLayer={currentWeldLayer}
        />
      )
    ) : (
      <SignatureContent
        oqeData={oqeData}
        xref={xref}
        handleSubmit={handleSubmit}
        nextJob={nextJob}
        openCloseSignDrawer={openCloseSignDrawer}
      />
    );

  return <>{content}</>;
};

export default SignContentManager;
