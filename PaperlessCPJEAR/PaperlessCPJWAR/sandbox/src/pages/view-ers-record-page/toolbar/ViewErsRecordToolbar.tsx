import {ViewErsRecordToolbarProps} from "./ViewErsRecordToolbarProps";
import {
    Button,
    Checkbox,
    Chip,
    Divider,
    Icon,
    IconButton,
    Menu,
    MenuItem,
    styled,
    Tooltip,
    useMediaQuery,
    useTheme
} from "@mui/material";
import {useState} from "react";
import {
    ArrowDropDown,
    DriveFileRenameOutlineOutlined,
    Favorite,
    FavoriteBorder,
    MoreVert,
    Restore
} from "@mui/icons-material";


const IconWrapper = styled(Icon)(({theme}) => ({
    color: theme.palette.text.secondary
}))

export function ViewErsRecordToolbar(props: ViewErsRecordToolbarProps) {

    const {ersDetails, isCurrentSequence} = props

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const [ellipseAnchorEl, setEllipseAnchorEl] = useState<HTMLButtonElement | null>(null);
    const [isFavorited, setIsFavorited] = useState(false)

    const selectedSequence = 0o2

    const handleEllipseClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setEllipseAnchorEl(event.currentTarget);
    };

    const handleEllipseClose = () => {
        setEllipseAnchorEl(null);
    };

    const handleChipClick = (event: React.MouseEvent<HTMLDivElement>) => {
        setMenuAnchorEl(event.currentTarget);
    };

    function handleMenuClose() {
        setMenuAnchorEl(null);
    }

    function handleMenuItemClose() {
        setMenuAnchorEl(null);
    }

    function handleFavoriteClick() {
        setIsFavorited(!isFavorited)
    }

    const SequenceMenuItemContent = ((sequence: number) =>
            <div style={{display: 'flex', gap: '.5rem'}}>
                <IconWrapper children={<Restore/>}/>
                {`Sequence ${sequence}`}
            </div>
    )

    return <div style={{display: "flex", alignItems: 'center', gap: '.5rem'}}>
        {!isMobile && <>
            <Chip
                label="Sequence 02"
                onClick={handleChipClick}
                icon={<Restore/>}
                onDelete={handleChipClick}
                deleteIcon={<ArrowDropDown/>}
                variant="outlined"
            />
            <Menu
                style={{minWidth: '8.875rem'}}
                anchorEl={menuAnchorEl}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                open={Boolean(menuAnchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem selected onClick={handleMenuItemClose}>
                    {SequenceMenuItemContent(0o1)}
                </MenuItem>
                <MenuItem onClick={handleMenuItemClose}>
                    {SequenceMenuItemContent(0o2)}
                </MenuItem>
            </Menu>
        </>
        }
        <Tooltip title={"Favorite"}>
            <span>
        <Checkbox checked={isFavorited}
                  onClick={handleFavoriteClick}
                  icon={<FavoriteBorder/>}
                  color={"error"}
                  checkedIcon={<Favorite/>}
        />
            </span>
        </Tooltip>
        <Divider orientation={'vertical'} variant={'middle'} flexItem/>
        <Tooltip title={"More"}>
                        <span>
                             <IconButton onClick={handleEllipseClick}>
                            <MoreVert/>
                        </IconButton>
                        </span>
        </Tooltip>
        <Menu
            id={''}
            anchorEl={ellipseAnchorEl}
            open={Boolean(ellipseAnchorEl)}
            onClose={handleEllipseClose}
            MenuListProps={{
                'aria-labelledby': 'basic-button',
            }}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
        >
            {isMobile && <>
                <MenuItem selected onClick={undefined}>{SequenceMenuItemContent(0o1)}</MenuItem>
                <MenuItem onClick={undefined}>{SequenceMenuItemContent(0o2)}</MenuItem>
                <Divider/>
            </>}
            <MenuItem onClick={undefined}>Print Report</MenuItem>
            <Divider/>
            <MenuItem onClick={undefined}>Convert to Desktop</MenuItem>
            <MenuItem onClick={undefined}>Cut Chit...</MenuItem>
            <Divider/>
            <MenuItem disabled onClick={undefined}>Initialize Joint</MenuItem>
            <MenuItem onClick={undefined}>Manage Overrides...</MenuItem>
        </Menu>
        <Button
            onClick={undefined}
            disabled={!isCurrentSequence}
            startIcon={<DriveFileRenameOutlineOutlined/>}
            variant={'contained'}>
            Sign Record
        </Button>
    </div>
}