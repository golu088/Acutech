
import * as React from 'react';
import { Button, Grid, Modal, ModalDialog, ModalOverflow, Stack } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { FormProvider, useForm } from 'react-hook-form';
import { ISessionUser } from './hcs_patient_discharge_list_section';
import dynamic from 'next/dynamic';
import Loader2 from '@acutech_LAYOUTS/Loader2';
interface IProps {
    onHandleDuesClick: (vOpen: boolean, vData: any) => void;
    open: boolean;
    selectData: any;
    SessionUser?: ISessionUser
}
const Hcs_patient_dischrage_dues_note_comapny_seg = dynamic(


    () => import("./hcs_patient_dischrage_dues_note_comapny_seg"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Dues Note List..." sx={{ position: 'relative' }} />,
    }
);

export interface IDuesDefault {

}

const defaultValue: IDuesDefault = {

};
interface IlistDataRef {
    getData(): any[]
}
type ILoadings = {
    isSavingLoading: boolean;
    sectionKey: string;
    isdeleteLoading: boolean;
};

const Hcs_patient_dischrage_dues_notes_popup_seg = (props: IProps) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;


    return (
        <FormProvider {...formMethods}>
            <Modal
                aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                open={props?.open}
                onClose={() => props?.onHandleDuesClick(false, null)}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
                <ModalOverflow>
                    <ModalDialog
                        size='sm'
                        layout={fullScreen ? 'fullscreen' : 'center'}
                        sx={{
                            maxWidth: 1200, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }}
                    >

                        <Grid container sx={containerSpacing2CSS}>

                            <Grid sm={12} xs={12}>
                                <Hcs_patient_dischrage_dues_note_comapny_seg
                                    selectData={props?.selectData}
                                    SessionUser={props?.SessionUser}
                                    onClose={() => props?.onHandleDuesClick(false, null)}
                                ></Hcs_patient_dischrage_dues_note_comapny_seg>
                            </Grid>



                            <Grid sm={12} xs={12}>

                                <Stack direction={'row'} sx={{
                                    // flex: '1 1 auto',
                                    //  columnGap: 1,
                                    display: "flex",
                                    justifyContent: 'flex-end'
                                }}>
                                    <Button
                                        color='danger'
                                        variant='soft'
                                        sx={{
                                            flexGrow: 1
                                        }}
                                        startDecorator={<CloseIcon />}
                                        onClick={() => props?.onHandleDuesClick(false, "")}
                                    >{"Close"}</Button>
                                    {/* <Button
                                    color='primary'
                                    // onClick={() => onHandleSaveBnClick}
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    startDecorator={<SaveRoundedIcon />}
                                    variant='soft'>{"Save"}</Button> */}
                                </Stack></Grid>
                        </Grid>


                    </ModalDialog>
                </ModalOverflow>
            </Modal>

        </FormProvider>

    )
}
export default React.memo(Hcs_patient_dischrage_dues_notes_popup_seg);

Hcs_patient_dischrage_dues_notes_popup_seg.displayName = 'Hcs_patient_dischrage_dues_notes_popup_seg';
