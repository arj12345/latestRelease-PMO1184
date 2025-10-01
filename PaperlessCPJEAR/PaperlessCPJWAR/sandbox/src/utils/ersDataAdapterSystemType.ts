import { Row } from "@d604/origin-ui";
import { SystemTypeAndLeadTradeSearchResult } from "../model/ers/ErsSearch";

//PMO-798 - FLEXHOSE
export default function(ersList:SystemTypeAndLeadTradeSearchResult[], favoriteCell:(ers: SystemTypeAndLeadTradeSearchResult)=>JSX.Element, displayXrefCell:(ers: SystemTypeAndLeadTradeSearchResult)=>JSX.Element): Row[]{
    if (ersList) {
        return ersList.map((ers) => {
            return {
                //actions: {value: "Favorite", display:(_:Row)=>favoriteCell(ers)},
                xref: {value: ers.xref||"", display:(_:Row)=> displayXrefCell(ers)},
                sequence: {value: ers.sequence||""},
                ship: {value: ers.ship||""},
                drawing: {value: ers.drawing||""},
                joint: {value: ers.joint||"--"},
                workorder: {value: ers.workorder||"--"},
                rev: {value: ers.rev||"--"},
                nextjob: {value: ers.nextjob||"--"},
                sys: {value: ers.sys||"--"},
                lt: {value: ers.lt||"--"},
                part1: {value: ers.part1||"--"},
                part2: {value: ers.part2||"--"},
                swssStatus: {value: ers.status||"--"},
                cpjStatus: {value: ers.cpj_status||"--"},
            }
        })
    }

    return [{
        xref: {value: ""},
        sequence: {value:""},
        ship: {value: ""},
        drawing: {value: ""},
        joint: {value: ""},
        workorder: {value: ""},
        rev: {value: ""},
        nextjob: {value: ""},
        sys: {value: ""},
        lt: {value: ""},
        part1: {value: ""},
        part2: {value: ""},
        swssStatus: {value: ""},
        cpjStatus: {value: ""},
    }]

}

