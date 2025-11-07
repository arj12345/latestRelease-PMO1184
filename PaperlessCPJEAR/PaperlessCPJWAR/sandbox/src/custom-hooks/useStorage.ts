import { useCallback, useState, useEffect } from "react"

type storageType = 'local' | 'session';

export default function useStorageWrapper(key: string, defaultValue: any = null, type:storageType = 'local') {
    return useStorage(key, defaultValue, type === "local" ? window.localStorage: window.sessionStorage);
}

function useStorage(key: string, defaultValue: any = null, storageObject: Storage) {
    const [value, setValue] = useState(() => {
        const jsonValue = storageObject.getItem(key);
        if (jsonValue != null) return JSON.parse(jsonValue);

        if (typeof defaultValue === "function") {
            return defaultValue();
        } else {
            return defaultValue;
        }
    })

    useEffect(() => {
        if (value === undefined) return storageObject.removeItem(key);
        storageObject.setItem(key, JSON.stringify(value));
    }, [key, value, storageObject])

    const remove = useCallback(() => {
        setValue(undefined);
    }, [])

    return [value, setValue, remove]
}