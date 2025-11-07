import {Card, CardContent, CardHeader, Divider, Grid, IconButton, Tooltip, Typography, useTheme} from '@mui/material';
import PersonOffOutlinedIcon from '@mui/icons-material/PersonOffOutlined';
import CategoryIcon from '@mui/icons-material/Category';
import {D604DateFormat} from '../../../utils/DateFormatter';
import React, {useContext} from 'react';
import {OverrideCardProps} from './OverrideCardProps';
import {UserFullNameAndBadge} from '../../../components/user/UserFullNameAndBadge';
import {ThemeProviderContext} from "@d604/origin-ui";
import {useSelector} from "react-redux";
import {RootState} from "../../../redux/store";
import {selectPermissions} from "../../../redux/selectors";
import {isSuperUser} from "../../view-ers-record-page/signatures/utils";

export function OverrideCard(props: OverrideCardProps) {
  const theme = useTheme();


  const {isMobile} = useContext(ThemeProviderContext)

  const { index, item, onDisableOverride, processType } = props;

  const permissionState = useSelector((state: RootState) => selectPermissions(state, processType));

  const permissions = permissionState?.data;

  const isSuper = permissions ? isSuperUser(permissions) : false;

  const canUserManageOverrides = permissions?.isAuthorizedForAnyOverrides === "Y"

  return (
    <Grid key={index} md={6} lg ={4} item xs={isMobile ? 12 : 4} sx={{ paddingTop: '0' }}>
      <Card style={{ height: '100%', display: 'flex', justifyContent: 'space-between', flexDirection: 'column' }}>
        <div>
          <CardHeader
            style={{ paddingBottom: '0' }}
            action={
              <Tooltip title={item.active == 'N' ? '' : 'Disable'}>
                <span>
                  <IconButton disabled={item.active == 'N' || (!isSuper && !canUserManageOverrides)} onClick={() => onDisableOverride(item)}>
                    <PersonOffOutlinedIcon />
                  </IconButton>
                </span>
              </Tooltip>
            }
            title={
              <Typography variant={'subtitle1'} color={item.active == 'N' ? 'text.disabled' : ''}>
                <UserFullNameAndBadge badge={item.id.badge} />
              </Typography>
            }
            subheader={
              <Typography variant={'body2'} color={item.active == 'N' ? 'text.disabled' : 'textPrimary'}>
                Override for {item.id.routingType}
              </Typography>
            }
          />

          <div style={{ padding: '1.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '1rem',
              }}
            >
              <CategoryIcon style={{ color: item.active == 'N' ? theme.palette.text.disabled : theme.palette.mode === "light" ? theme.palette.primary.dark : theme.palette.primary.light }} />
              <Typography variant='body2' color={item.active == 'N' ? 'text.disabled' : theme.palette.mode === "light" ? 'primary.dark' : 'primary.light'} style={{ marginLeft: '.5rem' }}>
                {'Type: ' + item.id.validationType}
              </Typography>
            </div>

            <Typography variant='overline' style={{ marginTop: '1.5rem' }} color={item.active == 'N' ? 'text.disabled' : 'textSecondary'}>
              OVERRIDE COMMENTS
            </Typography>
            <Typography variant='body1' color={item.active == 'N' ? 'text.disabled' : ''} style={{ overflowWrap: 'anywhere' }}>
              {item.overrideComment}
            </Typography>
          </div>
        </div>

        <CardContent>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <Divider
                style={{
                  marginLeft: '-1.5rem',
                  marginRight: '-1.5rem',
                  marginBottom: '1.5rem',
                 
                }}
              
                flexItem={true}
              />

              <div style={{ display: 'flex' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography variant='caption' color='text.disabled' marginBottom={'1rem'}>
                    {'Created: ' + (item.enabledTime ? D604DateFormat(item.enabledTime) : '--')}
                  </Typography>
                  <Typography variant='caption' color='text.disabled'>
                    {'Creator: '}
                    <UserFullNameAndBadge badge={item.enabledBadge} />
                  </Typography>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    marginLeft: '1.5rem',
                  }}
                >
                  <Typography variant='caption' color='text.disabled' marginBottom={'1rem'}>
                    {'Disabled: ' + (item.disabledTime ? D604DateFormat(item.disabledTime) : '--')}
                  </Typography>

                  <Typography variant='caption' color='text.disabled'>
                    {'Disabled by: '}
                    {item.disabledBadge ? <UserFullNameAndBadge badge={item.disabledBadge} /> : '--'}
                  </Typography>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Grid>
  );
}
