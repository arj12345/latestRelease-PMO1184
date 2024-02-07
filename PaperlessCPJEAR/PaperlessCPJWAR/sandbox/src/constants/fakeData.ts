import { AttachmentMetaData } from "../model/internal/Miscellaneous";


//Fake Data , plus fake interface 
export const attachments: AttachmentMetaData[] =[
    {
        name:'Attachment to Sign',
        description: 'Important document, spread kindness',
        fileType:'.pdf',
        xref:  '3G33U',
        id: '1',
        contentId:'20',
        kicked:false,
        signed:false,
        uploadedUser:'Dmytro Haydamakha (550575)',
        uploadedDate: new Date()
    },
    {
        name:'Attachment to Kick',
        description: 'Important document, kick me.',
        fileType:'.jpg',
        xref:  '3G33U',
        id: '2',
        contentId:'25',
        kicked:false,
        signed:true,
        uploadedUser:'Sean Gilbert (157722)',
        uploadedDate: new Date()
    },
    {
        name:'Attachment to Delete',
        description: 'Important document, delete me.',
        fileType:'.xls',
        xref:  '3G33U',
        id: '3',
        contentId:'24',
        kicked:true,
        signed:true,
        uploadedUser:'Gabe Hernandez (550925)',
        uploadedDate: new Date()
    },
    {
        name:'Attachment Test',
        description: 'Important document',
        fileType:'.png',
        xref:  '3G33U',
        id: '3',
        contentId:'23',
        kicked:false,
        signed:true,
        uploadedUser:'Nguyen  La (136911)',
        uploadedDate: new Date()
    }
]