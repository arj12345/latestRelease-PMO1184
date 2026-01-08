import React, {useContext, useEffect, useState} from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    alpha,
    Avatar,
    Icon,
    IconButton,
    Skeleton,
    Tooltip,
    Typography
} from "@mui/material";
import {RoutingAccordionProps} from "./RoutingAccordionProps";
import {
    ArrowCircleLeftOutlined,
    AttachFileOutlined,
    BuildCircleOutlined,
    CheckCircleOutlined,
    CommentOutlined,
    LayersOutlined,
    MoreVert
} from "@mui/icons-material";
import {AccordionRouting, AccordionRoutingSignature} from "../../../../../../model/general/AccordionRouting";
import {D604DateFormat} from "../../../../../../utils/DateFormatter";
import {SignatureCard} from "./card/SignatureCard";
import {GET_CURRENT_LAYER} from "../../../../../../constants/Urls";
import axios from "axios";
import {RootState} from "../../../../../../redux/store";
import {useSelector} from "react-redux";
import {
    selectPermissions,
    selectProcessData,
    selectStopLightStatus,
    selectUserProfileRequest
} from "../../../../../../redux/selectors";
import {EmptySignatureCard} from "./card/EmptySignatureCard";
import {UserFullNameAndBadge} from "../../../../../../components/user/UserFullNameAndBadge";
import {
    KICK_MESSAGE_IDENTIFIERS,
    POLY_CHECK,
    POLY_LAYER,
    PROCESS_TYPES,
    WELDINT_OR_FINAL
} from "../../../../../../constants/Strings";
import {GatherAllData} from "../../../../../../model/internal/Miscellaneous";
import {checkForTaperInspectionOpenState, getCurrentRouting, isLayeredRouting} from "../../../../../../utils/ers";
import {useParams} from "react-router-dom";
import AdjustIcon from '@mui/icons-material/Adjust';
import {isStructural} from "../../../../../../utils/processTypeChecks";
import {ThemeProviderContext} from "@d604/origin-ui";
import {isGoodSign} from "../../../../signatures/utils";


