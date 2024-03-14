import {AlertDialog, AppBarSearchProps, HelpPopoverProps, OriginAppBar} from "@d604/origin-ui"
import {AppBarLogo} from "../../svg/AppBarLogo";
import {HelpPopoverLogo} from "../../svg/HelpPopoverLogo";
import packageJson from "../../../package.json";
import React, {useContext, useState} from "react";
import {styled} from "@mui/material";
import {useSelector} from "react-redux";
import {RootState} from "../../redux/store";
import {selectAlertDialogProps, selectErsDetails, selectMyInfo, selectPermissions} from "../../redux/selectors";
import {MapRoutes, ROUTES, SHIPYARD_SP_22_01_URL} from "../../constants/Urls";
import {AppbarProps} from "./AppbarProps";
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOffOutlinedIcon from '@mui/icons-material/WifiOffOutlined';
import useOnlineStatus from "../../custom-hooks/useOnlineStatus";
import {useNavigate, useParams} from "react-router-dom";
import AdvancedSearchDialog from "../dialogs/AdvancedSearchDialog";
import { AppContext } from "../../utils/LayoutWrapper";
import {ErsDetails} from "../../model";
import getProcessType from "../../utils/ers";

const OnlineIcon = styled(WifiIcon)(({theme}) => ({
    color:theme.palette.success.main
}));
  
const OfflineIcon = styled(WifiOffOutlinedIcon)(({theme}) => ({
    color:theme.palette.error.main
}));

export const Appbar = ((props: AppbarProps) => {

    let {xref: urlXref} = useParams();
    urlXref = urlXref?.toUpperCase();

    const nav = useNavigate();
    const dataContext = useContext(AppContext);
    const {rightDrawerPinned} = dataContext;
    const width = rightDrawerPinned?.width;
    const isRightDrawerPinned = rightDrawerPinned?.isPinned ?? false;
    const [xref, setXref] = useState(urlXref || "");
    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, urlXref || ""));
    const ersDetails: ErsDetails | null = ersDetailsState?.data;
    const processType = ersDetails ? getProcessType(ersDetails) : '';
    const permissions = useSelector((state: RootState) => selectPermissions(state, processType))?.data;
    const isSuperUser = permissions?.isSuperUser === 'Y'
    const {data: userData} = useSelector((state: RootState) => selectMyInfo(state));
    const alertDialogProps = useSelector((state: RootState) => selectAlertDialogProps(state));

    const isOnline = useOnlineStatus();

    const {handleOnStretch, isStretched} = props;

    const [options, setOptions] = useState<string[]>([]);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    function getOnlineStatusIcon() {
        if (isOnline) {
            return <OnlineIcon/>
        } else {
            return <OfflineIcon/>
        }
    }

    function getOnlineStatusTooltip() {
        return isOnline? "Online" : "Offline";
    }

    function handleEnterKeyPress(event: React.KeyboardEvent<HTMLDivElement> & { defaultMuiPrevented?: boolean }) {
        if (event.key === "Enter") {
            event.defaultMuiPrevented = true;
            nav(MapRoutes.VIEW_ERS_RECORD(xref));
        }
    }

    return (
        <>
            <AdvancedSearchDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            {alertDialogProps.open &&  <AlertDialog {...alertDialogProps}/>}
            <OriginAppBar
                 style={{
                    marginRight: isRightDrawerPinned? width : "0",
                    width: isRightDrawerPinned? `calc(100% - ${width})` : "100%"
                }}
                SvgIcon={<AppBarLogo/>}
                path={ROUTES.HOME}
                title={"Mobile ERS"}
                toolbarFeatures={{
                    helpPopoverProps: helpPopoverProps,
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
                    ...getSearchBarProps(setIsOpen, nav, options, setOptions, setXref),
                    autocompleteProps: {
                        onKeyDown: handleEnterKeyPress
                    }
                }}
            />
        </>
    );
});

export const helpPopoverProps: HelpPopoverProps = (() => {

    const formattedOriginVersion = packageJson.dependencies['@d604/origin-ui'].replace("^", '');

    function parseStringToDate(input: string){
        const date = new Date(input);

        if(isNaN(date.getTime())){
            return new Date();
        }
        return date;
    }

    const helpLinks = [
        {
            title: "Shipyard Standard Procedure 22.01",
            url: SHIPYARD_SP_22_01_URL
        }
    ];

    return {
        appName: "Mobile ERS",
        SvgIcon: <HelpPopoverLogo/>,
        appVersion: packageJson.version,
        originUiVersion: formattedOriginVersion,
        buildDate: parseStringToDate(packageJson.buildDate),
        showPsupInfo: true,
        helpfulLinks: helpLinks
    }
})();

export function getSearchBarProps(setIsOpen: (isOpen: boolean) => void,
                                  nav: any,
                                  options: string[],
                                  setOptions: (options: string[]) => void,
                                  setXref: (xref: string) => void): AppBarSearchProps<string> {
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

    return {
        options: options,
        onInputChange: handleSeachInputChange,
        listItemOnClick: handleSearchClick,
        listItemTextPrimaryMapper: (option: string) => option,
        minSuggestion: 1,
        inputBasePlaceholder: "Search by XREF...",
        onAdvanceSearch: handleAdvancedSearchClick
    }
}