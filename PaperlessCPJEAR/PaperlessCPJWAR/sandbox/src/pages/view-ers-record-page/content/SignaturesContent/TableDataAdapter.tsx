import { D604DateFormat, Row } from "@d604/origin-ui";
import { PersonOutlineOutlined } from "@mui/icons-material";
import { Avatar, Badge, Chip, Grid, IconButton, Tooltip, Typography, styled } from "@mui/material";
import { CSSProperties } from "react";
import { UserFullNameAndBadge } from "../../../../components/user/UserFullNameAndBadge";
import { RoutingSignature, SignatureWithOQESAndFiller } from "../../../../model";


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

        return userName.substring(0, 2).toUpperCase();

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

const signTypeLabel = (sig: RoutingSignature) => {

    if (sig.kicked === "K" && sig.signType === "S") {
        const adminSignType = sig.adminSignType === "Editorial" ? "AUE" : "AUR"
        return <Typography variant={"caption"} color={'red'}>{`Kicked (${adminSignType}) on ${D604DateFormat(sig.dateTime ?? "")} by `}<UserFullNameAndBadge badge={sig.badge} /></Typography>
    }

    switch (sig.signType) {
        case "S":
        case "K":
            return "Signed"
        case "Z":
            return "Partially Signed"
        case "P":
            return "PREVed"
    }
}

//Don't pay attention to the isResponsive and clickable props, it's only for the demo app to reuse this code
export function TableDataSignaturesAdapter(tableData: SignatureWithOQESAndFiller[], isResponsive?: boolean, clickable?: boolean): Row[] {

    // const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data as User;

    if (tableData) {
        return tableData.map((signature: SignatureWithOQESAndFiller) => {

            const sig = signature.signature;
            // const oqes = signature.oqesCollection;

            return {
                actions: {
                    value: "Editing",
                    display: ((_r: Row, _s?: CSSProperties, _d?: boolean, overriding?: boolean) =>
                        displayEditButton(isResponsive, overriding))
                },
                signee: {
                    value: sig.username,
                    display: ((_: Row, style?: CSSProperties, drawer?: boolean) =>
                        <>
                            <Grid xs={12} md={6} item style={{ display: "flex", alignItems: 'center' }}>
                                <Avatar sx={{ backgroundColor: 'grey.600' }}>
                                    {avatar(sig.username)}
                                </Avatar>
                                <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
                                    <Typography variant={'subtitle1'}>
                                        <UserFullNameAndBadge badge={sig.badge} />
                                    </Typography>
                                    {signTypeLabel(sig)}
                                </div>
                            </Grid>
                        </>)
                },
                routing: { value: sig.routingType },
                type: {
                    value: sig.signType,
                    display: ((_: Row, style?: CSSProperties, drawer?: boolean) => displayChip(sig.signType, !!drawer))
                },
                date: { value: D604DateFormat(sig.dateTime ?? "") },
                comment: { value: sig.comments ?? "" },
                signatureId: { value: sig.id.toString() }
            }
        })
    }

    return [{
        signee: { value: "" },
        routing: { value: "" },
        type: { value: "" },
        date: { value: "" },
        comment: { value: "" },
        oqes: { value: "" },
    }]
}

