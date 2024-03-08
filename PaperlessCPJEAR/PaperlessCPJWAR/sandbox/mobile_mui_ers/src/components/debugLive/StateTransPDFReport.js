import jsPDF from 'jspdf';
import React from "react";

const StateTransPDFReport = ({ routings, strP1, strP2, processType, setOpenPDF }) => {

  
  if (!routings && !processType && (stateTransitionRecords.length > 1)) {
    return null;
  }

  const today = new Date
  const dateCreated = today.toDateString()
  const timeCreated = today.toLocaleTimeString()

  let doc = new jsPDF('portrait');

  const openPDF = async () => {
    // await delay(2000)
    setOpenPDF(false)
    // await timeout(4000); //for 1 sec delay
    // doc.output('dataurlnewwindow');
    // doc.output("dataurlnewwindow", { filename: `StateTransitionReport${dateCreated}.pdf` });
    doc.output("dataurlnewwindow", { filename: `RoutingsAndStates.pdf` });

  }

  function generatePDF(routings, strP1, strP2, processType) {

    const stateTransitionRecords = (processType === "P1" ? strP1 : strP2)

    const routingRecords = routings && routings.data && routings.data.data;

    const routingsByProcessType = routingRecords.filter(routing => routing.id.processType === processType)
    //document constants
    // let doc = new jsPDF('landscape')
    // let doc = new jsPDF('portrait');

    const leftMargin = 5;
    const lineHeight = 10;
    const docWidth = doc.internal.pageSize.getWidth();
    const docHeight = doc.internal.pageSize.getHeight();
    const tab = "    ";
    const documentProperties = {
      doc: doc,
      leftMargin: leftMargin,
      lineHeight: lineHeight,
      docWidth: docWidth,
      docHeight: docHeight,
      tab: tab
    }
    doc.deletePage(1)

    documentProperties.doc.addPage("a4", "p");
    documentProperties.doc.setFont("Roboto");

    //Set Title
    documentProperties.doc.setFontSize(24);
    documentProperties.doc.text(
      `${processType} ROUTINGS ${dateCreated} ${timeCreated}`,
      docWidth / 5,
      documentProperties.lineHeight * 1.5,
      "left"
    );

    documentProperties.doc.setFontSize(14);

    routingsByProcessType.map((r, index) => {

      const count = index + 1;
      const displayString = `${count}. ${r.id.routingType}`

      documentProperties.doc.text(
        displayString,
        docWidth / 3,
        documentProperties.lineHeight * (index + 3),
        "left"
      );
    })

    documentProperties.doc.addPage("a4", "l");
    documentProperties.doc.setFontSize(9);
    documentProperties.doc.setFont("Roboto");

    documentProperties.doc.autoTable({
      head: [['Count', 'Routing', 'Action', 'Next Routing', 'Condition']],
      body: stateTransitionRecords
    })
    openPDF();
  }


  return (
    <>
      {generatePDF(routings, strP1, strP2, processType)}
    </>
  );
};

export default StateTransPDFReport;
