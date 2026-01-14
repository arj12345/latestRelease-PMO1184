import {useDispatch, useSelector} from "react-redux";
import {selectMyInfo, selectPreferences, selectAllErrorCodes} from "../../../redux/selectors";
import {ErrorScreen, SplashScreen} from "@d604/origin-ui";
import {DispatchType, RootState} from "../../../redux/store";
import {getPreferences, initializeProperties, requestMyInfo, getAllErrorCodes} from "../../../redux/actions";
import {useContext, useEffect, useState} from "react";
import {SplashScreenLogo} from "../../../svg/SplashScreenLogo";
import {UserProviderProps} from "./UserProviderProps";
import {AppContext} from "../../../utils/LayoutWrapper";

export default function UserProvider(props: UserProviderProps) {
    const dispatch: DispatchType = useDispatch();
    const {handleAddAlert} = useContext(AppContext)
    const myInfo = useSelector((state: RootState) => selectMyInfo(state));
    const preferences = useSelector((state: RootState) => selectPreferences(state));
    //const myRoles = useSelector((state: RootState) => selectMyRoles(state));
    const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));

    const [initialRender, setInitialRender] = useState(true);
    const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timer | undefined>(undefined);

    //const isLoading = myInfo.isFetching || preferences.isFetching || myRoles.isFetching;
    const isLoading = myInfo.isFetching || preferences.isFetching;
    //const error = myInfo.error || preferences.error || myRoles.error
    const error = myInfo.error;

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
        dispatch(getAllErrorCodes({cancelTokenSource: null}))
        .then(() => console.log("Error codes fetched!"))
        .catch(Error);
        dispatch(getPreferences({cancelTokenSource: null})).catch((err) => {

            const title = 'Preferences Failed to Load!'

            handleAddAlert({
                key: title,
                title: title,
                message: 'Some operations may not function as expected.',
                severity: 'error'
            })
        });
        dispatch(initializeProperties({cancelTokenSource:null})).catch(Error);
    }, [dispatch])

    useEffect(() => {
        if (allErrorCodes){
            console.log('All Error Codes:', allErrorCodes);
        }

    }, [allErrorCodes]);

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