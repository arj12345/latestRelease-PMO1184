import {Row} from "@d604/origin-ui";
import React, {CSSProperties} from "react";
import {Edit, GppGood, Person} from "@mui/icons-material";
import {Badge, Chip, Icon, IconButton, styled, Tooltip, Typography} from "@mui/material";


const StyledBadge = styled(Badge)(({theme}) => ({
    '& .MuiBadge-badge': {
        backgroundColor: '#44b700',
        color: '#44b700',
        marginLeft: '.25rem',
        left: "5px",
        boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
        '&::after': {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            animation: 'ripple 1.2s infinite ease-in-out',
            border: '1px solid currentColor',
            content: '""',
        },
    },
    '@keyframes ripple': {
        '0%': {
            transform: 'scale(.8)',
            opacity: 1,
        },
        '100%': {
            transform: 'scale(2.4)',
            opacity: 0,
        },
    },
})) as typeof Badge;

function displayEditButton(isResponsive?: boolean, overriding?: boolean) {
    return <Tooltip title={"Edit"}>
        <span>
            <IconButton
                //{/*This is here to show as a proof of concept if you need to modify your actions depending on the breakpoint*/}
                // sx={{
                //     display: isResponsive ? {
                //         xs: 'none',
                //         sm: 'inline-flex',
                //         md: 'inline-flex',
                //         lg: 'inline-flex',
                //         xl: 'inline-flex'
                //     } : 'inline-flex'
                // }}
                disabled={overriding} onClick={() => console.log("Edit button clicked")}
            >
                <Edit/>
            </IconButton>
        </span>
    </Tooltip>
}

function displayChip(datum: string, isDrawer: boolean) {

    const color = datum === "Away" ? 'warning' : datum === 'Busy' ? 'error' : datum === "Online" ? 'success' : "default"

    return <Chip
        variant={"ghost"}
        color={color}
        label={datum}
        size={isDrawer ? 'small' : 'medium'}
    />
}

//Don't pay attention to the isResponsive and clickable props, it's only for the demo app to reuse this code
export function TableDataAdapter(tableData: any, isResponsive?: boolean, clickable?: boolean): Row[] {
    if (tableData) {
        return tableData['employees'].map((datum: { [x: string]: string; }) => {
            return {
                actions: {
                    value: "Editing",
                    display: ((_r: Row, _s?: CSSProperties, _d?: boolean, overriding?: boolean) =>
                        displayEditButton(isResponsive, overriding))
                },
                status: {
                    value: datum["status"],
                    display: ((_: Row, style?: CSSProperties, drawer?: boolean) => displayChip(datum["status"], !!drawer))
                },
                name: {
                    value: datum["name"],
                    display: isResponsive ? ((_: Row, style?: CSSProperties, drawer?: boolean) =>
                        <>
                            <Person sx={{fontSize: "1.75rem", color: 'info.light', marginRight: '1rem'}}/>
                            <div style={{display: "flex", flexDirection: 'column'}}>
                                <Typography
                                    variant={drawer ? 'caption' : 'subtitle2'}
                                    style={{
                                        textOverflow: style?.textOverflow,
                                        overflow: style?.overflow,
                                        overflowWrap: style?.overflowWrap,
                                        flexWrap: style?.flexWrap
                                    }}
                                >
                                    {datum['name']}
                                </Typography>
                                {isResponsive && <Typography
                                    variant={'caption'}
                                    sx={(theme) => ({
                                        color: theme.palette.text.secondary,
                                        textOverflow: style?.textOverflow,
                                        overflow: style?.overflow,
                                        overflowWrap: style?.overflowWrap,
                                        flexWrap: style?.flexWrap
                                    })}
                                >
                                    {datum['badge'].toString()}
                                </Typography>}
                            </div>
                        </>) : undefined
                },
                badge: {value: datum['badge'].toString()},
                lastLogin: {
                    value: datum['lastLogin'], display: ((_: Row, style?: CSSProperties, drawer?: boolean) =>
                        <>
                            {
                                <Typography
                                    variant={drawer ? 'caption' : 'body2'}
                                    style={{
                                        textOverflow: style?.textOverflow,
                                        overflow: style?.overflow,
                                        overflowWrap: style?.overflowWrap,
                                        flexWrap: style?.flexWrap
                                    }}
                                >
                                    {datum['lastLogin']}
                                </Typography>
                            }
                            <StyledBadge
                                overlap="circular"
                                anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
                                variant="dot"
                            >
                            </StyledBadge>
                        </>)
                },
                email: {value: datum['email']},
                department: {value: datum['department'].toString()},
                clearance: {
                    value: datum['clearance'].toString(),
                    display: datum['clearance'] ? (() =>
                            <Icon
                                color={'primary'}>
                                <GppGood/>
                            </Icon>
                        ) : (() => <></>)
                },
                yearsEmployed: {value: datum['yearsEmployed'].toString()}
            }
        })
    }

    return [{
        name: {value: ""},
        badge: {value: ""},
        email: {value: ""},
        department: {value: ""},
        status: {value: ""},
        lastLogin: {value: ""},
        clearance: {value: ""},
        yearsEmployed: {value: ""}
    }]
}