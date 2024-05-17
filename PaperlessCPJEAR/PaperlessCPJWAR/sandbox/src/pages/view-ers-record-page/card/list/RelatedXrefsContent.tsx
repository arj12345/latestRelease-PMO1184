import {useSelector} from "react-redux";
import {RootState} from "../../../../redux/store";
import {selectErsRelatedShielding} from "../../../../redux/selectors";
import {useParams} from "react-router-dom";
import {Grid, List, ListItemText, Typography} from "@mui/material";
import ListItem from '@mui/material/ListItem';
import React from "react";
import {RelatedXref} from "../../../../model";
import {PmiViewsBlankCanvasState} from "../../../../svg/PmiViewsBlankCanvasState";
import { RelatedXrefBlankCanvasState } from "../../../../svg/RelatedXrefBlankCanvasState";
// import {RelatedXrefsBlankCanvasState} from "../../../../svg/RelatedXrefsBlankCanvasState";

export default function RelatedXrefsContent () {

    let {xref = ""} = useParams()

    const relatedXrefsData = useSelector((state: RootState) => selectErsRelatedShielding(state, xref))?.data?.relatedXref || [];

    function generateSecondaryText (relatedXref: RelatedXref) {



        return (
               <Typography color={"textSecondary"} variant={"body2"}>
                Joint <strong>{relatedXref.joint || '--'}</strong> • Status <strong>{relatedXref.status || '--'}</strong> • Level <strong>{relatedXref.level || '--'}</strong> • Secondary ID <strong>{relatedXref.secId || '--'}</strong> • Secondary ID Extension <strong>{relatedXref.secIdExt || '--'}</strong>

               </Typography>

        )


    }


    return(
        <>
            {relatedXrefsData?.length > 0 ?
                <List>
                    {relatedXrefsData.map((relatedXref) => {
                        return (
                            <ListItem key={relatedXref.xref + relatedXref.seq} >
                                <ListItemText
                                    primary={`${relatedXref.xref} • ${relatedXref.seq}`}
                                    secondary={generateSecondaryText(relatedXref)}
                                />
                            </ListItem>
                        );
                    }

                    )}
                </List>


                :
                <div>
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
                            <RelatedXrefBlankCanvasState/>
                        </Grid>
                        <Grid item>
                            <Typography variant={"h5"}>
                                No Related XREFs
                            </Typography>
                        </Grid>
                        <Grid item>
                            <Typography variant={"subtitle2"} color={"textSecondary"}>
                                There are currently no Related XREFs for this record.
                            </Typography>
                        </Grid>
                    </Grid>

                </div>
            }
        </>
    );

}