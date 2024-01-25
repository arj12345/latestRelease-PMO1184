export function containSameElements<T>  (l1: T[], l2: T[], comparator?: (object1: T, object2: T)=> boolean)  {    // comparator being a function that take two objects and returns true/false for equivalency
    if(!l1||!l2||!Array.isArray(l1)||!Array.isArray(l2)||l1.length!=l2.length)return false;
    let equal = true;
    l1.forEach(o1 => {
        if(comparator){
            if(!l2.reduce((acc, o2)=>acc||comparator(o1, o2), false)) equal = false;
        }else{
            if(!l2.includes(o1)) equal = false;
        }
    });
    return equal;
}