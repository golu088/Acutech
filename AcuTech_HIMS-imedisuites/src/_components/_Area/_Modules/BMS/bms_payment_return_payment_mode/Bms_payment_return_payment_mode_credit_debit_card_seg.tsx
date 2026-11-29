import { button2CSS, containerSpacing2CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import InputRF from '@acutech_lib/InputRF';
import { Button, Grid } from '@mui/joy';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { IMoneyReceiptFormTabDetails } from '../bms_money_receipts/Ibms_money_receipts_segment';
import { ICreditDebitDefaultValue } from './Ibms_payment_return_payment_mode';

//Dynamic validation applied after money receipt


const defaultValue: ICreditDebitDefaultValue = {
    txt_bank_name: '',
    txt_transaction_number: '',
    txt_card_number: undefined,
    dt_expiry_date: null
};

interface IProps {
    showSaveButton?: boolean;
    buttonText?: string;
    payableAmount?: number;
    onHanldePayButtonClick?: (data: ICreditDebitDefaultValue) => void
    tab_payment_details?: IMoneyReceiptFormTabDetails
}

const Bms_payment_return_payment_mode_credit_debit_card_seg =
    React.forwardRef(({ tab_payment_details, showSaveButton, buttonText = 'SAVE', payableAmount, onHanldePayButtonClick }: IProps, ref) => {
        const columns = tab_payment_details?.columns
        const formMethods = useForm<ICreditDebitDefaultValue>({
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
                return await getData();
            },
            crearAll: async () => {
                reset({ ...defaultValue });
            }

        }));

        const onHandlePayClick = async () => {
            const formData = await getData();
            onHanldePayButtonClick && onHanldePayButtonClick(formData);
        }

        const getData = async () => {
            let params: ICreditDebitDefaultValue = {};
            await handleSubmit(
                (param: ICreditDebitDefaultValue) => {
                    params = param;
                },
                (param: FieldErrors<ICreditDebitDefaultValue>) => {

                    const fieldError = Object.keys(param)[0] as unknown as ICreditDebitDefaultValue;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ICreditDebitDefaultValue>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return params;

        }

        return (
            <FormProvider {...formMethods}>
                <Grid container sx={containerSpacing2CSS}>
                    {columns?.txt_bank_name?.column_visibility && (
                        <Grid xs={12}>
                            <InputRF name="txt_bank_name" label={columns?.txt_bank_name?.column_display_name_1}></InputRF>
                        </Grid>
                    )}

                    {columns?.txt_transaction_number?.column_visibility && (
                        <Grid xs={12}>
                            <InputRF name="txt_transaction_number" label={columns?.txt_transaction_number?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_card_number?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <InputRF name="txt_card_number" label={columns?.txt_card_number?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.dt_expiry_date?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <DatePickerRF
                                label={columns?.dt_expiry_date?.column_display_name_1}
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%',
                                    }

                                }}
                                format={'MM/yyyy'}
                                name="dt_expiry_date"></DatePickerRF>
                        </Grid>
                    )}
                    {showSaveButton && (
                        <Grid xs={12}>
                            <Button
                                fullWidth
                                variant="outlined"
                                color="primary"
                                size="sm"
                                onClick={() => { onHandlePayClick(); }}
                                sx={{ ...button2CSS, marginTop: '15px' }}>{buttonText} {payableAmount}</Button>
                        </Grid>
                    )}
                </Grid>

            </FormProvider>
        );
    });

export default React.memo(Bms_payment_return_payment_mode_credit_debit_card_seg);
Bms_payment_return_payment_mode_credit_debit_card_seg.displayName = "Bms_payment_return_payment_mode_credit_debit_card_seg";