export function RoutingAccordion(props: RoutingAccordionProps) {

    let {xref = ''} = useParams();
    xref = xref?.toUpperCase();
    const {isMobile} = useContext(ThemeProviderContext)
    const {index, onEllipseClick, routing, onExpand, borderRadius, hideCompleted, ersDetails} = props;

    const {signatures, xrefSeq, xrefId, currentRouting, processType} = routing;
    const permissions = useSelector((state: RootState) => selectPermissions(state, processType))?.data;
    const isSuperUser = permissions?.isSuperUser === 'Y'
    const isAuthorizedForRework = permissions?.isAuthorizedForRework === 'Y'
    const isAuthorizedForEditorial = permissions?.isAuthorizedForEditorial === 'Y'
    const [signaturesExpanded, setSignaturesExpanded] = useState<number[]>([]);
    const [currentLayer, setCurrentLayer] = useState('');
    const [plyCheckLayer, setPlyCheckLayer] = useState(''); // if we are on ply layer, we dont want the ply check number to update
    const [isExpanded, setIsExpanded] = useState(false);

    // const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xref || ''));
    // const ersDetails = ersDetailsResponse?.data as ErsDetails;
    const overallDataResponse = useSelector((state: RootState) => selectProcessData(state, xref || '', ersDetails?.sequence || '', processType));
    const overallData = overallDataResponse?.data as GatherAllData;
    const currentRoutingName = getCurrentRouting(processType, overallData, ersDetails) || '';

    const stopLightResponse = useSelector((state: RootState) => selectStopLightStatus(state, xref || '', ersDetails.sequence));
    const stopLightStatus = stopLightResponse?.data;

    const layers: number[] = (() => {

        const temp: number[] = [];

        if (currentLayer) {
            signatures.forEach(x => {
                if (x.subRoute) {
                    temp.push(x.subRoute)
                }
            })
        }
        return [...new Set(temp)].sort().reverse()
    })();

    const layeredCurrentSignatures = signatures.filter(x => x.subRoute && !x.kicked);
    const layeredPreviousSignatures = signatures.filter(x => x.subRoute && x.kicked);

    function getLastSignedPlyCheckLayer() {
        return signatures.reduce((previous, current) => {
            // check the valid ply check signs for the highest subroute
            if (current.routingType === POLY_CHECK && (current.signType == 'P' || current.signType == 'S') && !current.kicked && current.subRoute && (current.subRoute > previous)) {
                return current.subRoute
            }

            return previous
        }, 1)
    }

    useEffect(() => {
        if (isLayeredRouting(routing.routingType)) {
            (async () => {
                try {
                    const response = await axios.get(GET_CURRENT_LAYER(xrefId, xrefSeq, processType, currentRoutingName));

                    if (processType === PROCESS_TYPES.POLY && currentRoutingName !== POLY_CHECK) {
                        const lastSignedLayer = getLastSignedPlyCheckLayer()
                        setPlyCheckLayer(lastSignedLayer.toString());
                    } else {
                        setPlyCheckLayer(response.data.data);
                    }


                    if (!isLayeredRouting(currentRoutingName) && response.data.data !== "1") {
                        const newLayerCount = parseInt(response.data.data) - 1
                        const layerString = newLayerCount.toString()
                        setCurrentLayer(layerString);
                        return
                    }

                    setCurrentLayer(response.data.data);


                } catch (error: any) {

                }
            })()
        }
    }, []);

    function handleChange(_: any, expanded: boolean) {
        onExpand(index, expanded);
        setIsExpanded(expanded);
    }

    function handleSignatureExpand(id: number, expanded: boolean) {
        if (expanded) {
            setSignaturesExpanded([...signaturesExpanded, id])

        } else {
            setSignaturesExpanded(signaturesExpanded.filter((sigId: number) => sigId !== id))
        }
    }

    const Toolbar = ((routing: AccordionRouting) => <div style={{display: 'flex', alignItems: 'center', gap: '.5rem'}}>
            {routing.signatures.some(signature => {
                return signature.attachments?.filter(attachment => attachment.status !== "DELETED").length;
            }) &&
            <Tooltip title={"Has Attachment(s)"}>
                <span>
                    <Icon sx={{color: 'text.disabled'}}>
                        <AttachFileOutlined/>
                    </Icon>
                </span>
            </Tooltip>}
            {routing.signatures.some(signature => signature.comments) && <Tooltip title={"Has Comment(s)"}>
                <span>
                    <Icon sx={{color: 'text.disabled'}}>
                        <CommentOutlined/>
                    </Icon>
                </span>
            </Tooltip>}
            {routing.signatures.some(signature => ((signature.signType === "S" || signature.signType === "P") && !signature.kicked) && signature.oqesCollection.find((oqe) => oqe.name === "WASHER_LAYER" && oqe.value === "YES")) &&
            <Tooltip title={"Has Washer Layer(s)"}>
                <span>
                    <Icon sx={{color: 'text.disabled'}}>
                        <AdjustIcon/>
                    </Icon>
                </span>
            </Tooltip>}
            {((isSuperUser || isAuthorizedForRework || isAuthorizedForEditorial) || isStructural(processType))  && <Tooltip title={"More"} onClickCapture={() => {
            }}>
                <span>
                    <IconButton
                        onClick={(e) => onEllipseClick(e, routing)}
                    >
                        <MoreVert/>
                    </IconButton>
                </span>
            </Tooltip>}
        </div>
    );

    const StatusIcon = ((routing: AccordionRouting, index: number) => {

        const openAvatar = <Avatar
            sx={{
                width: '1.5rem',
                height: '1.5rem',
                fontSize: '.75rem',
                fontWeight: 'bold'
            }}
        >
            {index + 1}
        </Avatar>;

        if (routing.signatures.length) {
            if (routing.currentRouting === "Y") {

                return <BuildCircleOutlined sx={{color: 'warning.main'}}/>
            }

            if (routing.status === "O") {
                switch (routing.signatures[0].adminSignType) {
                    case ("Editorial"):
                    case ("CutChit"):
                    case ("Rework"):
                        return <ArrowCircleLeftOutlined sx={{color: 'error.main'}}/>
                }
            }

            switch (routing.status) {
                case ("S"):
                case ("P"):
                case ("Z"):
                    return <CheckCircleOutlined sx={{color: 'success.main'}}/>;
                case "K":
                    return <ArrowCircleLeftOutlined sx={{color: 'error.main'}}/>;
                default:
                    return openAvatar
            }
        }
        return routing.currentRouting === "Y" ? <BuildCircleOutlined sx={{color: 'warning.main'}}/> : openAvatar
    });

    const kickMessage = (type: string) => {
        return `This Routing has been Kicked ${type}. The Signature that initiated the Kick will remain the "Current Signature"
                    until the record is signed again, at which point, we will move it to "Previous Signatures.`;
    }

    const StatusAlert = ((signature: AccordionRoutingSignature) => {

        let show = "";

        if (routing.currentRouting === "Y") {

            switch (signature?.adminSignType) {
                case KICK_MESSAGE_IDENTIFIERS.EDITORIAL:
                    show = kickMessage("for  " + KICK_MESSAGE_IDENTIFIERS.EDITORIAL)
                    break;
                case KICK_MESSAGE_IDENTIFIERS.CUT_CHIT:
                    show = kickMessage("for  " + KICK_MESSAGE_IDENTIFIERS.CUT_CHIT)
                    break;
                case KICK_MESSAGE_IDENTIFIERS.REWORK:
                    show = kickMessage("for  " + KICK_MESSAGE_IDENTIFIERS.REWORK)
                    break;
                default:
                    show = routing.status === "K" ? kickMessage("") : ""
            }
        }

        switch (routing.status) {
            case ("S" || "P" || "Z"):
                show = "";
                break;
            case "K":
                show = kickMessage("");
        }

        return show ? <Alert severity={"warning"} style={{marginBottom: '1.5rem'}}>
            {show}
        </Alert> : <></>
    });

    interface StatusSubHeaderProps {
        signature: AccordionRoutingSignature
        expanded: boolean
    }

    const StatusSubheader = ({signature, expanded}: StatusSubHeaderProps) => {

        const userInfoResponse = useSelector((state: RootState) => selectUserProfileRequest(state, signature.badge));

        if (expanded) return <React.Fragment/>;

        if (userInfoResponse?.isFetching) {
            return <Skeleton animation={'pulse'} style={{width: '12.5rem'}}/>
        }

        const subheader = <>
            <b>{D604DateFormat(signature.dateTime)}</b> by <b>
            <UserFullNameAndBadge badge={signature.badge}/>
        </b>
        </>;

        if (signature.adminSignType === "Editorial" || signature.adminSignType.startsWith("AERK:")) {
            return <>Kick for Editorial {subheader}</>;
        }

        if (signature.adminSignType.startsWith("ARRK:")) {
            return <>Kick for Rework {subheader}</>;
        }

        if (routing.currentRouting === "Y") {
            switch (signature.adminSignType) {
                case "CutChit":
                    return <>Kicked for Cut Chit {subheader}</>;
                case "Rework":
                    return <>Kicked for Rework {subheader}</>;
                default:
                    return routing.status === "K" ? <>Kicked {subheader}</> : <i>In Progress</i>
            }
        }


        switch (routing.status) {
            case ("S"):
            case ("P"):
            case ("Z"):
                return <>Signed {subheader}</>;
            case "K":
                return <>Kicked {subheader}</>;
        }

        return <React.Fragment/>;
    };

    function isDisabled(routing: AccordionRouting): boolean {

        if (routing.currentRouting === "Y") {
            return false;
        }
        // console.log(`${routing.routingType} : ${routing.status}`);

        if (routing.signatures?.length > 0) {
            return false
        }

        switch (routing.status) {
            case ("S"):
            case ("P"):
            case ("Z"):
            case ("K"):
                return false;
            default:
                return true;
        }
    }

    const determineLayerType = (signatures:AccordionRoutingSignature[], layer: number) => {
        const currentLayerValidSigns = signatures.filter((s) => s.subRoute === layer)

        //For these signs, the FINAL_LAYER question should match up consistently across the layer
        //ex sign one has FINAL_LAYER = NO and is a partial, sign two has FINAL_LAYER = NO and is SAT.
        //if the user tried signing one with NO and other with YES they would have gotten an error
        //therefore, in this section of code we can just grab the first in the list and check that OQE, since they
        //should all be the same

        const firstSign = currentLayerValidSigns.at(0);

        const finalLayerOqe = firstSign?.oqesCollection.find((oqe) => oqe.name === "FINAL_LAYER")

        if(finalLayerOqe && finalLayerOqe.value==="YES"){
            return "Final"
        }
        else{
            return "Intermediate"
        }
    }

    const layeredSignaturesElement = ((signatures: AccordionRoutingSignature[]) => (
        <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            {/*For every layer, print title of layer*/}
            {layers.map((layer) => (
                <div key={layer}>
                    {signatures.some((x) => x.subRoute === layer) &&
                    <Typography style={{display: 'flex', alignItems: 'center', gap: '.5rem'}} variant={'subtitle2'}
                                color={'text.disabled'}>
                        <LayersOutlined/>
                        {determineLayerType(signatures, layer) + ` Layer`}
                    </Typography>}
                    {/*Underneath generate the signatures that match that layer*/}
                    {signatures.map((signature, index: number) => signature?.subRoute === layer ?
                        <div key={`layer-signature-${signature.routingType}-${signature.id}`}
                             style={{marginTop: "1rem"}}>
                            <SignatureCard
                                onExpand={handleSignatureExpand}
                                isExpanded={!!signaturesExpanded.find(x => signature.id === x)}
                                signature={signature}
                                processType={processType}
                            />
                        </div> : <React.Fragment key={index}/>)}
                </div>
            ))}
        </div>
    ));

    const CurrentSignatures = (() => {
        // Are their any current layered signatures
        if (currentLayer) {
            if (layeredCurrentSignatures.length) {
                return layeredSignaturesElement(layeredCurrentSignatures)
            }
            // Else display first signature as current
            //7/11/24 J.Dugas noted the special TaperInspection Open Scenario.  If true then do not show this signature in routings tab.
        } else {
            if (signatures[0] && !checkForTaperInspectionOpenState(signatures[0])) {
                return <SignatureCard
                    onExpand={handleSignatureExpand}
                    signature={signatures[0]}
                    isExpanded={!!signaturesExpanded.find(x => signatures[0].id === x)}
                    processType={processType}
                />
            }
        }
        // Else show empty canvas
        return <EmptySignatureCard isCurrent/>
    })();

    const PreviousSignatures = (() => {
        // Does routing have layers
        if (currentLayer) {
            // Are their any previous layered signatures
            if (layeredPreviousSignatures.length) {
                return layeredSignaturesElement(layeredPreviousSignatures)
            }
            // Else display normal, unlayered, signatures
        } else {
            // Are there any normal, unlayered, signatures
            if (signatures.length && signatures.length - 1) {
                return signatures.map((signature, i) => i ?
                    <div key={`unlayered-signature-${signature.routingType}-${signature.id}-${i}`}
                         style={{marginTop: "1rem"}}>
                        <SignatureCard
                            onExpand={handleSignatureExpand}
                            isExpanded={!!signaturesExpanded.find(x => signature.id === x)}
                            signature={signature}
                            processType={processType}
                        />
                    </div>
                    // For every iteration, map expects a return, returning empty fragment
                    : <React.Fragment key={i}/>)
            }
        }
        // Else show empty canvas
        return <EmptySignatureCard/>
    })();

    const bc = ((borderRadius: string) => {
        switch (borderRadius) {
            case '1rem':
                return 'transparent';
            case '1rem 1rem 0 0':
                return 'transparent'
            default:
                return '';
        }
    })

    return <Accordion
        onChange={handleChange}
        sx={({palette}) => ({
            '::before': {
                backgroundColor: bc(borderRadius),
            },
            '&.Mui-disabled': {
                backgroundColor: palette.mode === 'dark' ? alpha(palette.grey[100], .04) : 'grey.100'
            }
        })}
        style={{
            borderRadius: borderRadius,
            marginTop: index === 0 && isExpanded ? '1rem' : ''
        }}
        key={routing.routingType + routing.creationDate}
        disabled={isDisabled(routing)}
    >
        <AccordionSummary>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                paddingLeft: '.5rem'
            }}>
                <div style={{display: "flex", alignItems: 'center'}}>
                    {StatusIcon(routing, index)}
                    <div style={{display: 'flex', flexDirection: 'column', marginLeft: '1rem'}}>
                        <Typography variant={isExpanded ? 'h5' : 'subtitle2'}>
                            {`${routing.routingType} ${routing.currentRouting === "Y" ? "(Current Routing)" : ""}`}
                            {routing.routingType === POLY_CHECK ? plyCheckLayer && " • Layer " + plyCheckLayer : ''} {/*PMO-1184 Drop 3 Removed Layer count from WELD I/F in the UI*/}
                        </Typography>
                        <Typography variant={"caption"} color={'text.secondary'}>
                            {routing.signatures.length ?
                                <StatusSubheader
                                    signature={routing.signatures[0]}
                                    expanded={isExpanded}
                                /> :
                                <i>{routing.currentRouting === "Y" ? "In Progress" : "Not Started"}</i>
                            }
                        </Typography>
                    </div>
                </div>
                {Toolbar(routing)}
            </div>
        </AccordionSummary>
        <AccordionDetails
            sx={{
                padding: isMobile ? '1rem' : '.5rem 1.5rem 1.5rem',
            }}
        >
            {StatusAlert(routing.signatures[0])}
            <Typography style={{marginBottom: '.5rem'}} variant={"subtitle1"}>
                {currentLayer ?
                    `Current Signatures (${layeredCurrentSignatures.length})`
                    :
                    `Current Signature`
                }
            </Typography>
            {CurrentSignatures}
            <Typography style={{margin: '1.5rem 0 .5rem 0'}} variant={"subtitle1"}>
                {currentLayer ?
                    `Previous Signatures (${layeredPreviousSignatures.length})`
                    :
                    `Previous Signatures (${(signatures.length - 1) > 0 ? signatures.length - 1 : 0})`
                }
            </Typography>
            {PreviousSignatures}
        </AccordionDetails>
    </Accordion>
}