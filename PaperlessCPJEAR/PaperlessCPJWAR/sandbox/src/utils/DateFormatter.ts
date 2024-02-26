function isIsoFormat(dateString: string): boolean {
    const isoRegex = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
    return isoRegex.test(dateString)
}

export function D604DateFormat(dateString?: string | null): string {

    if (!dateString) {
        return "";
    }

    let tempDate = new Date(dateString);

    const date = (() => {

        if (isIsoFormat(dateString)) {

            const localDate = new Date(
                tempDate.getTime() + tempDate.getTimezoneOffset() * 60 * 1000
            );

            const offset = tempDate.getTimezoneOffset() / 60;
            const hours = tempDate.getHours();

            localDate.setHours(hours + offset);

            return localDate
        }

        return new Date(dateString)
    })();

    const options: Intl.DateTimeFormatOptions = {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZoneName: 'short',
    };

    const formattedDateTime: string = new Intl.DateTimeFormat('en-US', options).format(date);
    // TODO: Existing logic has bug where it does not show accurate time for different timezones.
    // Must fix Chason library in backend, OR update DB to ISO timestamps. - GDHV
    return formattedDateTime.replace(',', '')
}