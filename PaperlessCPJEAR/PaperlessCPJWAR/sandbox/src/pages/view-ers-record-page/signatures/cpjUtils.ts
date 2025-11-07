export const convertToERSMainFrameFormat = (dateString: string, oqeType?: string) => {
  let mainFrameTypeDate = dateString;

  if(!mainFrameTypeDate) return '';

  if (oqeType === 'NDT_DISPOSITION_DATE') {
    // console.log(dateString);
    //Convert YYYY-MM-DD format to MM/DD/YYYY

    const dd = dateString.substring(8, 10);
    const mm = dateString.substring(5, 7);
    const yy = dateString.substring(2, 4);

    mainFrameTypeDate = mm + '/' + dd + '/' + yy;
  } else {
    // console.log(dateString);
    const dateToConvert = new Date(dateString);

    const dd = String(dateToConvert.getDate()).padStart(2, '0');
    const mm = String(dateToConvert.getMonth() + 1).padStart(2, '0'); //January is 0!
    const yy = dateToConvert.getFullYear().toString().substring(2, 4);

    mainFrameTypeDate = mm + '/' + dd + '/' + yy;
  }

  return mainFrameTypeDate;
};
