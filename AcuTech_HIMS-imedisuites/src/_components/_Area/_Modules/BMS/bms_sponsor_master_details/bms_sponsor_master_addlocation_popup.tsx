"use client"
import * as React from 'react';
import { v4 as uuidv4 } from "uuid";
import { useSponsorSection } from './bms_sponsor_master_section_store';
import { Button, DialogTitle, Modal, ModalDialog, Stack } from '@mui/joy';
import InputRF from '@acutech_lib/InputRF';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import LayoutSet1 from '@acutech_LAYOUTS/LayoutSet1';
interface IProps {
    handleOnLocationTabChange: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<void>
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    open: boolean,
    pIndex: number,
}
interface ISubmit {
    txt_location: string;
}
const initValues = {
    txt_location: ''
}
const BMS_sponsor_master_addlocation_popup = (props: IProps) => {
    const sponsorSectionstore = useSponsorSection();
    const timer1Ref = React.useRef<NodeJS.Timeout | null>(null);
    const open = props?.open;
    const setOpen = props?.setOpen;
    const pIndex = props?.pIndex;
    // console.log("pIndex", props?.pIndex);

    const formMethods = useForm({
        defaultValues: initValues,
    });
    const [isPending, startTransition] = React.useTransition();
    const [segmentProperties, setsegmentProperties] = React.useState({
        isLoading: true,
        isSubmitting: false
    })
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        setFocus,

        formState: { isValid: fromIsValid },
    } = formMethods;

    const addNewLocation: SubmitHandler<ISubmit> = async () => {
        setsegmentProperties((prev) => ({ ...prev, isSubmitting: true }))

        startTransition(() => {

            const myAsync = async () => {

                const vValues = getValues()
                const locations = sponsorSectionstore.getjson_bms_sponsor_location_list();
                console.log('locationslocations', locations);
                const sequence_no = locations.length;
                if (vValues.txt_location && vValues.txt_location.charAt(0) !== " ") {
                    // if (vValues.txt_location) {
                    const vLocLength = await sponsorSectionstore.add_bms_sponsor_location_list(0, {
                        reference_id: uuidv4(),
                        txt_location: vValues.txt_location,
                        sponsor_location_id: 0,
                        sequence_no: sequence_no,
                    })
                    setsegmentProperties((prev) => ({ ...prev, isSubmitting: false }))
                    if (props.handleOnLocationTabChange) {
                        props.handleOnLocationTabChange(null, vLocLength - 1)
                    }
                }
                // }
            }


            timer1Ref.current = setTimeout(() => {

                myAsync();
                if (timer1Ref.current) {
                    clearTimeout(timer1Ref.current)
                }
            }, 1);
        })
        setOpen(false);


    };
    return (
        <FormProvider {...formMethods}>
            <Modal open={open} onClose={() => setOpen(false)} disableRestoreFocus>
                <ModalDialog sx={{
                    maxWidth: 300, width: '100%', ":root": {
                        "--Card-padding": "0px",
                    }
                }}>
                    <LayoutSet1
                        title="Enter Your Location"

                        sx={{
                            borderRadius: "16px",
                            margin: 0,
                            boxShadow: "none",
                            borderColor: "divider",
                        }}
                    >
                        {/* <DialogTitle>Enter Your Location</DialogTitle> */}
                        <form onSubmit={handleSubmit(addNewLocation)}>
                            <Stack spacing={2}>

                                <InputRF name='txt_location' autoFocus label="location Name"
                                    autoComplete="off" />
                                <Button type="submit" loading={isPending || segmentProperties.isSubmitting} >Submit</Button>
                            </Stack>
                        </form>
                    </LayoutSet1>
                </ModalDialog>
            </Modal>
        </FormProvider>
    )
}
export default React.memo(BMS_sponsor_master_addlocation_popup);
BMS_sponsor_master_addlocation_popup.displayName = "BMS_sponsor_master_addlocation_popup"