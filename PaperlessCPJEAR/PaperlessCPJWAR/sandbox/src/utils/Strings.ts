export function isNumber(value: string): boolean {
    /*const reg = /^-?[0-9]\d*(\.\d+)?$/;
    if (!reg.test(value) && !(value.length === 0)) {
        if (!(value === '-')) {
            return false;
        }
    }
    return true*/
    return !isNaN(Number(value));
}