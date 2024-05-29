import { D604DateFormat, Row } from "@d604/origin-ui";
import { PersonOutlineOutlined } from "@mui/icons-material";
import { Avatar, Badge, Chip, Grid, IconButton, Tooltip, Typography, styled } from "@mui/material";
import { CSSProperties } from "react";
import { UserFullNameAndBadge } from "../../../../components/user/UserFullNameAndBadge";
import { DesktopSignature, ErsDetails, Routing, SignatureWithOQESAndFiller, User } from "../../../../model";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { selectErsDetails, selectMyInfo } from "../../../../redux/selectors";


const StyledBadge = styled(Badge)(({ theme }) => ({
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
                {/* <Edit /> */}
            </IconButton>
        </span>
    </Tooltip>
}

const avatar = (userName: string) => {

    if (userName) {
        // const firstLetter = userName?.givenname.charAt(0);
        // const secondLetter = userName?.surname.charAt(0);

        return userName.substring(0, 2);

    } else {
        return <PersonOutlineOutlined />
    }
}

function displayChip(signType: string, isDrawer: boolean) {

    const label = signType === "Z" ? 'PARTIAL' : signType === 'K' ? 'KICK' : signType === "A" ? 'AUDIT' : signType === "P" ? "PREV" : "SAT"
    const color = signType === "Z" ? 'warning' : signType === 'K' ? 'error' : signType === "A" ? 'secondary' : "success"

    return <Chip
        variant={"ghost"}
        color={color}
        label={label}
        size={isDrawer ? 'small' : 'medium'}
    />
}

export function TableStructuralDataAdapter(tableData: ErsDetails, isResponsive?: boolean, clickable?: boolean): Row[] {
    
    const signatureRows: Row[] = [];
    const routings = tableData.routings;

    if (routings) {
        routings.forEach((routing: Routing) => {

            const signatures = routing?.signatures;
            
            if (signatures) {
                
                signatures.forEach((sig: DesktopSignature, index) => {

                    const oqes = sig.oqeFieldData;

                    signatureRows.push({
                        actions: {
                            value: "Editing",
                            display: ((_r: Row, _s?: CSSProperties, _d?: boolean, overriding?: boolean) =>
                                displayEditButton(isResponsive, overriding))
                        },
                        signee: {
                            value: sig.name,
                            display: ((_: Row, style?: CSSProperties, drawer?: boolean) =>
                                <>
                                    <Grid xs={12} md={6} item style={{ display: "flex", alignItems: 'center' }}>
                                        <Avatar sx={{ backgroundColor: 'grey.600' }}>
                                            {avatar(sig.name)}
                                        </Avatar>
                                        <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
                                            <Typography variant={'subtitle1'}>
                                                <UserFullNameAndBadge badge={sig.badge} />
                                            </Typography>
                                            <Typography variant={"caption"} color={'text.secondary'}>
                                                {sig.reasonForKick}
                                            </Typography>
                                        </div>
                                    </Grid>
                                </>)
                        },
                        routing: { value: routing.operation },
                        type: {
                            value: sig.sigStatus,
                            display: ((_: Row, style?: CSSProperties, drawer?: boolean) => displayChip(sig.sigStatus, !!drawer))
                        },
                        date: { value: D604DateFormat(sig.date ?? "") },
                        comment: { value: sig.additionalInfo ?? "" },
                        oqes: { value: JSON.stringify(oqes) },
                        signatureId: { value: index.toString() }
                    })
                })
            }
        })
    }
    else {
        signatureRows.push({
            signee: { value: "" },
            routing: { value: "" },
            type: { value: "" },
            date: { value: "" },
            comment: { value: "" },
            oqes: { value: "" },
        })
    }

    return signatureRows;
}

