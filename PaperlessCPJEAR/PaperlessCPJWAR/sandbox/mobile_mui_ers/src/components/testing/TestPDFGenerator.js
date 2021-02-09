
import React from 'react';
import jsPDF from 'jspdf';
import CustomButton from "../customShared/CustomButton";
import autoTable from "jspdf-autotable";

function generatePDF() {
    console.log("generatePDF Hit")
    const today = new Date
    const dateCreated = today.toDateString()
    const timeCreated = today.toLocaleTimeString()

    let doc = new jsPDF('landscape')
    doc.text("This is a test", 240, 15)
    doc.save("testPDF" + '_' + dateCreated + '.pdf')
    doc.output('dataurlnewwindow');
}

function TestPDFGenerator(/*data,loa,loaRev*/) {

    return (
        <>
            <CustomButton text="Test PDF Generator" onClick={() => generatePDF()} />
        </>
    )

    /*if(!data['isOutOfSync']){

        const generatePdf = () => {


            var doc = new jsPDF('landscape')

            doc.text( "this is a test", 240, 15)

            if(tcData[1]){

                doc.text(tcData[1], 240, 20)
            }

            doc.text(dateCreated + ' ' + timeCreated, 15, 20)

            doc.setFontSize(25)

            doc.line(20,23,275,23)

            doc.text('All joints are synced',110,50);

            doc.save(loaPlusRev + '_' + dateCreated + '.pdf')

        }

    return generatePdf


    }

    const COLUMN_HEADERS = [
        { header: 'Combined Joint ID', dataKey: 'combJointID' },
        { header: 'TC ID', dataKey: 'jointId' },
        { header: 'TC Rev', dataKey: 'jointRev' },
        { header: 'Tank DB', dataKey: 'tankDB'},
        { header: 'Tank TC', dataKey: 'tankTC'},
        { header: 'WAD 1 DB', dataKey: 'wad1DB' },
        { header: 'WAD 1 TC', dataKey: 'wad1TC' },
        { header: 'WAD 2 DB', dataKey: 'wad2DB' },
        { header: 'WAD 2 TC', dataKey: 'wad2TC' },
        { header: 'Frame 1 DB', dataKey: 'frame1DB' },
        { header: 'Frame 1 TC', dataKey: 'frame1TC' },
        { header: 'Frame 2 DB', dataKey: 'frame2DB' },
        { header: 'Frame 2 TC', dataKey: 'frame2TC' },
        { header: 'Level DB', dataKey: 'levelDB' },
        { header: 'Level TC', dataKey: 'levelTC' },
        { header: 'Location DB', dataKey: 'locDB' },
        { header: 'Location TC', dataKey: 'locTC' },
    ]


    const generatePdf = () => {

        const jntCollecterIdRev = tcData[0].jntAndRev || ''

        var doc = new jsPDF('landscape')

        doc.setFont('helvetica')
        doc.setFontSize(20)


        //page numbering
        const totalPagesExp = '{total_pages_count_string}';

        //show page numbers
        const footer = function(data) {
            let str = 'Page ' + data.pageCount;

            if (typeof doc.putTotalPages === 'function') {

                str = str + ' of ' + totalPagesExp

            }
            doc.setFontSize(8)
            doc.text(str, doc.internal.pageSize.width - 30, doc.internal.pageSize.height - 13);
        };

        doc.autoTable(COLUMN_HEADERS,tcData,{
            bodyStyles:{
                //font size within table
                fontSize: 11,

                //default cell padding is 10
                cellPadding:3,

            },
            headStyles:{
              fontSize: 10,


            },
           margin: {top: 16},

            beforePageContent: function(data) {
                let page = data.pageNumber

                // put loa information at the top of the first page
                if(page === 1) {

                    doc.setFontSize(14)
                    doc.text(loaPlusRev, 250, 10)
                    doc.text(jntCollecterIdRev,250,15)
                    doc.text(dateCreated + ' ' + timeCreated, 15, 15)

                }

            },
            afterPageContent: footer,

            // Hook: Highlight cell that are out of sync / this is done after the cell is rendered
            didParseCell: (data) => {

                // raw data of one row
                const row = data.row.raw

                // prevent selecting table header
                if(data.row.section === 'body') {

                    //check json for out of sync flag for each field
                    if (!row.tankSync) {

                        const cellDB = data.row.cells.tankDB
                        const cellTC = data.row.cells.tankTC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor =  [252,232,230]

                    }

                    if (!row.wad1Sync) {

                        const cellDB = data.row.cells.wad1DB
                        const cellTC = data.row.cells.wad1TC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }

                    if (!row.wad2Sync) {

                        const cellDB = data.row.cells.wad2DB
                        const cellTC = data.row.cells.wad2TC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }

                    if (!row.frame1Sync) {

                        const cellDB = data.row.cells.frame1DB
                        const cellTC = data.row.cells.frame1TC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }

                    if (!row.frame2Sync) {

                        const cellDB = data.row.cells.frame2DB
                        const cellTC = data.row.cells.frame2TC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }

                    if (!row.levelSync) {

                        const cellDB = data.row.cells.levelDB
                        const cellTC = data.row.cells.levelTC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }

                    if (!row.locSync) {

                        const cellDB = data.row.cells.locDB
                        const cellTC = data.row.cells.locTC

                        cellDB.styles.textColor = [231,76,60]
                        cellDB.styles.fillColor = [252,232,230]

                        cellTC.styles.textColor = [231,76,60]
                        cellTC.styles.fillColor = [252,232,230]

                    }
                }
            },
        })
        //page numbering
        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp);
        }

        doc.save( loaPlusRev + '_' + dateCreated + '.pdf')
    

        return generatePdf
*/
}

export default TestPDFGenerator
