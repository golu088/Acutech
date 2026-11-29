
import * as React from 'react';
import { Button, Grid, Modal, ModalDialog, ModalOverflow, Stack } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { FormProvider, useForm } from 'react-hook-form';
import { ISessionUser } from './bms_corporate_dues_report_section';
import dynamic from 'next/dynamic';
import Loader2 from '@acutech_LAYOUTS/Loader2';
interface IProps {
    onHandleDuesClick: (vOpen: boolean, vData: any) => void;
    open: boolean;
    selectData: any;
    SessionUser?: ISessionUser
}
const Bms_dues_notes_popup_detail_segment = dynamic(


    () => import("./bms_dues_notes_popup_detail_segment"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Dues Note List..." sx={{ position: 'relative' }} />,
    }
);



export interface IDuesDefault {

}

const defaultValue: IDuesDefault = {

};


const Bms_dues_notes_popup_segment = (props: IProps) => {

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

                        {/* <Grid container sx={containerSpacing2CSS}> */}
                        {props?.open && (
                            <Bms_dues_notes_popup_detail_segment
                                selectData={props?.selectData}
                                SessionUser={props?.SessionUser}
                                onClose={() => props?.onHandleDuesClick(false, null)}
                            ></Bms_dues_notes_popup_detail_segment>
                        )}




                        {/* <Grid sm={12} xs={12}>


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

                            </Stack>

                        </Grid> */}
                        {/* </Grid>s */}

                    </ModalDialog>
                </ModalOverflow>
            </Modal>

        </FormProvider>

    )
}
export default React.memo(Bms_dues_notes_popup_segment);

Bms_dues_notes_popup_segment.displayName = 'Bms_dues_notes_popup_segment';
