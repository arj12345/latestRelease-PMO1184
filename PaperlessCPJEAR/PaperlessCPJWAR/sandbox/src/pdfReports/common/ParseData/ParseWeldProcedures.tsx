import {SequenceWeldProcedure} from "../../../model/ers/Ers";

export default function parseWeldProcedures(allSeqWeldProcs: SequenceWeldProcedure[], sequence: string) {
    //parse weldProcs into table array

    const weldProcs = [];
    for (let k = 0; k < allSeqWeldProcs.length; k++) {
        if (sequence.trim() === allSeqWeldProcs[k].xrefSequence.trim()) {
            const weldProcedure = allSeqWeldProcs[k].weldProcedures?.weldProcedure;
            if (weldProcedure) {
                for (let i = 0; i < weldProcedure.length; i++) {
                    const sel = weldProcedure[i].wp_selected;
                    const techSheet = weldProcedure[i].wp_tech_sht;
                    const rev = weldProcedure[i].wp_revision;
                    const elect = weldProcedure[i].wp_consum;
                    const proc = weldProcedure[i].wp_proc;
                    const pos1 = weldProcedure[i].wp_pos1;
                    const pos2 = weldProcedure[i].wp_pos2;
                    const pos3 = weldProcedure[i].wp_pos3;
                    const pos4 = weldProcedure[i].wp_pos4;
                    const pos5 = weldProcedure[i].wp_pos5;
                    const pos6 = weldProcedure[i].wp_pos6;

                    const newLine = [
                        sel.trim(),
                        techSheet.trim(),
                        rev.trim(),
                        elect.trim(),
                        proc.trim(),
                        pos1.trim(),
                        pos2.trim(),
                        pos3.trim(),
                        pos4.trim(),
                        pos5.trim(),
                        pos6.trim()
                    ];
                    weldProcs.push(newLine);
                }
            }
            break
        }
    }
    return weldProcs
}