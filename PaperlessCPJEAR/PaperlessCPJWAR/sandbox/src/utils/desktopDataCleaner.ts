export function cleanDesktopData(desktopData: any) {
    if (Array.isArray(desktopData)) {
        return parseArray(desktopData);
    }
    else if (desktopData !== null && typeof desktopData === "object") {
        return parseObject(desktopData);
    }
    return desktopData;
}

function parseArray(array: any[]) {
    const parsedArray: any[] = [];
    array.forEach((entry: any) => {
        if (typeof entry === "string") {
            parsedArray.push(entry.trim());
        }
        else if (Array.isArray(entry)) {
            parsedArray.push(parseArray(entry));
        }
        else if (entry !== null && typeof entry === "object") {
            parsedArray.push(parseObject(entry));
        }
        else {
            parsedArray.push(entry);
        }
    });
    return parsedArray;
}

function parseObject(object: Object) {
    const keys = Object.keys(object);
    const values = Object.values(object);

    values.forEach((value: any, index: number) => {
        if (typeof value === "string") {
            values[index] = value.trim();
        }
        else if (Array.isArray(value)) {
            values[index] = parseArray(value);
        }
        else if (value !== null && typeof value === "object") {
            values[index] = parseObject(value);
        }
    });

    const entries = values.map((value: any, index: number) => {
        const key = keys[index];
        return [key, value];
    });

    return Object.fromEntries(entries);
}