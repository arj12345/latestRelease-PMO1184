
import { D604DateFormat } from "../../../utils/DateFormatter";
import {DesktopComment} from "../../../model";
import {Comment} from "../../../model/internal/Miscellaneous";

export default function parseAllComments(ersComments: DesktopComment[] | null, cpjComments: Comment[]) {
    const comments: any[] = [];
    parseERSComments(comments, ersComments?? []);
    parseCPJComments(comments, cpjComments);
    function sortFunction(a: number[], b: number[]) {
        if (a[1] === b[1]) {
            return 0
        }
        else {
            return (a[1] < b[1] ? -1 : 1)
        }
    }
    comments.sort(sortFunction);
    checkForProcessOrDeficiency(comments);
    return comments
}

export function parseDesktopComments(ersComments: DesktopComment[] | null) {
    const comments: any[] = [];
    parseERSComments(comments, ersComments?? []);
    function sortFunction(a: number[], b: number[]) {
        if (a[1] === b[1]) {
            return 0
        }
        else {
            return (a[1] < b[1] ? -1 : 1)
        }
    }
    comments.sort(sortFunction);
    checkForProcessOrDeficiency(comments);
    return comments
}

function parseERSComments(comments: any[], ersComments: DesktopComment[]) {
    //parse comments into table array

    for (let i = 0; i < ersComments.length; i++) {
        const sequence = ersComments[i].sequence;
        const badge = ersComments[i].badge;
        const comment = ersComments[i].comment;
        const date = D604DateFormat(ersComments[i].date);
        const dept = ersComments[i].dept;
        const name = ersComments[i].name;

        const newLine = [
            comment,
            sequence.trim(),
            badge.trim(),
            date.trim(),
            dept.trim(),
            name.trim()
        ];
        comments.push(newLine);

    }
}
function parseCPJComments(comments: any[], cpjComments: Comment[]) {
    //parse CPJ comments
    for (let i = 0; i < cpjComments.length; i++) {
        const badge = cpjComments[i].badge;
        const comment = cpjComments[i].comments;
        const date = D604DateFormat(cpjComments[i].dateTime);
        const dept = cpjComments[i].department;
        const name = cpjComments[i].username;
        const sequence = cpjComments[i].xrefSeq;
        const deficiencyCode = cpjComments[i].deficiencyCode;
        const deficiencyDescription = cpjComments[i].deficiencyDescription;
        const processCode = cpjComments[i].processCode;
        const processDescription = cpjComments[i].processDescription;

        const newLine = [
            comment,
            sequence.trim(),
            badge.trim(),
            date.trim(),
            dept.trim(),
            name.trim(),
            deficiencyCode,
            deficiencyDescription,
            processCode,
            processDescription
        ];
        comments.push(newLine);

        /*if (deficiencyCode !== undefined && deficiencyCode !== "") {
            const extraLine = [
                "",
                "Deficiency Code: " + deficiencyCode,

            ]

        }*/
    }
}

function checkForProcessOrDeficiency(comments: any[]) {
    for (let i = 0; i < comments.length; i++) {
        let spliceModifier = 0;
        if (comments[i][8] !== null && comments[i][8] !== undefined && comments[i][8] !== "") {
            //processcode
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Process Code:", styles: { halign: 'right' } }, comments[i][8]]);
            spliceModifier++
        }
        if (comments[i][9] !== null && comments[i][9] !== undefined && comments[i][9] !== "") {
            //processdescription
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Process Description:", styles: { halign: 'right' } }, comments[i][9]]);
            spliceModifier++
        }
        if (comments[i][6] !== null && comments[i][6] !== undefined && comments[i][6] !== "") {
            //deficiencycode
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Deficiency Code:", styles: { halign: 'right' } }, comments[i][6]]);
            spliceModifier++
        }
        if (comments[i][7] !== null && comments[i][7] !== undefined && comments[i][7] !== "") {
            //deficiencydescription
            comments.splice(i + 1 + spliceModifier, 0, [{ content: "Deficiency Description:", styles: { halign: 'right' } }, comments[i][7]]);
            spliceModifier++
        }
    }
}