import { Row } from "@d604/origin-ui";
import { HullOrJointResult } from "../model/ers/ErsSearch";

export default function(ersList:HullOrJointResult[], favoriteCell:(ers: HullOrJointResult)=>JSX.Element, displayXrefCell:(ers: HullOrJointResult)=>JSX.Element): Row[]{
    if (ersList) {
        return ersList.map((ers) => {
            return {
                actions: {value: "Favorite", display:(_:Row)=>favoriteCell(ers)},
                xref: {value: ers.xref||"", display:(_:Row)=> displayXrefCell(ers)},
                hull: {value: ers.hull||""},
                jointNum: {value: ers.jointNum||""},
                drawing: {value: ers.drawing||""},
                swssStatus: {value: ers.swssStatus||"--"},
                cpjStatus: {value: ers.cpjStatus||"--"},
            }
        })
    }

    return [{
        xref: {value: ""},
        hull: {value:""},
        jointNum: {value: ""},
        drawing: {value: ""},
        swssStatus: {value: ""},
        cpjStatus: {value: ""},
    }]

}