import {useDispatch, useSelector} from "react-redux";
import {selectMyInfo, selectPreferences} from "../../../redux/selectors";
import {ErrorScreen, SplashScreen} from "@d604/origin-ui";
import {DispatchType, RootState} from "../../../redux/store";
import {requestMyInfo, getPreferences, initializeProperties} from "../../../redux/actions";
import {useEffect, useState} from "react";
import {SplashScreenLogo} from "../../../svg/SplashScreenLogo";
import {UserProviderProps} from "./UserProviderProps";

export default function UserProvider(props: UserProviderProps) {
    const dispatch: DispatchType = useDispatch();
    const myInfo = useSelector((state: RootState) => selectMyInfo(state));
    const preferences = useSelector((state: RootState) => selectPreferences(state));
    //const myRoles = useSelector((state: RootState) => selectMyRoles(state));

    const [initialRender, setInitialRender] = useState(true);
    const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timer | undefined>(undefined);

    //const isLoading = myInfo.isFetching || preferences.isFetching || myRoles.isFetching;
    const isLoading = myInfo.isFetching || preferences.isFetching;
    //const error = myInfo.error || preferences.error || myRoles.error
    const error = myInfo.error || preferences.error;

    useEffect(() => {
        if (debounceTimeout !== undefined)
            clearTimeout(debounceTimeout);
        const timeoutId = setTimeout(async () => {
            setInitialRender(false)
        }, 1000)
        setDebounceTimeout(timeoutId)
    }, []);

    useEffect(() => {
        dispatch(requestMyInfo({cancelTokenSource: null})).catch(Error);
        dispatch(getPreferences({cancelTokenSource: null})).catch(Error);
        dispatch(initializeProperties({cancelTokenSource:null})).catch(Error);
    }, [dispatch])

    return (
        <>
            {(initialRender || isLoading) ?
                <SplashScreen appTitle='Mobile ERS' SvgIcon={<SplashScreenLogo/>}/>
                : error ?
                    <ErrorScreen homePath={process.env.PUBLIC_URL} errorCode={error as string}/>
                    : props.children
            }
        </>
    );
}