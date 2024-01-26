import {Grid, Skeleton, SkeletonProps} from "@mui/material";
import React from "react";


const SkeletonStyled = (props: SkeletonProps) => (
    <Skeleton
        {...props}
        variant="rounded"
        animation={"wave"}
    />
)

export const ViewErsRecordSkeleton = () => (
    <>
        <Grid container spacing={3}
              style={{justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem'}}>
            <Grid direction={'column'} item container spacing={1} xs={12} md={2}>
                <Grid item>
                    <SkeletonStyled style={{height: '1.875rem'}}/>
                </Grid>
                <Grid item>
                    <SkeletonStyled style={{height: '1.5rem'}}/>
                </Grid>
            </Grid>
            <Grid item xs={12} md={4}>
                <SkeletonStyled style={{height: '2.5rem'}}/>
            </Grid>
        </Grid>
        <SkeletonStyled style={{height: '5.875rem', marginTop: '2.5rem'}}/>
        <SkeletonStyled style={{height: '3rem', margin: '1.5rem 0'}}/>
        <Grid container spacing={3} height={"37.5rem"}>
            <Grid direction={'column'} xs={12} md={8} container item spacing={3}>
                <Grid item flex={1}>
                    <SkeletonStyled style={{height: '100%'}}/>
                </Grid>
                <Grid item flex={1}>
                    <SkeletonStyled style={{height: '100%'}}/>
                </Grid>
            </Grid>
            <Grid xs={12} md={4} item>
                <SkeletonStyled style={{height: '100%'}}/>
            </Grid>
        </Grid>
    </>
)