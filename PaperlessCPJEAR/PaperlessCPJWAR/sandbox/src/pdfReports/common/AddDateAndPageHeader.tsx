import {User} from "../../model";


export default function addDateAndPageHeader(documentProperties: any, today: Date, userInfo: User) {
    //const dateCreated = today.toDateString();
    //const timeCreated = today.toLocaleTimeString();
    //const utcDate = today.getUTCDate()

    const convertedDate = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(today)

    //after all the datat has been writen
    //add the page numbering at the top right
    const pageInfo = documentProperties.doc.internal.getCurrentPageInfo();
    const totalPages = pageInfo.pageNumber;
    const username = userInfo.givenname + " " + userInfo.surname;
    const badgeNumber = userInfo.badge;
    for (let i = 0; i < totalPages; i++) {
        documentProperties.doc.setPage(i + 1);
        const docWidth = documentProperties.doc.internal.pageSize.getWidth();
        documentProperties.doc.setFontSize(10);
        documentProperties.doc.setFont("Helvetica");
        documentProperties.doc.text(
            "Page " + (i + 1) + " of " + totalPages,
            docWidth - 30,
            documentProperties.lineHeight
        );
        //documentProperties.doc.text("NAME: " + username + " BADGE NUMBER: " + badgeNumber, docWidth / 2, documentProperties.lineHeight, "center");
        documentProperties.doc.text(convertedDate, documentProperties.leftMargin, documentProperties.lineHeight);
    }
}