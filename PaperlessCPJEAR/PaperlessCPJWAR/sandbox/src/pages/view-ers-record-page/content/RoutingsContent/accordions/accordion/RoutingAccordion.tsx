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
    ArrowCircleLeft,
    AttachFileOutlined,
    BuildCircle,
    CheckCircle,
    CommentOutlined,
    MoreVert
} from "@mui/icons-material";
import {AccordionRouting} from "../../../../../../model/general/AccordionRouting";
import {D604DateFormat} from "../../../../../../utils/DateFormatter";


export function RoutingAccordion(props: RoutingAccordionProps) {

    const {index, onEllipseClick, routing} = props

    const [isExpanded, setIsExpanded] = useState(false)

    function handleChange(_: any, expanded: boolean) {
        setIsExpanded(expanded)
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

        if (routing.currentRouting === "Y") {
            return <BuildCircle sx={{color: 'warning.main'}}/>
        }

        switch (routing.status) {
            case ("S" || "P" || "Z"):
                return <CheckCircle sx={{color: 'success.main'}}/>
            case "K":
                return <ArrowCircleLeft sx={{color: 'error.main'}}/>
            default:
                return <Avatar
                    sx={{
                        width: '1.5rem',
                        height: '1.5rem',
                        fontSize: '.75rem',
                        fontWeight: 'bold'
                    }}
                >
                    {index + 1}
                </Avatar>
        }
    })

    const StatusSubheader = ((routing: AccordionRouting) => {
        const i = routing.signatures.length - 1
        if (i > -1) {
            const subheader = <>
                <b>{D604DateFormat(routing.signatures[i].modifiedTime)}</b> by <b>{routing?.signatures[i].badge} ({routing?.signatures[i].badge})</b>
            </>

            if (routing.currentRouting === "Y") {
                return <>Kicked for Rework {subheader}</>
            }

            switch (routing.status) {
                case ("S" || "P" || "Z"):
                    return <>Signed {subheader}</>
                case "K":
                    if (i) {
                        return <>Kicked {subheader}</>
                    }
                    break;
                default:
                    return <i>Not Started</i>
            }
        }
        return ""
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
            borderRadius: isExpanded ? '1rem' : '',
            '&.Mui-disabled': {
                backgroundColor: 'grey.100'
            }
        }}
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
        <AccordionDetails>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
        </AccordionDetails>
    </Accordion>
}