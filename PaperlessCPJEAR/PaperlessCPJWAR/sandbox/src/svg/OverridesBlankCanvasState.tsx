import {useTheme} from "@mui/material";

export const OverridesBlankCanvasState = (() => {
    const theme = useTheme()

    const isDark = theme.palette.mode === 'dark'

    return isDark ?

        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="258.001" height="117.001" viewBox="0 0 258.001 117.001">
            <defs>
                <filter id="Rectangle_446" x="65" y="50.001" width="193" height="67" filterUnits="userSpaceOnUse">
                    <feOffset dy="2"/>
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feFlood flood-opacity="0.078"/>
                    <feComposite operator="in" in2="blur"/>
                    <feComposite in="SourceGraphic"/>
                </filter>
            </defs>
            <g id="Group_6453" data-name="Group 6453" transform="translate(-632 -384.999)">
                <g id="Group_5597" data-name="Group 5597" transform="translate(632 385.459)">
                    <rect id="Rectangle_446-2" data-name="Rectangle 446" width="175" height="49" rx="16" transform="translate(0 -0.46)" fill="#454f5b"/>
                    <rect id="Rectangle_479" data-name="Rectangle 479" width="63" height="9" rx="4.5" transform="translate(47 13.54)" fill="#637381"/>
                    <rect id="Rectangle_480" data-name="Rectangle 480" width="103" height="9" rx="4.5" transform="translate(47 28.54)" fill="#637381"/>
                    <ellipse id="Ellipse_163" data-name="Ellipse 163" cx="11.5" cy="12" rx="11.5" ry="12" transform="translate(12 13.54)" fill="#637381"/>
                </g>
                <g id="Group_5598" data-name="Group 5598" transform="translate(705.865 442.108)">
                    <g transform="matrix(1, 0, 0, 1, -73.87, -57.11)" filter="url(#Rectangle_446)">
                        <rect id="Rectangle_446-3" data-name="Rectangle 446" width="175" height="49" rx="16" transform="translate(74 57)" fill="#637381"/>
                    </g>
                    <rect id="Rectangle_479-2" data-name="Rectangle 479" width="63" height="9" rx="4.5" transform="translate(47.135 13.892)" fill="#919eab"/>
                    <rect id="Rectangle_480-2" data-name="Rectangle 480" width="103" height="8" rx="4" transform="translate(47.135 28.892)" fill="#919eab"/>
                    <circle id="Ellipse_163-2" data-name="Ellipse 163" cx="11.5" cy="11.5" r="11.5" transform="translate(12.135 13.892)" fill="#919eab"/>
                </g>
            </g>
        </svg>

        :

    <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="258" height="118.001"
         viewBox="0 0 258 118.001">
        <defs>
            <filter id="Rectangle_446" x="65" y="51.001" width="193" height="67" filterUnits="userSpaceOnUse">
                <feOffset dy="2"/>
                <feGaussianBlur stdDeviation="3" result="blur"/>
                <feFlood floodOpacity="0.078"/>
                <feComposite operator="in" in2="blur"/>
                <feComposite in="SourceGraphic"/>
            </filter>
        </defs>
        <g id="Group_6453" data-name="Group 6453" transform="translate(-632 -384.999)">
            <g id="Group_5597" data-name="Group 5597" transform="translate(632 385.459)">
                <rect id="Rectangle_446-2" data-name="Rectangle 446" width="175" height="49" rx="16"
                      transform="translate(0 -0.46)" fill="#fefeff"/>
                <rect id="Rectangle_479" data-name="Rectangle 479" width="63" height="9" rx="4.5"
                      transform="translate(47 13.54)" fill="#dfe3e8"/>
                <rect id="Rectangle_480" data-name="Rectangle 480" width="103" height="9" rx="4.5"
                      transform="translate(47 28.54)" fill="#dfe3e8"/>
                <ellipse id="Ellipse_163" data-name="Ellipse 163" cx="11.5" cy="12" rx="11.5" ry="12"
                         transform="translate(12 13.54)" fill="#dfe3e8"/>
            </g>
            <g id="Group_5598" data-name="Group 5598" transform="translate(705.865 443.108)">
                <g transform="matrix(1, 0, 0, 1, -73.87, -58.11)" filter="url(#Rectangle_446)">
                    <rect id="Rectangle_446-3" data-name="Rectangle 446" width="175" height="49" rx="16"
                          transform="translate(74 58)" fill="#fefeff"/>
                </g>
                <rect id="Rectangle_479-2" data-name="Rectangle 479" width="63" height="9" rx="4.5"
                      transform="translate(47.135 13.892)" fill="#dfe3e8"/>
                <rect id="Rectangle_480-2" data-name="Rectangle 480" width="103" height="8" rx="4"
                      transform="translate(47.135 28.892)" fill="#dfe3e8"/>
                <circle id="Ellipse_163-2" data-name="Ellipse 163" cx="11.5" cy="11.5" r="11.5"
                        transform="translate(12.135 13.892)" fill="#dfe3e8"/>
            </g>
        </g>
    </svg>
})