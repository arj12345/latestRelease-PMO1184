import {useTheme} from "@mui/material";

export function PmiViewsBlankCanvasState() {

    const theme = useTheme()

    const isDark = theme.palette.mode === 'dark'

    return isDark ?
        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="260" height="166.001"
             viewBox="0 0 260 166.001">
            <defs>
                <filter id="Rectangle_446" x="65" y="35.001" width="195" height="131" filterUnits="userSpaceOnUse">
                    <feOffset dy="2"/>
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feFlood floodOpacity="0.078"/>
                    <feComposite operator="in" in2="blur"/>
                    <feComposite in="SourceGraphic"/>
                </filter>
            </defs>
            <g id="Group_6429" data-name="Group 6429" transform="translate(-632 -353.999)">
                <g id="Group_5597" data-name="Group 5597" transform="translate(632 424.459)">
                    <rect id="Rectangle_446-2" data-name="Rectangle 446" width="177" height="113" rx="16"
                          transform="translate(0 -70.46)" fill="#454f5b"/>
                    <rect id="Rectangle_479" data-name="Rectangle 479" width="153" height="76" rx="8"
                          transform="translate(12 -58.46)" fill="#637381"/>
                    <rect id="Rectangle_689" data-name="Rectangle 689" width="45" height="9" rx="4.5"
                          transform="translate(12 21.54)" fill="#637381"/>
                    <rect id="Rectangle_688" data-name="Rectangle 688" width="45" height="9" rx="4.5"
                          transform="translate(120 8.54)" fill="#dfe3e8"/>
                    <rect id="Rectangle_691" data-name="Rectangle 691" width="45" height="9" rx="4.5"
                          transform="translate(120 21.54)" fill="#dfe3e8"/>
                </g>
                <g id="Group_5598" data-name="Group 5598" transform="translate(705.865 396.108)">
                    <g transform="matrix(1, 0, 0, 1, -73.86, -42.11)" filter="url(#Rectangle_446)">
                        <rect id="Rectangle_446-3" data-name="Rectangle 446" width="177" height="113" rx="16"
                              transform="translate(74 42)" fill="#637381"/>
                    </g>
                    <rect id="Rectangle_702" data-name="Rectangle 702" width="153" height="76" rx="8"
                          transform="translate(12.135 11.891)" fill="#919eab"/>
                    <rect id="Rectangle_703" data-name="Rectangle 703" width="45" height="9" rx="4.5"
                          transform="translate(12.135 91.891)" fill="#919eab"/>
                </g>
            </g>
        </svg>
        :
        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="260" height="166.001"
             viewBox="0 0 260 166.001">
            <defs>
                <filter id="Rectangle_446" x="65" y="35.001" width="195" height="131" filterUnits="userSpaceOnUse">
                    <feOffset dy="2"/>
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feFlood floodOpacity="0.078"/>
                    <feComposite operator="in" in2="blur"/>
                    <feComposite in="SourceGraphic"/>
                </filter>
            </defs>
            <g id="Group_6429" data-name="Group 6429" transform="translate(-632 -353.999)">
                <g id="Group_5597" data-name="Group 5597" transform="translate(632 424.459)">
                    <rect id="Rectangle_446-2" data-name="Rectangle 446" width="177" height="113" rx="16"
                          transform="translate(0 -70.46)" fill="#f4f6f8"/>
                    <rect id="Rectangle_479" data-name="Rectangle 479" width="153" height="76" rx="8"
                          transform="translate(12 -58.46)" fill="#dfe3e8"/>
                    <rect id="Rectangle_689" data-name="Rectangle 689" width="45" height="9" rx="4.5"
                          transform="translate(12 21.54)" fill="#dfe3e8"/>
                    <rect id="Rectangle_688" data-name="Rectangle 688" width="45" height="9" rx="4.5"
                          transform="translate(120 8.54)" fill="#dfe3e8"/>
                    <rect id="Rectangle_691" data-name="Rectangle 691" width="45" height="9" rx="4.5"
                          transform="translate(120 21.54)" fill="#dfe3e8"/>
                </g>
                <g id="Group_5598" data-name="Group 5598" transform="translate(705.865 396.108)">
                    <g transform="matrix(1, 0, 0, 1, -73.86, -42.11)" filter="url(#Rectangle_446)">
                        <rect id="Rectangle_446-3" data-name="Rectangle 446" width="177" height="113" rx="16"
                              transform="translate(74 42)" fill="#fefeff"/>
                    </g>
                    <rect id="Rectangle_702" data-name="Rectangle 702" width="153" height="76" rx="8"
                          transform="translate(12.135 11.891)" fill="#dfe3e8"/>
                    <rect id="Rectangle_703" data-name="Rectangle 703" width="45" height="9" rx="4.5"
                          transform="translate(12.135 91.891)" fill="#dfe3e8"/>
                </g>
            </g>
        </svg>
}