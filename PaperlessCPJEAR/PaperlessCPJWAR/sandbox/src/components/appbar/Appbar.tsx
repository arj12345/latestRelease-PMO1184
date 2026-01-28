// Updated Appbar.tsx with conditional help links based on processType

import {AlertDialog, AppBarSearchProps, HelpPopoverProps, OriginAppBar, ThemeProviderContext} from "@d604/origin-ui";
import {AppBarLogo} from "../../svg/AppBarLogo";
import {HelpPopoverLogo} from "../../svg/HelpPopoverLogo";
import packageJson from "../../../package.json";
import React, {useContext, useState} from "react";
import {styled} from "@mui/material";
import {useSelector} from "react-redux";
import {RootState} from "../../redux/store";
import {
    selectAlertDialogProps,
    selectErsDetails,
    selectMyInfo,
    selectPermissions
} from "../../redux/selectors";
import {
    MapRoutes,
    ROUTES,
    SHIPYARD_SP_22_01_URL,
    WELD_ENGINEERING_WEBSITE,
    WELD_PROCEDURES_AND_TECHNIQUE_SHEETS,
    AD_GROUPS_AND_ROLES_ACCESS,
    FABRICATION_OF_WELDED_PIPING,
    ISSUE_AND_CONTROL_OF_CONSUMABLE_INSERT_RINGS
} from "../../constants/Urls";
import {AppbarProps} from "./AppbarProps";
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOffOutlinedIcon from '@mui/icons-material/WifiOffOutlined';
import useOnlineStatus from "../../custom-hooks/useOnlineStatus";
import {useNavigate, useParams} from "react-router-dom";
import {ErsDetails} from "../../model";
import getProcessType from "../../utils/ers";
import AdvancedSearchDialog from "../dialogs/AdvancedSearchDialog";
import {PROCESS_TYPES} from "../../constants/Strings";

const OnlineIcon = styled(WifiIcon)(({theme}) => ({ color: theme.palette.success.main }));
const OfflineIcon = styled(WifiOffOutlinedIcon)(({theme}) => ({ color: theme.palette.error.main }));

export const Appbar = ((props: AppbarProps) => {
    let {xref: urlXref} = useParams();
    urlXref = urlXref?.toUpperCase();

    const nav = useNavigate();
    const {rightDrawerPinned} = useContext(ThemeProviderContext);
    const [xref, setXref] = useState(urlXref || "");

    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, urlXref || ""));
    const ersDetails: ErsDetails | null = ersDetailsState?.data;
    const processType = ersDetails ? getProcessType(ersDetails) : null;

    const permissions = useSelector((state: RootState) => selectPermissions(state, processType || ""))?.data;
    const isSuperUser = permissions?.isSuperUser === 'Y'

    const {data: userData} = useSelector((state: RootState) => selectMyInfo(state));
    const alertDialogProps = useSelector((state: RootState) => selectAlertDialogProps(state));

    const isOnline = useOnlineStatus();
    const {handleOnStretch, isStretched} = props;

    const [options, setOptions] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    function getOnlineStatusIcon() {
        return isOnline ? <OnlineIcon/> : <OfflineIcon/>;
    }

    function getOnlineStatusTooltip() {
        return isOnline ? "Online" : "Offline";
    }

    return (
        <>
            <AdvancedSearchDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            {alertDialogProps.open && <AlertDialog {...alertDialogProps}/>}            
            <OriginAppBar
                SvgIcon={<AppBarLogo/>}
                path={ROUTES.HOME}
                title={"Mobile ERS"}
                toolbarFeatures={{
                    helpPopoverProps: helpPopoverProps(processType),
                    userInfoProps: {
                        isEnabled: true,
                        isAdmin: isSuperUser,
                        firstName: userData?.givenname || "",
                        lastName: userData?.surname || "",
                        badge: userData?.badge || "",
                        title: userData?.title || " "
                    },
                    settingsMenuProps: {
                        stretchModeProps: {
                            isStretched: isStretched,
                            onChange: handleOnStretch
                        }
                    },
                    operations: [
                        {
                            title: getOnlineStatusTooltip(),
                            SvgIcon: getOnlineStatusIcon(),
                            isDisabled: true,
                            onClick: () => null
                        }
                    ]
                }}
                searchProps={{
                    isEnabled: true,
                    ...getSearchBarProps(xref, setIsOpen, nav, options, setOptions, setXref),
                }}
            />
        </>
    );
});

