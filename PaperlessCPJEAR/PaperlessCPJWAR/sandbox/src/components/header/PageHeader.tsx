import {OriginBreadcrumbs} from "@d604/origin-ui";
import {styled} from "@mui/system";
import React from "react";
import {PageHeaderProps} from "./PageHeaderProps";
import {BreadcrumbsAdapter} from "./helper/BreadcrumbsAdapter";
import {Typography} from "@mui/material";


const ParentContainer = styled("div")(({theme}) => ({
    display: 'flex',
    justifyContent: 'space-between'
}));

const HeaderContainer = styled("div")(({theme}) => ({
    margin: '2.5rem 0',
}));

export function PageHeader(props: PageHeaderProps) {

    const {title, Toolbar} = props

    return (
            <ParentContainer>
                <HeaderContainer>
                    <Typography variant={'h4'}>{title}</Typography>
                    <OriginBreadcrumbs crumbs={BreadcrumbsAdapter()}/>
                </HeaderContainer>
                <HeaderContainer>
                    {Toolbar}
                </HeaderContainer>
            </ParentContainer>
    )
}