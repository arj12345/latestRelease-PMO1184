import {Grid, Skeleton, SkeletonProps} from "@mui/material";
import React from "react";


const SkeletonStyled = (props: SkeletonProps) => (
    <Skeleton
        {...props}
        variant="rounded"
        animation={"wave"}
    />
)

export const ManageOverridesSkeleton = () => (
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
        <SkeletonStyled style={{height: '80vh', marginTop: '2.5rem'}}/>
    </>
)