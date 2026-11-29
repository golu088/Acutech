
"use client"
import { Grid, Tooltip, Typography } from '@mui/joy';
import React from 'react';
// import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from './Ifms_account_combinations_section';
import { useForm } from 'react-hook-form';
// import { GetAccountCombinationsEP } from '@acutech_WEP_GLOBAL/FMS/fms_account_combinationsWEB/fms_account_combinationsWEB';
import { IAccountCombinationDetailsDefault, IAccountCombinationTabDetails } from '@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Fds_patient_registration_details_segment2 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2';
import InputRF from '@acutech_lib/InputRF';
import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { IMoneyReceiptAdjustmentFormTabDetails } from './Ibms_money_receipt_adjustment';
import PaymentSharpIcon from '@mui/icons-material/PaymentSharp';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import Image from 'next/image';
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment';
interface IDefault {
    txt_search_key: string
    ddl_bill_item_departement: number | null
}

const defaultValue: IDefault = {
    txt_search_key: '',
    ddl_bill_item_departement: null
}

interface IProps {
    tab_money_receipt_adjustment_patient_bill_settlement: IMoneyReceiptAdjustmentFormTabDetails | undefined
    flag?: string
    search?: string
    tab_account_combination_details?: IAccountCombinationTabDetails | undefined;
    accountComSelectedData?: (flag?: string, data?: IAccountCombinationDetailsDefault | undefined) => void

}

const Bms_money_receipt_adjustment_patient_bill_settlement_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_money_receipt_adjustment_patient_bill_settlement = props?.tab_money_receipt_adjustment_patient_bill_settlement
    const columns = tab_money_receipt_adjustment_patient_bill_settlement?.columns
    const formMethods = useForm<IDefault>({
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
    const [patientDetail, setPatientsDetail] = React.useState<IPatientRegDetailsTem1>();

    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientRegDetailsTem1) => {
        await setPatientsDetail(vPatientData)
    }, [])

    return (
        <LayoutSet1 title={tab_money_receipt_adjustment_patient_bill_settlement?.tab_display_name_1}
            widgetIcon={<PaymentSharpIcon sx={{ color: '#007475' }}></PaymentSharpIcon>}>
            <Grid container sx={containerSpacing1CSS}>
                <Grid sm={12} xs={12}>
                    {/* <LayoutSet1 title="Patient Details"> */}
                    <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                        title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                        subtitle={
                            <>
                                <Typography>
                                    {patientDetail?.registration_number && (
                                        <Tooltip arrow title={"Registration Number"}>
                                            <span>{patientDetail?.registration_number}</span>
                                        </Tooltip>
                                    )}
                                    {patientDetail?.registration_date && (
                                        <>
                                            {" | "}
                                            <Tooltip arrow title={"Registration Date"}>
                                                <span>{patientDetail?.registration_date}</span>
                                            </Tooltip>
                                        </>
                                    )}
                                    {patientDetail?.billing_number && (
                                        <>
                                            {" | "}
                                            <Tooltip arrow title={"Billing Number"}>
                                                <span>{patientDetail?.billing_number}</span>
                                            </Tooltip>
                                        </>
                                    )}
                                </Typography>

                            </>
                        }
                        widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                            <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                    >
                        <Fds_patient_registration_details_segment2
                            handleGetpatientDetail={handleGetpatientDetail}
                            patient_id={2101}
                            isAddressSectionVisible={false}
                        ></Fds_patient_registration_details_segment2>
                    </LayoutSet2>

                </Grid>
                {columns?.dt_patient_bill_date?.column_visibility && (
                    <Grid sm={6} xs={12}>
                        <DatePickerRF name="dt_bill_date" label="Bill Date"
                            formControlSx={{
                                '& .MuiInput-root': {
                                    width: '100%',
                                }

                            }}>
                        </DatePickerRF>
                    </Grid>
                )}
                {columns?.txt_patient_amount_to_be_adjust?.column_visibility && (
                    <Grid sm={6} xs={12}>
                        <InputRF name="txt_amount_to_be_adjust" label="Amount to be Adjust	">
                        </InputRF>
                    </Grid>
                )}
                {columns?.txt_patient_bill_no?.column_visibility && (
                    <Grid sm={6} xs={12}>
                        <InputRF name="txt_bill_no" label="Bill No	" disabled>
                        </InputRF>
                    </Grid>
                )}

            </Grid>
        </LayoutSet1>
    )
}
export default React.memo(Bms_money_receipt_adjustment_patient_bill_settlement_sgm);
Bms_money_receipt_adjustment_patient_bill_settlement_sgm.displayName = "Bms_money_receipt_adjustment_patient_bill_settlement_sgm"