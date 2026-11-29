import { button2CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import InputRF from '@acutech_lib/InputRF';
import { Button, Grid } from '@mui/joy';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { IMoneyReceiptFormTabDetails } from '../bms_money_receipts/Ibms_money_receipts_segment';
import { IChequeDefaultValue, ICreditDebitDefaultValue } from './Ibms_payment_return_payment_mode';

//Dynamic validation applied after money receipt


const defaultValue: IChequeDefaultValue = {
    txt_bank_name: '',
    txt_branch_name: '',
    txt_cheque_number: '',
    dt_cheque_date: null
};

interface IProps {
    showSaveButton?: boolean;
    buttonText?: string;
    payableAmount?: number;
    onHanldePayButtonClick?: (data: ICreditDebitDefaultValue) => void
    tab_payment_details?: IMoneyReceiptFormTabDetails
}


const BMS_payment_return_payment_mode_cheque_seg = React.forwardRef(({ tab_payment_details, showSaveButton, buttonText = 'SAVE', payableAmount, onHanldePayButtonClick }: IProps, ref) => {
    const columns = tab_payment_details?.columns
    const formMethods = useForm<IChequeDefaultValue>({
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

    React.useImperativeHandle(ref, () => ({

        getData: async () => {

            let params: IChequeDefaultValue = {};
            await handleSubmit(
                (param: IChequeDefaultValue) => {
                    params = param;
                },
                (param: FieldErrors<IChequeDefaultValue>) => {

                    const fieldError = Object.keys(param)[0] as unknown as IChequeDefaultValue;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IChequeDefaultValue>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return params;
        },
        crearAll: async () => {
            reset({ ...defaultValue });
        }

    }));

    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Grid container spacing={2}>
                    {columns?.txt_cheque_bank_name?.column_visibility && (
                        <Grid xs={12}>
                            <InputRF name="txt_bank_name" label={columns?.txt_cheque_bank_name?.column_display_name_1}></InputRF>
                        </Grid>
                    )}

                    {columns?.txt_bank_branch_name?.column_visibility && (
                        <Grid xs={12}>
                            <InputRF name="txt_branch_name" label={columns?.txt_bank_branch_name?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_cheque_number?.column_visibility && (
                        <Grid xs={12}>
                            <InputRF name="txt_cheque_number" label={columns?.txt_cheque_number?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.dt_cheque_date?.column_visibility && (
                        <Grid xs={12}>
                            <DatePickerRF
                                label={columns?.dt_cheque_date?.column_display_name_1}
                                name="dt_cheque_date"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%',
                                    }
                                }}></DatePickerRF>
                        </Grid>
                    )}
                    {showSaveButton && (
                        <Grid xs={12}>
                            <Button
                                fullWidth
                                variant="outlined"
                                color="primary"
                                size="sm"
                                // onClick={() => { handleProceedClick(); }}
                                sx={{ ...button2CSS, marginTop: '15px' }}>{buttonText} {payableAmount}</Button>
                        </Grid>

                    )}


                </Grid>

            </FormProvider>
        </React.Fragment>
    );
});

export default React.memo(BMS_payment_return_payment_mode_cheque_seg);
BMS_payment_return_payment_mode_cheque_seg.displayName = "BMS_payment_return_payment_mode_cheque_seg";