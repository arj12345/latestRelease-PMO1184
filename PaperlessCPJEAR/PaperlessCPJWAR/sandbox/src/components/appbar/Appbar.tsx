import {HelpPopoverProps, OriginAppBar, PinnedDrawer} from "@d604/origin-ui"
import {AppBarLogo} from "../../svg/AppBarLogo";
import {HelpPopoverLogo} from "../../svg/HelpPopoverLogo";
import packageJson from "../../../package.json";
import React, {useContext} from "react";
import {useTheme} from "@mui/material";
import {useSelector} from "react-redux";
import {RootState} from "../../redux/store";
import {selectMyInfo} from "../../redux/selectors";
import {ROUTES} from "../../constants/Urls";
import {StorageKeys} from "../../constants/Strings";
import {AppContext} from "../../utils/LayoutWrapper";
import {AppbarProps} from "./AppbarProps";



export const Appbar = ((props: AppbarProps) => {

    const {data: userData} = useSelector((state: RootState) => selectMyInfo(state));

    const {handleOnStretch, isStretched} = props

    const {setLeftDrawerPinned, leftDrawerPinned} = useContext(AppContext)

    function handleNavDrawerOnPin(pin: boolean, drawerWidth: string) {
        const navPinned: PinnedDrawer = {isPinned: pin, width: drawerWidth}
        localStorage.setItem(StorageKeys.NAVIGATION_DRAWER_PINNED, JSON.stringify(navPinned));
        setLeftDrawerPinned(navPinned)
    }

    return (
        <OriginAppBar
            SvgIcon={<AppBarLogo/>}
            path={ROUTES.HOME}
            title={"Mobile ERS"}
            toolbarFeatures={{
                helpPopoverProps: helpPopoverProps,
                userInfoProps: {
                    isEnabled: true,
                    firstName: userData?.givenname ?? "",
                    lastName: userData?.surname ?? "",
                    badge: userData?.badge ?? "",
                    title: userData?.title ?? ""
                },
                settingsMenuProps: {
                    stretchModeProps: {
                        isStretched: isStretched,
                        onChange: handleOnStretch
                    }
                }
            }}
        />
    )
})

export const helpPopoverProps: HelpPopoverProps = (() => {

    const formattedOriginVersion = packageJson.dependencies['@d604/origin-ui'].replace("^", '');

    function parseStringToDate(input: string){
        const date = new Date(input);

        if(isNaN(date.getTime())){
            return new Date();
        }
        return date;
    }
    return {
        appName: "Mobile ERS",
        SvgIcon: <HelpPopoverLogo/>,
        appVersion: packageJson.version,
        originUiVersion: formattedOriginVersion,
        buildDate: parseStringToDate(packageJson.buildDate),
        showPsupInfo: true
    }
})()