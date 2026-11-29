import * as React from 'react';
import { mobileModelCSS } from '@acutech_appearance/customStyle';
import { Box, Button, DialogActions, DialogContent, DialogTitle, Modal, ModalClose, ModalDialog, ModalOverflow, Stack } from '@mui/joy';
import Fds_patient_new_reg_sgm from '../fds_patient_new_reg_sgm';

interface IProps {
    onHandleModalClose: () => void
}

interface IRegDetailsRef {
    getData(): Promise<JSON>,
    crearAll(): boolean;
}

const Fds_patient_new_reg_popup_sgm = ({ onHandleModalClose }: IProps) => {
    const regDetailsRef = React.useRef<IRegDetailsRef>(null);

    const [title, setTitle] = React.useState("");

    const setTitleCallback = React.useCallback((display_name: string) => {
        setTitle(display_name);
    }, [])

    const onHandleSaveBnClick = React.useCallback(() => {
        console.log('onHandleSaveBnClick-', regDetailsRef.current?.getData());
    }, []);

    return (
        <Modal
            onClose={onHandleModalClose}
            open>
            <ModalDialog
                size='sm'
                sx={{ ...mobileModelCSS, padding: 1, margin: 0, }}>
                <DialogTitle id="scroll-dialog-title">{title}</DialogTitle>
                <ModalClose size='lg' />
                <DialogContent sx={{ width: { xs: '90vw', md: '85vw', lg: '70vw', }, overflowX: 'hidden', }}>
                    <Fds_patient_new_reg_sgm
                        setTitleCallback={setTitleCallback}
                        ref={regDetailsRef}
                    >
                    </Fds_patient_new_reg_sgm>

                </DialogContent>
                <DialogActions>
                    <Stack direction={'row'} sx={{
                        flex: '1 1 auto',
                        columnGap: 1
                    }}>
                        <Button
                            color='danger'
                            variant='soft'
                            sx={{
                                flexGrow: 1
                            }}
                            onClick={onHandleModalClose}
                        >CLOSE</Button>
                        <Button
                            onClick={onHandleSaveBnClick}
                            sx={{
                                flexGrow: 1
                            }}
                            variant='soft' >SAVE</Button>
                    </Stack>

                </DialogActions>
            </ModalDialog>

        </Modal>
    )
}

export default React.memo(Fds_patient_new_reg_popup_sgm);

