import React, {useState} from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Avatar,
    Icon,
    IconButton,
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
    MoreVert
} from "@mui/icons-material";
import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {D604DateFormat} from "../../../../../../utils/DateFormatter";
import {SignatureCard} from "./card/SignatureCard";


export function RoutingAccordion(props: RoutingAccordionProps) {

    const {index, onEllipseClick, routing, onExpand, borderRadius} = props

    const {signatures} = routing

    const [signaturesExpanded, setSignaturesExpanded] = useState<number[]>([])

    function handleChange(_: any, expanded: boolean) {
        onExpand(index, expanded)
    }

    function handleSignatureExpand(id: number, expanded: boolean) {
        if (expanded) {
            setSignaturesExpanded([...signaturesExpanded, id])

        } else {
            setSignaturesExpanded(signaturesExpanded.filter((sigId: number) => sigId !== id))
        }
    }

    const Toolbar = ((routing: AccordionRouting) => <div style={{display: 'flex', alignItems: 'center', gap: '.5rem'}}>
            {routing.signatures.some(signature => signature.attachments?.length) &&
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
            <Tooltip title={"More"} onClickCapture={() => {
            }}>
                <span>
                    <IconButton onClick={(e) => onEllipseClick(e, routing)}>
                        <MoreVert/>
                    </IconButton>
                </span>
            </Tooltip>
        </div>
    )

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
        </Avatar>

        if (routing.signatures.length) {
            if (routing.currentRouting === "Y") {

                return <BuildCircleOutlined sx={{color: 'warning.main'}}/>
            }

            switch (routing.signatures[0].adminSignType) {
                case ("Editorial" || "CutChit" || "Rework"):
                    return <ArrowCircleLeftOutlined sx={{color: 'error.main'}}/>
            }

            switch (routing.status) {
                case ("S" || "P" || "Z"):
                    return <CheckCircleOutlined sx={{color: 'success.main'}}/>
                case "K":
                    return <ArrowCircleLeftOutlined sx={{color: 'error.main'}}/>
                default:
                    return openAvatar
            }
        }
        return routing.currentRouting === "Y" ? <BuildCircleOutlined sx={{color: 'warning.main'}}/> : openAvatar
    })

    const StatusSubheader = ((routing: AccordionRouting) => {

        if (routing.signatures.length) {
            const subheader = <>
                <b>{D604DateFormat(routing.signatures[0].dateTime)}</b> by <b>{routing?.signatures[0].badge} ({routing?.signatures[0].badge})</b>
            </>

            if (routing.currentRouting === "Y") {

                switch (routing.signatures[0].adminSignType) {
                    case "Editorial":
                        return <>Kick for Editorial {subheader}</>
                    case "CutChit":
                        return <>Kicked for Cut Chit {subheader}</>
                    case "Rework":
                        return <>Kicked for Rework {subheader}</>
                    default:
                        return routing.status === "K" ? <>Kicked {subheader}</> : <i>In Progress</i>
                }
            }

            switch (routing.status) {
                case ("S" || "P" || "Z"):
                    return <>Signed {subheader}</>
                case "K":
                    return <>Kicked {subheader}</>
            }
        }
        return <i>{routing.currentRouting === "Y" ? "In Progress" : "Not Started"}</i>
    })

    function isDisabled(routing: AccordionRouting): boolean {

        if (routing.currentRouting === "Y") {
            return false
        }

        switch (routing.status) {
            case ("S" || "P" || "Z" || "K"):
                return false

            default:
                return true

        }
    }

    return <Accordion
        onChange={handleChange}
        sx={{
            '::before': {
                backgroundColor: 'transparent'
            },
            '&.Mui-disabled': {
                backgroundColor: 'grey.100'
            }
        }}
        style={{borderRadius: borderRadius}}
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
                        <Typography variant={'subtitle1'}>
                            {`${routing.routingType} ${routing.currentRouting === "Y" ? "(Current Routing)" : ""}`}
                        </Typography>
                        <Typography variant={"caption"} color={'text.secondary'}>
                            {StatusSubheader(routing)}
                        </Typography>
                    </div>
                </div>
                {Toolbar(routing)}
            </div>
        </AccordionSummary>
        <AccordionDetails
            sx={{
                padding: '.5rem 1.5rem 1.5rem',
            }}
        >
            {/*{routing.routingType === "K" && <Alert}*/}
            <Typography style={{marginBottom: '.5rem'}} variant={"subtitle1"}>
                Current Signature
            </Typography>
            <SignatureCard
                onExpand={handleSignatureExpand}
                signature={signatures[0]}
                isExpanded={!!signaturesExpanded.find(x => signatures[0].id === x)}
            />
            <Typography style={{margin: '1rem 0 .5rem 0'}} variant={"subtitle1"}>
                {`Previous Signatures (${(signatures.length - 1) > 0 ? signatures.length - 1 : 0})`}
            </Typography>
            {signatures.length ?
                signatures.map((signature, i) => i ? <div style={{marginTop: ".5rem"}}>
                    <SignatureCard
                        onExpand={handleSignatureExpand}
                        isExpanded={!!signaturesExpanded.find(x => signature.id === x)}
                        signature={signatures[i]}
                    />
                </div> : <></>) :
                <SignatureCard/>
            }
        </AccordionDetails>
    </Accordion>
}