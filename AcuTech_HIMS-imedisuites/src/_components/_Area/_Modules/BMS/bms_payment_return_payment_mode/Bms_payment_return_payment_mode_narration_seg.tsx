import { toggleButton1CSS } from '@acutech_appearance/customStyle';
import { Button, Grid, Stack, Option } from '@mui/joy';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import SelectRF from '@acutech_lib/SelectRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { IMoneyReceiptFormTabDetails } from '../bms_money_receipts/Ibms_money_receipts_segment';
import { ICreditDebitDefaultValue } from './Ibms_payment_return_payment_mode';
import { GetAllBanksEP } from '@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB';
import { useQuery } from '@tanstack/react-query';

//Dynamic validation applied after money receipt
export interface INarrationDefaultValue {
    ddl_deposite_to: string | undefined
    swt_narration: boolean;
    txt_narration_description: string;
    tgl_reconcile_mode: string
}
const defaultValue: INarrationDefaultValue = {
    ddl_deposite_to: '',
    swt_narration: false,
    txt_narration_description: "",
    tgl_reconcile_mode: "Auto"
};

interface IProps {
    sectionProperty?: {
        isNewLoading: boolean;
        isSavingLoading: boolean;
        sectionKey: string;
    }
    handleOnSave?: () => Promise<void>
    receiveDetail?: number;
    showSaveButton?: boolean;
    buttonText?: string;
    payableAmount?: number;
    onHanldePayButtonClick?: (data: ICreditDebitDefaultValue) => void
    tab_payment_details?: IMoneyReceiptFormTabDetails
    toggle?: string
}


const Bms_payment_return_payment_mode_narration_seg = React.forwardRef(({ sectionProperty, handleOnSave, toggle, tab_payment_details, receiveDetail, showSaveButton, buttonText = 'SAVE', payableAmount, onHanldePayButtonClick }: IProps, ref) => {
    const columns = tab_payment_details?.columns
    const formMethods = useForm<INarrationDefaultValue>({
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

            let params: INarrationDefaultValue = {
                ddl_deposite_to: undefined,
                swt_narration: false,
                txt_narration_description: '',
                tgl_reconcile_mode: 'Auto'
            };
            await handleSubmit(
                (param: INarrationDefaultValue) => {
                    params = param;
                },
                (param: FieldErrors<INarrationDefaultValue>) => {

                    const fieldError = Object.keys(param)[0] as unknown as INarrationDefaultValue;
                    const eProperty = fieldError as unknown as keyof FieldErrors<INarrationDefaultValue>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return params;
        },
        crearAll: async () => {
            reset({ ...defaultValue });
        }

    }));

    // const [selectedValue, setSelectedValue] = React.useState('Auto');
    const selectedValue = watch("tgl_reconcile_mode")
    // ((event: React.MouseEvent<HTMLElement>, value: string | string[] | null) => void) | undefined
    // const handleChange = (event: React.MouseEvent<HTMLElement>, newValue: string | string[] | null) => {
    //     // if (newValue !== null) {
    //     setSelectedValue(newValue);
    //     // }
    // };
    const { data: GetAllBanks } = useQuery({
        queryKey: ['AllbankKey'],
        queryFn: async () => {
            return await GetAllBanksEP(0, true, 5, 1, JSON.stringify({ "used_for": "BILL", "account_type": "cashless" }))
        },
    })
    console.log("GetAllBanks", GetAllBanks);
    const narrationWatch = watch('swt_narration')
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Grid container spacing={1}>
                    {columns?.ddl_deposite_to?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <SelectRF name="ddl_deposite_to" label={columns?.ddl_deposite_to?.column_display_name_1}>
                                {GetAllBanks?.data?.map((bank: { account_lists: { bank_account_id: number; account_number: string | number }[]; bank_name: string }, index: number) => (
                                    bank?.account_lists?.map((account: { bank_account_id: number | null; account_number: string | number }, subIndex: number) => (
                                        <Option
                                            key={`${index}-${subIndex}`}
                                            value={account?.bank_account_id} >
                                            {bank.bank_name} - {account.account_number}
                                        </Option>
                                    ))
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.swt_narration?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <Stack direction={'row'} gap={1}>
                                <FormLabelAT sx={{ display: "flex", justifyContent: "center" }}>{columns?.swt_narration?.column_display_name_1}</FormLabelAT>
                                <SwitchRF name="swt_narration" size='sm'></SwitchRF>
                            </Stack>
                        </Grid>
                    )}
                    {(columns?.txt_narration_des?.column_visibility && narrationWatch) && (
                        <Grid xs={12} sm={12} md={12}>
                            <TextAreaRF name="txt_narration_description" label={columns?.txt_narration_des?.column_display_name_1}></TextAreaRF>
                        </Grid>
                    )}
                    {/* 1)Authorized Bill Amt                                                         deposit to cash me add karna hai column patient details ka
                    2)TDS: Input {ddl in startdecorator me rupee , % icon)
                    3)Actual Received / Disallow [inputRF]
                    4)Tax On TDS % / Amount	 txt(startdecorator me ddl )(jb % choose karte hai to tax input se ddl bn jayega) */}


                    {columns?.tgl_reconcile_mode?.column_visibility && (
                        <Grid xs={12} md={12} sm={12}>
                            <ToggleButtonGroupRF
                                name="tgl_reconcile_mode"
                                label={columns?.tgl_reconcile_mode?.column_display_name_1}
                                variant="soft"
                                color="primary"
                                sx={{ width: "100%" }}
                                value={selectedValue}
                                onChange={(
                                    event: React.MouseEvent<HTMLElement, MouseEvent>,
                                    newValue: string | string[] | null
                                ) => {
                                    if (newValue !== null) {
                                        setValue("tgl_reconcile_mode", String(newValue));
                                    } else {
                                        setValue("tgl_reconcile_mode", '');
                                    }
                                }}
                            >
                                {columns?.btn_auto?.column_visibility && (
                                    <Button
                                        size="sm"
                                        sx={{
                                            ...toggleButton1CSS,
                                            fontSize: '11px',
                                            flex: 1,
                                            minWidth: 0
                                        }}
                                        value="Auto"
                                    >
                                        {columns?.btn_auto?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_custom?.column_visibility && (
                                    <Button
                                        size="sm"
                                        sx={{
                                            ...toggleButton1CSS,
                                            fontSize: '11px',
                                            flex: 1,
                                            minWidth: 0
                                        }}
                                        value="Custom"
                                    >
                                        {columns?.btn_custom?.column_display_name_1}
                                    </Button>
                                )}
                            </ToggleButtonGroupRF>
                        </Grid>
                    )}
                    {columns?.btn_pay?.column_visibility && (
                        <Grid xs={12}>
                            <Button
                                fullWidth
                                variant="solid"
                                color="primary"
                                size="sm"
                                onClick={handleOnSave}
                            // startDecorator='Pay'
                            // endDecorator={receiveDetail}
                            >
                                {sectionProperty?.isSavingLoading ? "paying..." : `${columns?.btn_pay?.column_display_name_1} ${receiveDetail}`}
                            </Button>
                        </Grid>
                    )}
                </Grid>

            </FormProvider>
        </React.Fragment>
    );
});

export default React.memo(Bms_payment_return_payment_mode_narration_seg);
Bms_payment_return_payment_mode_narration_seg.displayName = "Bms_payment_return_payment_mode_narration_seg";