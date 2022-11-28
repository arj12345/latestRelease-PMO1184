//Takes in an array of functions that check a "disable OQE" condition and return a boolean (true = disabled),
//and executes them, returning true as soon as one is met or false if none of them apply
export function isOQEDisabled(checks){
    for(let i = 0; i < checks.length; ++i){
      if(checks[i]()) return true;
    }

  return false;
}