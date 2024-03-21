import {PolySummaryThicknessData} from "../../../model/internal/Miscellaneous";

function createTotalLine(totals: { T1Display: any; T2Display: any; T3Display: any; }, totalName: string) {
    return [
        {
            content: totalName + " : ",
            colSpan: 2,
            align: "right"
        },
        totals.T1Display,
        totals.T2Display,
        totals.T3Display,
        "",
        ""
    ];
}

export default function parseThicknessSummary(allThicknessSummary: PolySummaryThicknessData[], sequence: string) {
    //parse weldProcs into table array

    const thicknessSummary = [];
    for (let k = 0; k < allThicknessSummary.length; k++) {
        if (parseInt(sequence.trim()) - 1 === k) {
            const layers = allThicknessSummary[k].layers;
            if (layers) {
                for (let i = 0; i < layers.length; i++) {
                    const t1 = layers[i].T1;
                    const t2 = layers[i].T2;
                    const t3 = layers[i].T3;
                    const kind = layers[i].kind;
                    const type = layers[i].type;
                    const washer = layers[i].washer;
                    const newLine = [
                        i + 1,
                        washer,
                        t1,
                        t2,
                        t3,
                        kind,
                        type
                    ];
                    thicknessSummary.push(newLine);
                }
            }
            const overallTotal = allThicknessSummary[k].overallTotal;
            thicknessSummary.push(createTotalLine(overallTotal, "Overall Total"));
            const HDPETotal = allThicknessSummary[k].HDPETotal;
            thicknessSummary.push(createTotalLine(HDPETotal, "HDPE Total"));
            const PPCTotal = allThicknessSummary[k].PPCTotal;
            thicknessSummary.push(createTotalLine(PPCTotal, "PPC Total"));
            const beadsTotal = allThicknessSummary[k].beadsTotal;
            thicknessSummary.push(createTotalLine(beadsTotal, "Beads Total"));

            break
        }
    }



    return thicknessSummary
}