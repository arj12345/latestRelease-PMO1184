import React, { ReactChild, ReactFragment, ReactPortal } from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Link, TextField, Typography, styled, useTheme } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { isValidFileType } from '../../../../utils/attachments';
import { BlankCanvas, DropContainer } from '../../content/AttachmentsContent';
import { DropzoneIcon } from '../../../../svg/DropzoneIcon';
import { RootState } from '../../../../redux/store';
import { selectPermissions } from '../../../../redux/selectors';
import { useSelector } from 'react-redux';
import SmartTypography from '../../../../components/custom-components/SmartTypography';

const AlertWrapper = styled(Alert)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  alignItems: 'center',
  marginBottom:'1.5rem'

}));


const AlertWrapperTwo = styled(Alert)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  alignItems: 'center',
}));

const AttachFileIconWrapper = styled(AttachFileIcon)(({ theme }) => ({
  rotate: '45deg',
  color: theme.palette.text.primary,
}));

const HighlightOffIconWrapper = styled(HighlightOffIcon)(({ theme }) => ({
  color: theme.palette.error.main,
}));

interface AttachmentOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  processType: string;
  isValidating: boolean;
}

export interface AttachmentOQEType {
  name: string;
  description: string;
  blobContent: string;
  file: File | null;
}
interface AttachmentOQEMap {
  [key: string]: AttachmentOQEType;
}

export default function AttachmentOQE({ fieldObj, oqes, onChange, processType, isValidating}: AttachmentOQEProps) {
  const permissionState = useSelector((state: RootState) => selectPermissions(state, processType));

  const permissions = permissionState?.data;

  const hasUploadPermissions = permissions?.isAuthorizedForAttAdd === 'Y';

  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => (isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || !hasUploadPermissions), [oqes, hasUploadPermissions]);
  const [open, setOpen] = React.useState(false);
  const [attachments, setAttachments] = React.useState<AttachmentOQEMap>(fieldObj.value || {});

  React.useEffect(() => {
    onChange(fieldObj.oqe, attachments);
  }, [Object.entries(attachments).length]);

  //console.log(attachments, 'attachments');

  function handleAddAttachmentDialogOpen(event: React.MouseEvent<HTMLButtonElement>): void {
    setOpen(true);
  }

  function handleRemoveAttachment(index: string): void {
    setAttachments((prev) => {
      const prevCopy = { ...prev };
      delete prevCopy[index];
      return prevCopy;
    });
  }

  function handleAttachmentAdd(att: AttachmentOQEType) {
    const keys = Object.keys(attachments);
    const key = keys.length === 0 ? 0 : parseInt(keys.at(-1) as string) + 1;

    setAttachments((prev) => ({
      ...prev,
      [key]: att,
    }));
  }

  return (
    <>
      <Typography sx ={{marginBottom:'1rem', marginTop:'1.5rem'}} variant='subtitle1'>Attachments</Typography>
      {open ? <AddAttachmentDialog open={open} onClose={() => setOpen(false)} onAdd={handleAttachmentAdd} hasUploadPermissions={hasUploadPermissions}/> : null}

      {Object.values(attachments).length === 0 ? (
        <BlankCanvas><Typography variant='body2'> There are no Attachments for this Signature yet. </Typography></BlankCanvas>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {Object.entries(attachments).map((value) => {
            const [index, item] = value;
            return (
              <AlertWrapperTwo
                key={index}
                icon={<AttachFileIconWrapper fontSize='inherit' />}
                action={
                  <IconButton disabled={isDisabled || isValidating} size='small' onClick={() => handleRemoveAttachment(index)}>
                    <HighlightOffIconWrapper />
                  </IconButton>
                }
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.125rem' }}>
                  <SmartTypography lines={1} variant='subtitle2' style={{ fontWeight: '500', maxWidth: 'inherit' }} color={'textPrimary'}>
                    {item.name}
                  </SmartTypography>
                  <SmartTypography lines={1} variant='caption' style={{ fontWeight: '500', maxWidth: 'inherit' }} color={'textSecondary'}>
                    {item.description}
                  </SmartTypography>
                </div>
              </AlertWrapperTwo>
            );
          })}
        </div>
      )}

      <Button disabled={isDisabled || isValidating} fullWidth variant='outlined' style={{ margin: '1.5rem 0rem' }} onClick={handleAddAttachmentDialogOpen}>
        <AddOutlinedIcon style={{ marginRight: '.5rem' }} /> Add Attachment
      </Button>
    </>
  );
}

