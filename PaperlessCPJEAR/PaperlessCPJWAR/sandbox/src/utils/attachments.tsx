import { FileTypeExcelIcon } from "../svg/FileTypeExcelIcon";
import { FileTypeImageIcon } from "../svg/FileTypeImageIcon";
import { FileTypePDFIcon } from "../svg/FileTypePDFIcon";

export function isValidFileType (fileType: string){
    return fileType === 'application/pdf';
}


export function mapFileTypeToString (fileType: string){
    if(fileType === 'jpg') return 'JPG';
    if(fileType === 'pdf') return 'PDF';
    if(fileType === 'png') return 'PNG';
    if(fileType === 'xls') return 'XLS';
    return fileType
}

export function mapFileTypeToIcon (fileType: string){
    if(fileType === 'jpg') return <FileTypeImageIcon/>;
    if(fileType === 'pdf') return <FileTypePDFIcon/>;
    if(fileType === 'png') return <FileTypeImageIcon/>;
    if(fileType === 'xls') return <FileTypeExcelIcon/>;
}
