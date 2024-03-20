import {AttachmentMetaData} from "../../../model/internal/Miscellaneous";

export default function parseAttachments(attachmentsData: AttachmentMetaData[]) {
    const attachments = [];
    let j = 1;

    for (let i = 0; i < attachmentsData.length; i++) {
        const newLine = [];
        const commentLine = [];
        const attachmentTitle = attachmentsData[i].attachmentTitle;
        const sequence = attachmentsData[i].xrefSeq;
        const badge = attachmentsData[i].badge;
        const fileType = attachmentsData[i].attachmentType;
        const timeAdded =  attachmentsData[i].createdTime;
        const modifiedTime = (attachmentsData[i].modifiedTime ? attachmentsData[i].modifiedTime : "");
        const modifiedBadge = (attachmentsData[i].modifiedBadge ? attachmentsData[i].modifiedBadge : "");
        const attachmentComment = attachmentsData[i].attachmentComment;
        const modifiedComment = (attachmentsData[i].modifiedComment ? attachmentsData[i].modifiedComment : "");
        const status = attachmentsData[i].status;

        // const formattedTimeAdded = convertUTCDateToLocalDate(
        //     new Date(timeAdded)
        // );

        const formattedTimeAdded = "";
        let formattedModifiedTime;
        
        // if(modifiedTime){
        //     formattedModifiedTime = convertUTCDateToLocalDate(new Date(modifiedTime));
        // }
        // else{
        //     formattedModifiedTime = ""
        // }

        newLine.push(
            {
                        content: attachmentTitle,
                        colSpan: 0,
                        styles: { fontStyle: 'bold' }
            },
            { content: sequence, styles: { fontStyle: 'bold' } },
            { content: badge, styles: { fontStyle: 'bold' } },
            { content: fileType, styles: { fontStyle: 'bold' } },
            { content: formattedTimeAdded, styles: { fontStyle: 'bold' } },
            { content: status, styles: { fontStyle: 'bold' } },
            { content: formattedModifiedTime, styles: { fontStyle: 'bold' } },
            { content: modifiedBadge, styles: { fontStyle: 'bold' } },
        );
      
        if(modifiedComment){
            if(status === "DELETED"){
                commentLine.push({
                    content: "COMMENT: " + attachmentComment + "\nDELETED COMMENT: " + modifiedComment,
                    colSpan: 6,
                })
            }
            else if(status === "DEACTIVATED"){
                commentLine.push({
                    content: "COMMENT: " + attachmentComment + "\nDEACTIVATED COMMENT: " + modifiedComment,
                    colSpan: 6,
                })
            }
        }
        else{
            commentLine.push({
                content: "COMMENT: " + attachmentComment,
                colSpan: 6,
            })
        }


        attachments.push(newLine);
        attachments.push(commentLine);

    }

    return attachments
}