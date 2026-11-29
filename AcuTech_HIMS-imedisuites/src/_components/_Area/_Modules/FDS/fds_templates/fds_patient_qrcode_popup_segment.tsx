import * as React from 'react';
import { Box, Button, DialogActions, DialogContent, DialogTitle, Modal, ModalClose, ModalDialog, ModalOverflow, Stack, useTheme } from '@mui/joy';
import { useMediaQuery } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { QRCodeCanvas } from 'qrcode.react';

interface IProps {
    handleOnOpen: (vOpen: boolean, uhid?: string) => void;
    open?: boolean
    Uhidnumber?: string
}


const Fds_patient_qrcode_popup_segment = ({
    handleOnOpen,
    open,
    Uhidnumber,
    ref,
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {

    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    return (

        <Modal
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            open={Boolean(open)}
            onClose={() => handleOnOpen(false)}
            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
            <ModalOverflow>
                <ModalDialog
                    size="lg"
                    layout={fullScreen ? 'fullscreen' : 'center'}
                    sx={{
                        height: fullScreen ? '100vh' : '80vh',
                        p: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                    }}
                >
                    <DialogTitle>
                        {/* <ModalClose variant="plain" sx={{ mt: -1 }} size="lg" /> */}
                    </DialogTitle>

                    <DialogContent
                        sx={{
                            flex: 1,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            p: 0,
                        }}
                    >
                        <QRCodeCanvas value={Uhidnumber ?? ''} size={fullScreen ? 100 : 70} />
                    </DialogContent>

                    <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
                        <Stack direction="row" sx={{ flex: '1 1 auto', columnGap: 1, justifyContent: 'center' }}>
                            <Button
                                color="danger"
                                variant="soft"
                                sx={{ flexGrow: 0 }}
                                startDecorator={<CloseIcon />}
                                onClick={() => handleOnOpen(false)}
                            >
                                Close
                            </Button>
                        </Stack>
                    </DialogActions>
                </ModalDialog>
            </ModalOverflow>
        </Modal>
    );
};

export default React.memo(Fds_patient_qrcode_popup_segment);
Fds_patient_qrcode_popup_segment.displayName = "Fds_patient_qrcode_popup_segment";
