import {ContentProps} from "./ContentProps";
import {useDispatch, useSelector} from "react-redux";
import React, {useContext, useEffect, useState} from "react";
import axios from "axios";
import {Options} from "../../../redux/common";
import {loadPmiViews} from "../../../redux/actions/super-thunks";
import {ErsInfoState, ModelView, PmiViewsState, SignatureWithOQESAndFiller, View, ViewKey} from "../../../model";
import {DispatchType, RootState} from "../../../redux/store";
import {
    selectAttachments,
    selectCPJSignatures,
    selectErsInfo,
    selectErsLeadInstallRequirements,
    selectErsPolyInstallRequirements,
    selectPmiViews,
    selectPmiViewsRequest, selectSummaryThicknessData, selectThicknessSummarysData
} from "../../../redux/selectors";
import {
    Alert,
    Box,
    Card,
    CardContent,
    CardHeader,
    Collapse,
    FormControlLabel,
    Grid,
    IconButton,
    ImageListItem,
    ImageListItemBar,
    LinearProgress,
    styled,
    Switch,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {PmiViewsBlankCanvasState} from "../../../svg/PmiViewsBlankCanvasState";
import {Lightbox, ThemeProviderContext} from "@d604/origin-ui";
import getProcessType, {allLEADTypes} from "../../../utils/ers";
import {DEFAULT_ERROR_ALERT_MESSAGE, PROCESS_TYPES} from "../../../constants/Strings";
import ThicknessSummaryTable from "../../../components/thicknessSumary/ThicknessSummaryTable";
import {getERSInfo, getThicknessSummary} from "../../../redux/actions";
import {AlertProps} from "@d604/origin-ui/";
import useStorage from "../../../custom-hooks/useStorage";
import {AppContext} from "../../../utils/LayoutWrapper";
import { poly } from "../../../utils/processTypeChecks";
import RelatedXrefsContent from "../card/list/RelatedXrefsContent";
import {AttachmentMetaData} from "../../../model/internal/Miscellaneous";
import {checkForMQSIdOQE} from "../signatures/utils";

const ErsInfoCard = styled(Card)(({theme}) => ({
    padding: "1.5rem",
    backgroundColor: theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[900],
    height: "100%"
}));

export function InformationContent(props: ContentProps) {
    const {ersDetails, selectedSequence, isCurrentSequence} = props;

    const {handleAddAlert} = useContext(AppContext);
    const {xref, sequence} = ersDetails;


    const dispatch: DispatchType = useDispatch();
    const cancelToken = axios.CancelToken.source();
    const [showWorkOrderViews, setShowWorkOrderViews] = useState<boolean>(false);
    const [showGeneralInfo, setShowGeneralInfo] = useState<boolean>(true);
    const [showPmiViews, setShowPmiViews] = useState<boolean>(true);
    const [showRelatedXrefs, setShowRelatedXrefs] = useState<boolean>(true);
    const [lightBoxImage, setLightBoxImage] = useState<string>("");
    const [isLightBoxOpen, setIsLightBoxOpen] = useState<boolean>(false);
    const [lightBoxTitle, setLightBoxTitle] = useState<string>("");
    const {isMobile} = useContext(ThemeProviderContext)
    const processType = getProcessType(ersDetails);
    const ersInfoRequest = useSelector<RootState, ErsInfoState | undefined>(
        (state: RootState) => selectErsInfo(state, xref, selectedSequence)
    );
    const ersInfo = ersInfoRequest?.data

    //console.log("selected sequencee ", selectedSequence, ersInfo)
    const pmiViewsRequest = useSelector<RootState, PmiViewsState | undefined>(
        (state: RootState) => selectPmiViewsRequest(state, xref, showWorkOrderViews)
    );
    const viewKeys: ViewKey[] = pmiViewsRequest?.data?.map((modelView: ModelView) => {
        return {
            viewName: modelView.viewName,
            owningModelId: modelView.owningModelId,
            owningModelRev: modelView.owningModelRev
        };
    }) || [];
    const views = useSelector<RootState, View[]>((state: RootState) => selectPmiViews(state, viewKeys));

    const polyBayReqsResponse = useSelector((state: RootState) => selectErsPolyInstallRequirements(state, xref, selectedSequence));
    const polyBayReqData = polyBayReqsResponse?.data

    const leadBayReqsResponse = useSelector((state: RootState) => selectErsLeadInstallRequirements(state, xref, selectedSequence));
    const leadBayReqData = leadBayReqsResponse?.data

    const thicknessSummaryResponse = useSelector((state: RootState) => selectSummaryThicknessData(state, xref, selectedSequence ?? sequence));

    const cpjSignatures: SignatureWithOQESAndFiller[] | null = useSelector((state: RootState) => selectCPJSignatures(state, xref))?.data || []
    const selectedSequenceSignatures = cpjSignatures.filter((sig) => sig?.signature?.xrefSeq === selectedSequence)

    useEffect(() => {
        const options: Options = {
            cancelTokenSource: cancelToken
        };

        (async () => {
            try {
                await dispatch(loadPmiViews(options, xref, showWorkOrderViews));
            } catch (error: any) {
                if (error?.response?.status !== 400) {
                    const alertProps: AlertProps = {
                        key: "PMI_ERROR",
                        severity: "error",
                        title: "PMI Views failed to load!",
                        message: DEFAULT_ERROR_ALERT_MESSAGE
                    };
                    handleAddAlert(alertProps);
                }
            }
        })();
    }, [dispatch, showWorkOrderViews]);

    useEffect(() => {
        const options: Options = {
            cancelTokenSource: cancelToken
        };

        if ((poly(processType) || allLEADTypes(processType)) && !thicknessSummaryResponse) {
            dispatch(getThicknessSummary(options, xref, selectedSequence ?? sequence))
                .catch(error => {
                    //TODO display Dialog

                });
        }
        dispatch(getERSInfo(options, xref, selectedSequence)).catch(error => {
            //TODO handle error

        });
    }, [dispatch, ersDetails, selectedSequence]);

    function handleToggleShowWorkOrderViews() {
        setShowWorkOrderViews(!showWorkOrderViews);
    }

    function handleToggleShowGeneralInfo() {
        setShowGeneralInfo(!showGeneralInfo);
    }

    function handleToggleShowPmiViews() {
        setShowPmiViews(!showPmiViews);
    }

    function handleToggleShowRelatedXREFs() {
        setShowRelatedXrefs(!showRelatedXrefs);
    }

    function handleOpenLightBox(lightBoxImage: string, lightBoxTitle: string) {
        setIsLightBoxOpen(true);
        setLightBoxImage(lightBoxImage);
        setLightBoxTitle(lightBoxTitle)
    }

    function areAllViewsLoaded() {
        let allViewsHaveLoaded: boolean = true;

        if (pmiViewsRequest && !pmiViewsRequest.isFetching) {
            viewKeys.forEach((viewKey: ViewKey) => {
                const {viewName, owningModelId, owningModelRev} = viewKey;
                const view = views.find((view: View) => {
                    return view.viewName === viewName &&
                        view.owningModelId === owningModelId &&
                        view.owningModelRev === owningModelRev;
                });

                if (!view) {
                    allViewsHaveLoaded = false;
                }
            });
        } else {
            allViewsHaveLoaded = false
        }

        return allViewsHaveLoaded;
    }

    function generateInformationCardRow(fieldName: string, fieldValue?: string) {
        return (
            <>
                <Grid item xs={5}>
                    <Typography variant={"body2"} color={"textSecondary"}>
                        {fieldName}
                    </Typography>
                </Grid>
                <Grid item xs={5}>
                    <Typography variant={"body2"}>
                        {fieldValue ? fieldValue : "--"}
                    </Typography>
                </Grid>
            </>
        );
    }

    return (
        <>
            <Lightbox
                imageByteArray={lightBoxImage}
                open={isLightBoxOpen}
                setOpen={setIsLightBoxOpen}
                appBarTitle={lightBoxTitle}
            />
            {/*General Info*/}
            <Card>
                <CardHeader
                    title={"General Info"}
                    action={
                        <IconButton
                            onClick={handleToggleShowGeneralInfo}
                            sx={{
                                rotate: showGeneralInfo ? '180deg' : '0'
                            }}
                        >
                            <ExpandMoreIcon/>
                        </IconButton>
                    }
                />
                <Collapse in={showGeneralInfo} timeout={"auto"}>
                    <CardContent>
                        <Grid container columnSpacing={3} rowSpacing={3}>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Lead Trade", ersInfo?.leadTrade)}
                                        {generateInformationCardRow("Order", ersInfo?.order)}
                                        {generateInformationCardRow("Parent Part", ersInfo?.parentPart)}
                                        {generateInformationCardRow("System Type", ersInfo?.systemType)}
                                        {generateInformationCardRow("Quantity", ersInfo?.quantity)}
                                        {generateInformationCardRow("Weld Spec", ersInfo?.weldSpec)}
                                        {generateInformationCardRow("NQC/NON", ersInfo?.nqcnon)}
                                        {generateInformationCardRow("Joint Design", ersInfo?.jointDesignation)}
                                        {generateInformationCardRow("Joint Type", ersInfo?.jointType)}
                                        {generateInformationCardRow("Joint Rev", ersInfo?.jointRev)}
                                        {generateInformationCardRow("Joint MIC Level", ersInfo?.jointMicLevel)}
                                        {generateInformationCardRow("Sheath", ersInfo?.sheath)}
                                        {generateInformationCardRow("Low Melt Heat Controls", ersInfo?.heatControl)}
                                        {generateInformationCardRow("IC1", ersInfo?.ic1)}
                                        {generateInformationCardRow("IC2", ersInfo?.ic2)}
                                        {generateInformationCardRow("Subsafe", ersInfo?.subSafe)}
                                        {generateInformationCardRow("DSS-SOC", ersInfo?.dsssoc)}
                                        {generateInformationCardRow("FR-1", ersInfo?.fr1)}
                                        {generateInformationCardRow("FR-2", ersInfo?.fr2)}
                                        {generateInformationCardRow("LOC", ersInfo?.loc)}
                                        {generateInformationCardRow("Level", ersInfo?.level)}
                                        {generateInformationCardRow("Key Event", ersInfo?.keyEvent)}
                                        {generateInformationCardRow("Test Form", ersInfo?.testForm)}
                                        {generateInformationCardRow("Test Section 1", ersInfo?.testSection1)}
                                        {generateInformationCardRow("Test Section 2", ersInfo?.testSection2)}
                                        {generateInformationCardRow("Test Section 3", ersInfo?.testSection3)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("ER 1/LIA 1/DET DWG", ersInfo?.er1)}
                                        {generateInformationCardRow("ER/LIA 2", ersInfo?.er2)}
                                        {generateInformationCardRow("ER/LIA 3", ersInfo?.er3)}
                                        {generateInformationCardRow("ER/LIA 4", ersInfo?.er4)}
                                        {generateInformationCardRow("Secondary ID", ersInfo?.secondaryId)}
                                        {generateInformationCardRow("Sec ID Ext", ersInfo?.secondaryIdExt)}
                                        {generateInformationCardRow("SWSS Status", ersInfo?.swssStatus)}
                                        {generateInformationCardRow("ERS Status", ersInfo?.openStatus)}
                                        {generateInformationCardRow("CPJ Status", ersInfo?.cpjStatus)}
                                        {generateInformationCardRow("Next Job", ersInfo?.nextJob)}
                                        {generateInformationCardRow("SAT Date", ersInfo?.satDate)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Part 1", ersInfo?.part1)}
                                        {generateInformationCardRow("MQS ID 1", checkForMQSIdOQE(selectedSequenceSignatures, 1))}
                                        {generateInformationCardRow("Thickness 1/Pipe Size", ersInfo?.thickness1)}
                                        {/*{generateInformationCardRow("Material Type 1", ersInfo?.matlType1)}*/}
                                        {generateInformationCardRow("UF Material Type 1", ersInfo?.ufMatlType1)}
                                        {generateInformationCardRow("Material Level 1", ersInfo?.matlLevel1)}
                                        {generateInformationCardRow("APPL 1", ersInfo?.appl1)}
                                        {generateInformationCardRow("Part 2", ersInfo?.part2)}
                                        {generateInformationCardRow("MQS ID 2", checkForMQSIdOQE(selectedSequenceSignatures, 2))}
                                        {generateInformationCardRow("Thickness 2/Wall Dmt", ersInfo?.thickness2)}
                                        {/*{generateInformationCardRow("Material Type 2", ersInfo?.matlType2)}*/}
                                        {generateInformationCardRow("UF Material Type 2", ersInfo?.ufMatlType2)}
                                        {generateInformationCardRow("Material Level 2", ersInfo?.matlLevel2)}
                                        {generateInformationCardRow("APPL 2", ersInfo?.appl2)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("VT", ersInfo?.vtNdt)}
                                        {generateInformationCardRow("VT Root", ersInfo?.vtroot)}
                                        {generateInformationCardRow("VT TPR", ersInfo?.vtTaper)}
                                        {generateInformationCardRow("VT Final", ersInfo?.vtfinal)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("MT", ersInfo?.mtNdt)}
                                        {generateInformationCardRow("MT Root", ersInfo?.mtroot)}
                                        {generateInformationCardRow("MT Final", ersInfo?.mtfinal)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("PT", ersInfo?.ptNdt)}
                                        {generateInformationCardRow("PT Root", ersInfo?.ptroot)}
                                        {generateInformationCardRow("PT Final", ersInfo?.ptfinal)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("UT", ersInfo?.utNdt)}
                                        {generateInformationCardRow("UT NOTE", ersInfo?.ut)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("RT", ersInfo?.rtNdt)}
                                        {generateInformationCardRow("RT NOTE", ersInfo?.rt)}
                                        {generateInformationCardRow("RT Deg", ersInfo?.rtdeg)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("5X", ersInfo?.mtSideNdt)}
                                        {generateInformationCardRow("5X Root", ersInfo?.fiveXroot)}
                                        {generateInformationCardRow("5X Final", ersInfo?.fiveXfinal)}
                                        {generateInformationCardRow("Intermediate", ersInfo?.intermediate)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("JSI Remarks 1", ersInfo?.jsiRemarks1)}
                                        {generateInformationCardRow("JSI Remarks 2", ersInfo?.jsiRemarks2)}
                                        {generateInformationCardRow("JSI Remarks 3", ersInfo?.jsiRemarks3)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Special Attribute 1", ersInfo?.attr1)}
                                        {generateInformationCardRow("Special Attribute 2", ersInfo?.attr2)}
                                        {generateInformationCardRow("Special Attribute 3", ersInfo?.attr3)}
                                        {generateInformationCardRow("Special Attribute 4", ersInfo?.attr4)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Additional Requirements", ersInfo?.additionalReq)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            {(processType === PROCESS_TYPES.POLY && polyBayReqData) &&
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Design Space T1", polyBayReqData?.polyInstallReq?.designSpace1)}
                                        {generateInformationCardRow("Minimum Neutron Shld Thk T1", polyBayReqData?.polyInstallReq?.minNeutronShieldThickness1)}
                                        {generateInformationCardRow("No. of Spacer Washer Layers T1", polyBayReqData?.polyInstallReq?.washerLayers1)}
                                        {generateInformationCardRow("Design Space T2", polyBayReqData?.polyInstallReq?.designSpace2)}
                                        {generateInformationCardRow("Minimum Neutron Shld Thk T2", polyBayReqData?.polyInstallReq?.minNeutronShieldThickness2)}
                                        {generateInformationCardRow("No. of Spacer Washer Layers T2", polyBayReqData?.polyInstallReq?.washerLayers2)}
                                        {generateInformationCardRow("Design Space T3", polyBayReqData?.polyInstallReq?.designSpace3)}
                                        {generateInformationCardRow("Minimum Neutron Shld Thk T3", polyBayReqData?.polyInstallReq?.minNeutronShieldThickness3)}
                                        {generateInformationCardRow("No. of Spacer Washer Layers T3", polyBayReqData?.polyInstallReq?.washerLayers3)}
                                        {generateInformationCardRow("Remarks", polyBayReqData?.polyInstallReq?.remarks)}
                                        {generateInformationCardRow("Installation Method", polyBayReqData?.polyInstallReq?.installMethod)}
                                        {generateInformationCardRow("PPC", polyBayReqData?.polyInstallReq?.ppcCode)}
                                        {generateInformationCardRow("Bay Status", polyBayReqData?.polyInstallReq?.bayStatus)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            }
                            {(allLEADTypes(processType) && leadBayReqData) &&
                            <Grid item xs={12} md={4}>
                                <ErsInfoCard elevation={0}>
                                    <Grid container rowSpacing={1} justifyContent={"space-between"}>
                                        {generateInformationCardRow("Panel No.", leadBayReqData?.leadInstallReq?.panelNum)}
                                        {generateInformationCardRow("Cast Lead Thickness", leadBayReqData?.leadInstallReq?.castLeadThickness)}
                                        {generateInformationCardRow("Tellurium Alloy Lead Thickness", leadBayReqData?.leadInstallReq?.teAlloyLeadThickness)}
                                        {generateInformationCardRow("Exclusion of Inspection Panel Side", leadBayReqData?.leadInstallReq?.exclusionInspPanelSide)}
                                        {generateInformationCardRow("Change Doc", leadBayReqData?.leadInstallReq?.changeDoc)}
                                        {generateInformationCardRow("Last Mod User", leadBayReqData?.leadInstallReq?.lastModUser)}
                                        {generateInformationCardRow("Last Mod Date", leadBayReqData?.leadInstallReq?.lastModDate)}
                                        {generateInformationCardRow("Comment", leadBayReqData?.leadInstallReq?.comment)}
                                        {generateInformationCardRow("Side 1 Detail No.", leadBayReqData?.leadInstallReq?.side1DetailNum)}
                                        {generateInformationCardRow("Side 1 Joint Surface Index", leadBayReqData?.leadInstallReq?.side1Jsi)}
                                        {generateInformationCardRow("Side 2 Detail No.", leadBayReqData?.leadInstallReq?.side2DetailNum)}
                                        {generateInformationCardRow("Side 2 Joint Surface Index", leadBayReqData?.leadInstallReq?.side2Jsi)}
                                        {generateInformationCardRow("Side 3 Detail No.", leadBayReqData?.leadInstallReq?.side3DetailNum)}
                                        {generateInformationCardRow("Side 3 Joint Surface Index", leadBayReqData?.leadInstallReq?.side3Jsi)}
                                        {generateInformationCardRow("Side 4 Detail No.", leadBayReqData?.leadInstallReq?.side4DetailNum)}
                                        {generateInformationCardRow("Side 4 Joint Surface Index", leadBayReqData?.leadInstallReq?.side4Jsi)}
                                        {generateInformationCardRow("Side 5 Detail No.", leadBayReqData?.leadInstallReq?.side5DetailNum)}
                                        {generateInformationCardRow("Side 5 Joint Surface Index", leadBayReqData?.leadInstallReq?.side5Jsi)}
                                        {generateInformationCardRow("Side 6 Detail No.", leadBayReqData?.leadInstallReq?.side6DetailNum)}
                                        {generateInformationCardRow("Side 6 Joint Surface Index", leadBayReqData?.leadInstallReq?.side6Jsi)}
                                        {generateInformationCardRow("Remarks", leadBayReqData?.leadInstallReq?.remarks)}
                                    </Grid>
                                </ErsInfoCard>
                            </Grid>
                            }

                        </Grid>
                    </CardContent>
                </Collapse>
            </Card>
            {/*PMI Views*/}
            <Card sx={{marginTop: "1.5rem"}}>
                <CardHeader
                    title={"PMI Views"}
                    action={
                        <span>
                            {!isMobile &&
                            <FormControlLabel
                                sx={{
                                    alignSelf: "flex-end",
                                    justifySelf: "flex-end"
                                }}
                                control={
                                    <Switch
                                        sx={{
                                            marginLeft: "1rem"
                                        }}
                                        checked={showWorkOrderViews}
                                        onChange={handleToggleShowWorkOrderViews}
                                    />
                                }
                                label={"Show WO Views"}
                                labelPlacement={"start"}
                            />
                            }
                            <IconButton
                                onClick={handleToggleShowPmiViews}
                                sx={{
                                    marginLeft: "2rem",
                                    rotate: showPmiViews ? '180deg' : '0'
                                }}
                            >
                                <ExpandMoreIcon/>
                            </IconButton>
                        </span>
                    }
                />
                <Collapse in={showPmiViews} timeout={"auto"}>
                    <CardContent>
                        <Alert severity={"warning"}>
                            Only data that was successfully captured is displayed. Additional views may exist.
                        </Alert>
                        {pmiViewsRequest && !pmiViewsRequest.isFetching && views.length === 0 &&
                        <Grid
                            container
                            marginTop={"15rem"}
                            marginBottom={"10rem"}
                            textAlign={"center"}
                            justifyContent={"center"}
                            alignItems={"center"}
                            direction={"column"}
                        >
                            <Grid item>
                                <PmiViewsBlankCanvasState/>
                            </Grid>
                            <Grid item>
                                <Typography variant={"h5"}>
                                    No PMI Views!
                                </Typography>
                            </Grid>
                            <Grid item>
                                <Typography variant={"subtitle2"} color={"textSecondary"}>
                                    There are no PMI Views associated with this record.
                                </Typography>
                            </Grid>
                        </Grid>
                        }
                        {pmiViewsRequest && !pmiViewsRequest.isFetching && views.length > 0 &&
                        <Grid container columnSpacing={2} rowSpacing={2}>
                            {views.map((view: View) => {
                                const {viewName, image} = view;
                                return (
                                    <Grid item sm={12} md={4} lg={3}>
                                        <ImageListItem>
                                            <img
                                                onClick={() => handleOpenLightBox(image, viewName)}
                                                style={{height: "10rem", borderRadius: "1rem", cursor: "pointer"}}
                                                src={image}
                                                alt={viewName}
                                            />
                                            <ImageListItemBar
                                                title={viewName}
                                                position={"below"}
                                            />
                                        </ImageListItem>
                                    </Grid>
                                );
                            })}
                        </Grid>
                        }
                        {pmiViewsRequest?.isFetching && !areAllViewsLoaded() &&
                        <Grid
                            container
                            marginTop={"15rem"}
                            marginBottom={"10rem"}
                            alignItems={"center"}
                            justifyContent={"center"}
                            direction={"column"}
                        >
                            <Box sx={{width: "10rem"}}>
                                <LinearProgress/>
                            </Box>
                        </Grid>
                        }
                    </CardContent>
                </Collapse>
            </Card>

            {(allLEADTypes(processType) || poly(processType)) &&
            <Card sx={{marginTop: "1.5rem"}}>
                <CardHeader
                    title={"Related XREFs"}
                    action={
                        <span>
                            <IconButton
                                onClick={handleToggleShowRelatedXREFs}
                                sx={{
                                    marginLeft: "2rem",
                                    rotate: showPmiViews ? '180deg' : '0'
                                }}
                            >
                                <ExpandMoreIcon/>
                            </IconButton>
                        </span>
                    }
                />
                <Collapse in={showRelatedXrefs} timeout={"auto"}>
                    <CardContent>
                        <RelatedXrefsContent/>
                    </CardContent>
                </Collapse>
            </Card>
            }


            {processType === PROCESS_TYPES.POLY && <ThicknessSummaryTable ersDetails={ersDetails}/>}
        </>
    );
}