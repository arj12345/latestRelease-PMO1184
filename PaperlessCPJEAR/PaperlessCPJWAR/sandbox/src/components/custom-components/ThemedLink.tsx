import React, {useMemo} from "react";
import {styled, useTheme} from "@mui/material";
import {Link} from "react-router-dom";

interface ThemedLinkProps {
    linkMessage: string
    href: string,
    onClick?: () => void
}

const StyledLink = styled(Link)(({theme}) => ({
    color: theme.palette.mode === "light"? theme.palette.primary.main : theme.palette.primary.light,
    textDecoration: "none",
    "&:focus, &:hover, &:active": {
        textDecoration: "underline"
    }
}));

export default function ThemedLink(props: ThemedLinkProps) {
    const {linkMessage, href, onClick} = props;
    const theme = useTheme();

    const linkComponent: JSX.Element = useMemo(() => {
        return (
            <StyledLink
                to={href}
                onClick={onClick}
            >
                {linkMessage}
            </StyledLink>
        )
    }, [linkMessage, href, theme.palette.mode, theme.palette.primary.lighter, theme.palette.primary.main, onClick]);

    return (
        linkComponent
    );
}