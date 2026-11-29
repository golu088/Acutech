
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { Button, Grid } from '@mui/joy';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { button2CSS } from '@acutech_appearance/customStyle';
import { toast } from 'react-toastify';
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF';
import { IMoneyReceiptFormTabDetails } from '../bms_money_receipts/Ibms_money_receipts_segment';
import * as allVs from '@acutech_utils/validationSchema';
import { IPaymentDetails } from '../bms_payment_return/bms_payment_return_section';

type AdditionalFieldType = 'RETURNAMOUNT'
export interface IPaymentReceivedDefaultValue {
    txt_return_amount?: string | number | null;
    dt_return_date_time?: string | Date;
    txt_payment_remark?: string;
}

const defaultValue: IPaymentReceivedDefaultValue = {
    txt_return_amount: null,
    dt_return_date_time: new Date(),
    txt_payment_remark: ''
};

interface IProps {
    paymentId: number
    mPaymentDetails?: IPaymentDetails
    handleOnProceedClick: (data: IPaymentReceivedDefaultValue | undefined) => void;
    payableAmount: number;
    tab_payment_details?: IMoneyReceiptFormTabDetails;
    toggle?: string
}


const BMS_payment_return_payment_entry_seg = React.forwardRef(({ paymentId, mPaymentDetails, toggle, tab_payment_details, handleOnProceedClick, payableAmount = 0 }: IProps, ref) => {
    const columns = tab_payment_details?.columns
    const formMethods = useForm<IPaymentReceivedDefaultValue>({
        // mode: "onBlur",
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        setFocus,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;


    const menuDetails = {
        isMenuLoaded: false,
        menuList: [
            { id: 1, value: '1' },
            { id: 2, value: 'context' }
        ]
    };

    const menuList = menuDetails.menuList;
    const objIndex = menuList.findIndex((x) => x.id == 2);
    menuList[objIndex] = { ...menuList[objIndex], value: 'contexts' };

    React.useEffect(() => {
        if (mPaymentDetails && paymentId > 0) {
            setFocus("txt_return_amount")
            reset({
                txt_return_amount: mPaymentDetails?.return_amount,
                dt_return_date_time: mPaymentDetails?.dt_payment_date_time ? new Date(mPaymentDetails?.dt_payment_date_time) : new Date(),
                txt_payment_remark: mPaymentDetails?.txt_remarks
            })
        } if (!mPaymentDetails) {
            reset({
                txt_return_amount: "",
                dt_return_date_time: new Date(),
                txt_payment_remark: ""
            })
        }
    }, [mPaymentDetails])

    const handleProceedClick = async () => {
        let params: IPaymentReceivedDefaultValue = {};
        let isValid: boolean = true;
        await handleSubmit(
            (param: IPaymentReceivedDefaultValue) => {
                params = param;
                isValid = true;
            },
            (param: FieldErrors<IPaymentReceivedDefaultValue>) => {
                isValid = false;
                const fieldError = Object.keys(param)[0] as unknown as IPaymentReceivedDefaultValue;
                const eProperty = fieldError as unknown as keyof FieldErrors<IPaymentReceivedDefaultValue>;
                toast.error(param[eProperty]?.message);
            }
        )();

        if (!isValid) {
            return
        }
        if ((Number(params?.txt_return_amount) > Number(mPaymentDetails?.paid_amt)) && toggle !== "reg") {
            toast.error("Return Amount Can't Greater Than Paid Amount")
            setFocus("txt_return_amount")
            return
        }
        if ((Number(params?.txt_return_amount) > Number(payableAmount)) && toggle === "reg") {
            toast.error("Return Amount Can't Greater Than Balance Amount")
            setFocus("txt_return_amount")
            return
        }
        if (Number(params?.txt_return_amount) === 0) {
            toast.error("Please Enter Valid Amount")
            setFocus("txt_return_amount")
            return
        }
        if (isValid) {
            handleOnProceedClick(params);

        }
    };

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                let isValidated = true;
                let params: IPaymentReceivedDefaultValue = defaultValue;

                await handleSubmit(
                    (params1: IPaymentReceivedDefaultValue) => {
                        params = {
                            ...params1
                        };
                    },
                    (params: FieldErrors<IPaymentReceivedDefaultValue>) => {
                        isValidated = false;
                        const fieldError = Object.keys(params)[0] as unknown as IPaymentReceivedDefaultValue;
                        const eProperty = fieldError as unknown as keyof FieldErrors<IPaymentReceivedDefaultValue>;
                        toast.error(params[eProperty]?.message);
                    }
                )();
                //  }

                return params
            },

        }));

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "RETURNAMOUNT": {
                return columns?.txt_received_amount?.column_visibility ? {
                    ...allVs[columns?.txt_received_amount?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_received_amount?.column_display_name_1,
                            columns?.txt_received_amount?.column_not_null)

                } : defaultReturn;
            }

        }
    }, [columns])
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Grid container spacing={1}>
                    <Grid xs={12}
                        sx={{
                            display: 'flex',
                            justifyContent: 'center'
                        }}
                    >
                        <FormLabelAT sx={{ fontWeight: 'bold', fontSize: '18px', color: 'teal' }}>₹ {payableAmount}</FormLabelAT>
                    </Grid>
                    <Grid xs={12}>
                        <InputRF
                            thousand_separator
                            label={columns?.txt_received_amount?.column_display_name_1} name="txt_return_amount"
                            isRequired={columns?.txt_received_amount?.column_not_null}
                            rules={fieldValidations('RETURNAMOUNT')}></InputRF>
                    </Grid>
                    {columns?.dt_received_date?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <FormLabelAT>{columns?.dt_received_date?.column_display_name_1}</FormLabelAT>
                            <DateTimePickerRF name="dt_return_date_time"
                                formControlSx={{
                                    '& .MuiInput-root': {
                                        width: '100%',
                                    }
                                }}></DateTimePickerRF>
                        </Grid>
                    )}
                    {columns?.txt_payment_remark?.column_visibility && (
                        <Grid xs={12}>
                            <TextAreaRF minRows={2} label={columns?.txt_payment_remark?.column_display_name_1} name="txt_payment_remark"></TextAreaRF>
                        </Grid>
                    )}
                    {columns?.btn_proceed?.column_visibility && (
                        <Grid xs={12}>
                            <Button
                                fullWidth
                                variant="solid"
                                color="primary"
                                size="sm"
                                onClick={() => { handleProceedClick(); }}
                                sx={{ marginTop: '15px' }}>{columns?.btn_proceed?.column_display_name_1}</Button>
                        </Grid>
                    )}
                </Grid>

            </FormProvider>
        </React.Fragment >
    );
});

export default React.memo(BMS_payment_return_payment_entry_seg);
BMS_payment_return_payment_entry_seg.displayName = "BMS_payment_return_payment_entry_seg";