// Updated helpPopoverProps to depend on processType
export const helpPopoverProps = (processType: string | null): HelpPopoverProps => {
    const formattedOriginVersion = packageJson.dependencies['@d604/origin-ui'].replace("^", '');

    function parseStringToDate(input: string) {
        const date = new Date(input);
        return isNaN(date.getTime()) ? new Date() : date;
    }

    const isTrueProcess = processType !== null && processType !== undefined && processType !== "";

    let helpLinks = [
        { title: "Shipyard Standard Procedure 22.01", url: SHIPYARD_SP_22_01_URL },
        { title: "Weld Engineering Website", url: WELD_ENGINEERING_WEBSITE },
        { title: "Weld Procedures and Technique Sheets", url: WELD_PROCEDURES_AND_TECHNIQUE_SHEETS },
        { title: "Active Directory Groups and Roles Access", url: AD_GROUPS_AND_ROLES_ACCESS },
        { title: "Fabrication of Welded Piping", url: FABRICATION_OF_WELDED_PIPING },
        { title: "Issue and Control of Consumable Insert Rings", url: ISSUE_AND_CONTROL_OF_CONSUMABLE_INSERT_RINGS }
    ];

    if (processType === null) {
        // show all links
    } else if (isTrueProcess) {
        // hide shipyard
        helpLinks = helpLinks.filter(link => link.url !== SHIPYARD_SP_22_01_URL);
    } else {
        // hide fabrication + consumable
        helpLinks = helpLinks.filter(link => (
            link.url !== FABRICATION_OF_WELDED_PIPING &&
            link.url !== ISSUE_AND_CONTROL_OF_CONSUMABLE_INSERT_RINGS
        ));
    }

    return {
        appName: "Mobile ERS",
        SvgIcon: <HelpPopoverLogo/>,
        appVersion: packageJson.version,
        originUiVersion: formattedOriginVersion,
        buildDate: parseStringToDate(packageJson.buildDate),
        showPsupInfo: true,
        helpfulLinks: helpLinks
    };
};

export function getSearchBarProps(
    xref: string,
    setIsOpen: (isOpen: boolean) => void,
    nav: any,
    options: string[],
    setOptions: (options: string[]) => void,
    setXref: (xref: string) => void
): AppBarSearchProps<string> {
    function handleSeachInputChange(value: string) {
        setOptions([value.toUpperCase()]);
        setXref(value.toUpperCase());
    }

    function handleSearchClick(option: string) {
        nav(MapRoutes.VIEW_ERS_RECORD(option));
    }

    function handleAdvancedSearchClick() {
        setIsOpen(true);
    }

    function handleEnterKeyPress(event: React.KeyboardEvent<HTMLDivElement> & { defaultMuiPrevented?: boolean }) {
        if (event.key === "Enter") {
            setOptions([]);
            nav(MapRoutes.VIEW_ERS_RECORD(xref));
        }
    }

    return {
        options,
        onInputChange: handleSeachInputChange,
        listItemOnClick: handleSearchClick,
        listItemTextPrimaryMapper: (option: string) => option,
        minSuggestion: 1,
        inputBasePlaceholder: "Search by XREF...",
        onAdvanceSearch: handleAdvancedSearchClick,
        autocompleteProps: { onKeyDown: handleEnterKeyPress }
    };
}