interface AddAttachmentDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (att: AttachmentOQEType) => void;
  hasUploadPermissions: boolean;
}
function AddAttachmentDialog({ open, onClose, onAdd, hasUploadPermissions }: AddAttachmentDialogProps) {
  const [attachment, setAttachment] = React.useState<AttachmentOQEType>({
    file: null,
    name: '',
    description: '',
    blobContent: '',
  });

  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<boolean>(false);
  const isDisabled = !attachment || !attachment.blobContent || !attachment.name || !attachment.description || !attachment.file;
  const theme = useTheme();
  function handleOnClose(reason: string) {
    if (reason === 'backdropClick') return;
    onClose();
  }

  function handleAttachmentAdd() {
    if (attachment) {
      onAdd(attachment);
      onClose();
    }
  }
  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const fileList = event.target.files;
    if (fileList?.length) {
      const fileType = fileList[0].type.toLowerCase();
      if (isValidFileType(fileType)) {
        setAttachment((prev) => ({ ...prev, file: fileList[0] }));
        updateFileContent(fileList[0]);
        setUploadError(false);
      }
    }
  }

  function onInputClick(event: React.MouseEvent<HTMLInputElement>) {
    (event?.target as HTMLInputElement).value = '';
  }

  function getBackgroundColorForDropZone() {
    if (uploadError) {
      return dragging ? 'rgba(51, 102, 255, .16)' : 'rgba(255, 72, 66, .04)';
    } else {
      return dragging ? 'rgba(51, 102, 255, .16)' : 'rgba(51, 102, 255, .04)';
    }
  }

  function handleBrowseClick(event: React.MouseEvent<HTMLElement>) {
    event.stopPropagation();
    if (hasUploadPermissions) {
      inputRef?.current?.click();
    }
  }

  function handleDragEnter(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  }

  function handleDragLeave(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  }

  function handleDragOver(e: any) {
    e.preventDefault();
    e.stopPropagation();
  }

  function handleDrop(e: any) {
    e.preventDefault();
    e.stopPropagation();

    const { files } = e.dataTransfer as DataTransfer;

    if (files?.length) {
      const fileType = files[0].type.toLowerCase();

      setDragging(false);
      if (isValidFileType(fileType)) {
        setAttachment((prev) => ({ ...prev, file: files[0] }));
        updateFileContent(files[0]);
        setUploadError(false);
      } else {
        setUploadError(true);
      }
    }
  }

  function updateFileContent(file: File) {
    const fileReader = new FileReader();
    const { name: filename } = file;
    const [_, fileType] = filename.split('.');
    fileReader.onloadend = (event: ProgressEvent<FileReader>) => {
      const attachmentSourceB64 = event.target?.result;
      if (attachmentSourceB64 && typeof attachmentSourceB64 === 'string') {
        const attachmentSource = btoa(attachmentSourceB64);
        setAttachment((prev) => ({ ...prev, blobContent: attachmentSource }));
      }
    };
    fileReader.readAsDataURL(file);
  }

  const handleClearFileSelection = () => setAttachment({ ...attachment, file: null });

  return (
    <Dialog fullWidth maxWidth={'sm'} open={open} onClose={(_, reason) => handleOnClose(reason)}>
      <DialogTitle>Add Attachment</DialogTitle>
      <DialogContent>
        <input hidden onChange={handleFileChange} onClick={onInputClick} id='filePickerComponentWrapper' accept={'application/pdf'} type='file' ref={inputRef} />
        <Grid container direction='column' rowSpacing={1} justifyContent='flex-start' alignItems='stretch'>
          <Grid item>
            <DropContainer
              onDragEnter={hasUploadPermissions ? handleDragEnter : undefined}
              onDragOver={hasUploadPermissions ? handleDragOver : undefined}
              onDragLeave={hasUploadPermissions ? handleDragLeave : undefined}
              onDrop={hasUploadPermissions ? handleDrop : undefined}
              style={{
                backgroundColor: getBackgroundColorForDropZone(),
                borderColor: uploadError ? theme.palette.error.main : theme.palette.primary.main,
              }}
            >
              <DropzoneIcon style={{ marginBottom: '1rem', pointerEvents: 'none' }} />
              <Typography
                style={{ display: 'flex', fontWeight: 'bold', textWrap: 'nowrap', pointerEvents: 'none' }}
                component={'div'}
                color={hasUploadPermissions ? theme.palette.text.primary : theme.palette.text.disabled}
              >
                Drop your file here, or&nbsp;
                <Link
                  onClick={handleBrowseClick}
                  underline={hasUploadPermissions ? 'hover' : 'none'}
                  style={{ fontWeight: 'bold', cursor: 'pointer', pointerEvents: 'fill' }}
                  color={hasUploadPermissions ? 'primary' : theme.palette.text.disabled}
                >
                  browse
                </Link>
              </Typography>
              <Typography style={{ pointerEvents: 'none' }} variant='body2' color={'textSecondary'}>
                Supports PDF
              </Typography>
            </DropContainer>
          </Grid>
          {attachment.file ? (
            <Grid item>
              {' '}
              <AlertWrapper
                sx={{ boxShadow: 'none !important' }}
                icon={<AttachFileIconWrapper fontSize='inherit' />}
                action={
                  <IconButton size='small' onClick={handleClearFileSelection}>
                    <HighlightOffIconWrapper />
                  </IconButton>
                }
              >
                <Typography variant='subtitle2' style={{ fontWeight: '500' }} color={'textPrimary'}>
                  {attachment.file.name}{' '}
                </Typography>
              </AlertWrapper>
            </Grid>
          ) : undefined}

          <Grid item>
            <TextField
              inputProps={{ maxLength: 50 }}
              helperText={`${attachment.name.length}/50`}
              value={attachment.name}
              onChange={(e) => setAttachment({ ...attachment, name: e.target.value })}
              fullWidth
              required
              autoComplete='off'
              variant='filled'
              label='Name'
            />
          </Grid>
          <Grid item>
            <TextField
              onChange={(e) => setAttachment({ ...attachment, description: e.target.value })}
              value={attachment.description}
              inputProps={{ maxLength: 44 }}
              helperText={`${attachment.description.length}/44`}
              autoComplete='off'
              fullWidth
              required
              variant='filled'
              label='Description'
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Typography sx={{ alignItems: 'left', flex: 1, marginLeft: '1.5rem' }} variant='caption' color='textSecondary'>
          * Indicates required fields
        </Typography>

        <Button
          onClick={() => {
            onClose();
          }}
        >
          Cancel
        </Button>
        <Button disabled={isDisabled} onClick={handleAttachmentAdd}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
