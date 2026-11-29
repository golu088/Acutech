import * as React from 'react'
import { mobileModelCSS } from '@acutech_appearance/customStyle';
import {
    Box, Button, DialogActions, DialogContent, DialogTitle, Modal,
    ModalClose, ModalDialog, ModalOverflow, Stack
} from '@mui/joy';
import { IGraphProps } from '../iemr_patient_mrd';
import Emr_patient_mrd_vital_graph_sgm from './emr_patient_mrd_vital_graph_sgm';

interface IProps {
    onHandleModalClose: () => void,
    data: IGraphProps | undefined
}

const Emr_patient_mrd_vital_graph_popup_sgm = ({ onHandleModalClose, data }: IProps) => {

    return (
        <Modal
            onClose={onHandleModalClose}
            open>
            <ModalOverflow>
                <ModalDialog
                    size='sm'
                    sx={{ ...mobileModelCSS, padding: 1, margin: 0, }}>
                    <DialogTitle>{'Graph'}</DialogTitle>
                    <ModalClose size='lg' />
                    <DialogContent sx={{ width: { xs: '90vw', md: '85vw', lg: '60vw', }, }}>

                        <Emr_patient_mrd_vital_graph_sgm
                            vitalDetails={data}
                        ></Emr_patient_mrd_vital_graph_sgm>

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

                        </Stack>

                    </DialogActions>
                </ModalDialog >
            </ModalOverflow>
        </Modal >
    )
}

export default React.memo(Emr_patient_mrd_vital_graph_popup_sgm);
Emr_patient_mrd_vital_graph_popup_sgm.displayName = "Emr_patient_mrd_vital_graph_popup_sgm";
