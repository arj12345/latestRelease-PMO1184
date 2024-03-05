import React, { useState, useEffect, CSSProperties } from 'react';
import { Link, Tooltip, Typography, TypographyProps } from '@mui/material';
// import useTheme from "@mui/material/styles/useTheme";


interface SmartTypographyProps {
    onClickLabel?: string
    lines: number
    list?: boolean
    color?: string
}

export default function SmartTypography({ className, lines = 1, children, onClick, onClickLabel, list = false, variant, color }: TypographyProps & SmartTypographyProps){
    const [useToolTip, setUseToolTip] = useState<boolean>(false);

    // const theme = useTheme();

    const containerRef = React.createRef<HTMLElement | HTMLAnchorElement | HTMLDivElement | HTMLSpanElement | HTMLInputElement >();

    const updateOverflow = () => {
        const overflowing = Math.round(containerRef?.current?.clientHeight|| 0) < Math.round(containerRef?.current?.scrollHeight || 0) ||
            Math.round(containerRef?.current?.clientWidth || 0) < Math.round(containerRef?.current?.scrollWidth || 0);
        if(overflowing) {
            !useToolTip&&setUseToolTip(true)
        }else{
            useToolTip&&setUseToolTip(false)
        }   
    };

    useEffect(()=>{
        updateOverflow()
    });

    const ellipticStyles = (lines: number): CSSProperties | {} => {
        return (lines>1&&list)?{
            display: '-webkit-box',
            WebkitLineClamp: lines,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            cursor: 'default',
            fontFamily:`"Roboto","Helvetica","Arial", sans-serif`,
            fontSize:'1rem',
        }:list? {
            display: 'block',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            cursor: 'default',
            fontFamily:`"Roboto","Helvetica","Arial", sans-serif`,
            fontSize:'1rem',
        } : (lines>1) ?{
            display: '-webkit-box',
            WebkitLineClamp: lines,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            cursor: 'default',
            textDecoration:'none',
            "&:hover":{
                textDecoration:'underline'
            }

        } : {
            display: 'block',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            cursor: 'default',
            textDecoration:'none',
            "&:hover":{
                textDecoration:'underline'
            }
        }
    };

    const ellipsisTypog = (text: string, lines: number) => <Typography
                                                color={color}
                                                variant={variant}
                                                ref={containerRef}
                                                className={className} 
                                                style={ellipticStyles(lines)}>
                                                    {text}
                                            </Typography>;


    const ellipsisLink = (text: string, lines: number, onClick:  any) =>{
        const onClickWithType = onClick as  (React.MouseEventHandler<HTMLAnchorElement> & React.MouseEventHandler<HTMLSpanElement>);

       return <Link
            ref={containerRef as any}
            className={className}
            rel="noopener"
            color={color}
            variant={variant}
            onClick={onClickWithType}
            style={{
                ...ellipticStyles(lines),
                cursor: 'pointer'
            }}>
            {text}
    </Link>;
    }

    const getWrappedText = (text: string, lines: number, onClick: any) => {
        if (onClick) return ellipsisLink(text, lines, onClick);
        return ellipsisTypog(text, lines)
    };

    return <div style={{maxWidth: '100%', minWidth: '100%'}}>
        {(useToolTip||onClickLabel)?<Tooltip title={onClickLabel|| children as string}>
                {getWrappedText(children as string, lines, onClick)}
            </Tooltip>
            :getWrappedText(children as string, lines, onClick)}
    </div>
}