import { FileType } from "../model/internal/Miscellaneous";
import { FileTypeExcelIcon } from "../svg/FileTypeExcelIcon";
import { FileTypeImageIcon } from "../svg/FileTypeImageIcon";
import { FileTypePDFIcon } from "../svg/FileTypePDFIcon";

export function isValidFileType (fileType: string){
    if(fileType === 'image/png') return true;
    if(fileType === 'application/pdf') return true;
    if(fileType === 'application/vnd.ms-excel') return true;
    if(fileType === 'image/jpeg') return true;
    if(fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') return true;
    if(fileType === 'application/xls') return true;
    return false;
}


export function mapFileTypeToString (fileType: FileType){
    if(fileType === '.jpg') return 'JPG';
    if(fileType === '.pdf') return 'PDF';
    if(fileType === '.png') return 'PNG';
    if(fileType === '.xls') return 'XLS';
}

export function mapFileTypeToIcon (fileType: FileType){
    if(fileType === '.jpg') return <FileTypeImageIcon/>;
    if(fileType === '.pdf') return <FileTypePDFIcon/>;
    if(fileType === '.png') return <FileTypeImageIcon/>;
    if(fileType === '.xls') return <FileTypeExcelIcon/>;
}
