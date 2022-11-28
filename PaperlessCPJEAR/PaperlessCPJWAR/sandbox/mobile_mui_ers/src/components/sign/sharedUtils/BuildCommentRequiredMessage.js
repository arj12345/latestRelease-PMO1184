//Takes in an array of OQEs and an array of OQE Strings for OQEs that require the comment field to be
//filled for their current value (which should be a subset of the passed in OQEs). Returns a message
//stating that yto display as the title and default value of the comment field
export function buildCommentRequiredMessage(oqes, oqeRequiringCommentStrings){
    let message = "";

    let oqesRequiringComment = [];

    oqeRequiringCommentStrings.forEach(oqeString => {
        const matchingOQE = oqes.find(oqe => (oqe.oqe === oqeString));
        if(matchingOQE) oqesRequiringComment.push(matchingOQE);
    });

    const numOQEs = oqesRequiringComment.length;
    
    if(numOQEs > 0){
        const messagePrefix = "Selected value" + (numOQEs > 1 ? "s" : "") + " for ";
        const messageSuffix = " require" + (numOQEs == 1 ? "s" : "") + " a comment.";

        let messageBody = "";

        debugger;

        for(let i = 0; i < numOQEs; ++i){
            if(i > 0){
                if(numOQEs > 2) messageBody += ", ";

                if(i == numOQEs - 1){
                    messageBody += " and ";
                }
            }

            messageBody += oqesRequiringComment[i].oqeDisplayname;
        }

        message = messagePrefix + messageBody + messageSuffix;
    }

    return message;
}