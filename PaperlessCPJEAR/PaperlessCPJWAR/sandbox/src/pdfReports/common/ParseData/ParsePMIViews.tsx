
export default function ParsePMIViews(pmiViews: { viewName: any; owningModelId: any; owningModelRev: any; }[]) {
    const pmiDisplayRecords = []

    pmiViews && pmiViews.map((pmi: { viewName: any; owningModelId: any; owningModelRev: any; }, index: number) => {
        const newRecord = []

        const pmiViewName = pmi.viewName
        const owningModelId = pmi.owningModelId
        const owningModelRev = pmi.owningModelRev

        newRecord.push(
            {
                content: index + 1,  //Display Records Counter 
                colSpan: 0,
                styles: { fontStyle: 'bold' }
            },
            {
                content: pmiViewName,
                colSpan: 0,
                styles: { fontStyle: 'bold' }
            },
            {
                content: owningModelId,
                colSpan: 0,
                styles: { fontStyle: 'bold' }
            },
            {
                content: owningModelRev,
                colSpan: 0,
                styles: { fontStyle: 'bold' }
            },
        )


        pmiDisplayRecords.push(newRecord);

    })

    if(pmiViews && pmiViews.length === 0) {  //If there are zero PMI views found then display a note in PDF to let user know.
        pmiDisplayRecords.push(
            [{
                content: "Zero PMI View Records Found.",
                colSpan: 0,
                styles: { fontStyle: 'bold' }
            }]
        );

    }

    return pmiDisplayRecords
}