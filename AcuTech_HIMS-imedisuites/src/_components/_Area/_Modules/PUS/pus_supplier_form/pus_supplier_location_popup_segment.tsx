
'use client'
import * as React from 'react';
import { Button, Stack, Modal, ModalDialog, DialogTitle } from '@mui/joy';
import { useSupplierSection } from './pus_supplier_form_section_store';
import { v4 as uuidv4 } from "uuid";
import InputRF from '@acutech_lib/InputRF';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import * as allVs from '@acutech_utils/validationSchema'
import { ISupplierFormColumnDetails } from './ISupplier_from_section';
type AdditionalFieldType = 'txt_location'
interface IProp {
    columns: ISupplierFormColumnDetails | undefined;
    handleOnLocationTabChange: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<void>
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    open: boolean,
}
interface ISubmit {
    txt_location: string
}
const initValues: ISubmit = {
    txt_location: ''
}

const Pus_supplier_location_popup_segment = (
    {
        ref,
        ...props
    }: IProp & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const supplierSectionStore = useSupplierSection();
    //const [newLocation, setNewLocation] = React.useState('')
    const columns = props?.columns
    console.log("columns??", columns);

    const timer1Ref: React.MutableRefObject<NodeJS.Timeout | null> = React.useRef(null);
    const open = props?.open
    const setOpen = props?.setOpen
    const formMethods = useForm({
        defaultValues: initValues
    });
    const [isPending, startTransition] = React.useTransition();
    const [segmentProperties, setSegmentProperty] = React.useState({
        isLoading: true,
        isSubmitting: false
    })
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        setFocus,
        register,
        setValue,
        formState: { isValid: fromIsValid },
        trigger
    } = formMethods;

    const addNewLocation: SubmitHandler<ISubmit> = async () => {
        setSegmentProperty((prev) => ({ ...prev, isSubmitting: true }));

        startTransition(() => {
            const myAsync = async () => {
                const vValues = getValues()
                const locations = supplierSectionStore.getlocationList(); // Assuming this method exists
                console.log('locationslocations', locations);
                const sequence_no = locations.length;
                // locations.forEach((loc, index) => {
                console.log('Index>>>>', sequence_no);
                // });
                if (vValues.txt_location && vValues.txt_location.charAt(0) !== ' ') {

                    const vLocLength = await supplierSectionStore.add_supplier_location_list(0, {
                        reference_id: uuidv4(),
                        txt_location_name: vValues.txt_location,
                        supplier_location_id: 0,
                        sequence_no: sequence_no
                    })
                    setSegmentProperty((prev) => ({ ...prev, isSubmitting: false }));
                    if (props.handleOnLocationTabChange) {
                        props.handleOnLocationTabChange(null, vLocLength - 1)
                    }
                }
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
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "txt_location": {
                return columns?.txt_location?.column_visibility ? {
                    ...allVs[columns?.txt_location?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_location?.column_display_name_1,
                            columns?.txt_location?.column_not_null)
                } : defaultReturn;
            }
        }
    }, [])
    return (
        <FormProvider {...formMethods}>
            <Modal open={open} onClose={() => setOpen(false)} disableRestoreFocus>
                <ModalDialog>
                    <DialogTitle>Enter Your Location</DialogTitle>
                    <form onSubmit={handleSubmit(addNewLocation)}>
                        <Stack spacing={2}>
                            <InputRF name='txt_location' autoFocus label={columns?.txt_location?.column_display_name_1}
                                rules={fieldValidations("txt_location")}
                                isRequired={props?.columns?.txt_location?.column_not_null}
                                autoComplete="off" />
                            <Button type="submit" loading={isPending || segmentProperties.isSubmitting}  >Submit</Button>
                        </Stack>
                    </form>

                </ModalDialog>
            </Modal>
        </FormProvider >

    )
}

export default React.memo(Pus_supplier_location_popup_segment);
Pus_supplier_location_popup_segment.displayName = 'Pus_supplier_location_popup_segment';
