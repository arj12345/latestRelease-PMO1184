//Takes in the startTime and returns the duration of run since startTime.
//  startTime should be defined at the very beginning of your testable run.  
//  e.g.    let startTime = Date.now();
const stopWatch = startTime => {
  let now = Date.now();
  let seconds = Math.floor((now - startTime) / 1000);
  let milliseconds = Math.floor((now - startTime) % 1000);
  return `${seconds}.${milliseconds} seconds`;
};

export default stopWatch;
