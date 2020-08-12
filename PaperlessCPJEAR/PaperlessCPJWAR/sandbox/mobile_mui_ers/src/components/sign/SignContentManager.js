import React from "react";
import SignatureContent from "./SignatureContent";
import SignatureContentCPJ from "./SignatureContentCPJ";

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
  currentWeldLayer
}) => {
  const content =
    processType === "P2" ? (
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