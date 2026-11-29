import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { Grid, Stack, Option } from '@mui/joy';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { SVG_Referrals } from '../../../_Svgs/CustomSvg';
import { IReferralToFormTabDetails } from './ISym_referral_to_sec';
import * as allVs from '@acutech_utils/validationSchema';
type referralToFieldType =
    | "REFERRALTYPE"
    | "REFERRALCODE"
    | "REFERRALNAME"
    | "CATEGORY"
    | "HOUSETYPE"
    | "ADDRESS"
    | "DEFAULT"
    | "STATUS"
    ;
export interface IRreferralToDefault {
    referral_to_id: number | null;
    ddl_referral_type: string | null,
    txt_referral_name: string,
    txt_referral_code: string,
    ddl_category: string,
    ddl_house_type: string,
    swt_default: boolean,
    swt_status: boolean,
}
const initValues: IRreferralToDefault = {
    referral_to_id: 0,
    ddl_referral_type: "",
    txt_referral_name: "",
    txt_referral_code: "",
    ddl_category: "",
    ddl_house_type: "",
    swt_default: true,
    swt_status: true,
}
interface IProps {
    referral_to_id: number | null
    tab_referral_to?: IReferralToFormTabDetails | undefined
}
const Sym_referral_to_seg = React.forwardRef((props: IProps, ref) => {
    const tab_referral_to = props?.tab_referral_to
    const columns = tab_referral_to?.columns
    const formMethods = useForm<IRreferralToDefault>({
        defaultValues: initValues,
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
    } = formMethods;
    let referralList = [
        {
            "referral_to_id": 1,
            "name": "VIVEKANAND LAB",
            "code": "VIVEK",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 2,
            "name": "Outsource Lab",
            "code": "OUT",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 3,
            "name": "AMRI",
            "code": "AMRI",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 4,
            "name": "APOLLO HOSPITAL",
            "code": "APOLLO",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 5,
            "name": "ASISH HISTO PATHOLOGY",
            "code": "ASISH",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 6,
            "name": "ASTHA DIAGNOSTIC AND RESEARCH CENTRE",
            "code": "ASTHA",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 7,
            "name": "VIVEKANAND LAB",
            "code": "VIVEK",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 8,
            "name": "Outsource Lab",
            "code": "OUT",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 9,
            "name": "AMRI",
            "code": "AMRI",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 10,
            "name": "APOLLO HOSPITAL",
            "code": "APOLLO",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 11,
            "name": "ASISH HISTO PATHOLOGY",
            "code": "ASISH",
            "status": true,
            "type": "LAB"
        },
        {
            "referral_to_id": 12,
            "name": "ASTHA DIAGNOSTIC AND RESEARCH CENTRE",
            "code": "ASTHA",
            "status": true,
            "type": "LAB"
        }
    ]

    React.useEffect(() => {
        const vIndex = referralList?.findIndex((x) => x.referral_to_id === props?.referral_to_id)
        const vData = referralList[vIndex]
        reset({
            referral_to_id: vData?.referral_to_id,
            ddl_referral_type: vData?.type,
            txt_referral_name: vData?.name,
            txt_referral_code: vData?.code,
            swt_status: vData?.status,
        })
    }, [props?.referral_to_id])
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                var param = {};
                let isValidated = false
                await handleSubmit(
                    (param1: IRreferralToDefault) => {
                        param = param1
                    },
                    (param: FieldErrors<IRreferralToDefault>) => {
                        const fieldError = Object.keys(param)[0] as unknown as IRreferralToDefault;
                        const eProperty = fieldError as unknown as keyof FieldErrors<IRreferralToDefault>;
                        isValidated = true;
                        toast.error(param[eProperty]?.message);
                    }
                )();
                return { isValidated, param };
            },
            clearAll: async () => {
                reset({ ...initValues })
            }
        }),
        []
    );

    const fieldValidations = React.useCallback((Flag: referralToFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "REFERRALTYPE": {
                return columns?.ddl_referral_type?.column_visibility ? {
                    ...allVs[columns?.ddl_referral_type?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_referral_type?.column_display_name_1,
                            columns?.ddl_referral_type?.column_not_null)

                } : defaultReturn;
            }
            case 'REFERRALCODE': {
                return columns?.txt_referral_code?.column_visibility ? {
                    ...allVs[columns?.txt_referral_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referral_code?.column_display_name_1,
                            columns?.txt_referral_code?.column_not_null)
                } : defaultReturn;
            }
            case 'REFERRALNAME': {
                return columns?.txt_referral_name?.column_visibility ? {
                    ...allVs[columns?.txt_referral_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referral_name?.column_display_name_1,
                            columns?.txt_referral_name?.column_not_null)
                } : defaultReturn;
            }
            case 'CATEGORY': {
                return columns?.ddl_category?.column_visibility ? {
                    ...allVs[columns?.ddl_category?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_category?.column_display_name_1,
                            columns?.ddl_category?.column_not_null)

                } : defaultReturn;
            }
            case 'HOUSETYPE': {
                return columns?.ddl_house_type?.column_visibility ? {
                    ...allVs[columns?.ddl_house_type?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_house_type?.column_display_name_1,
                            columns?.ddl_house_type?.column_not_null)


                }
                    : defaultReturn
            }

            case 'DEFAULT': {
                return columns?.swt_default?.column_visibility ? {
                    ...allVs[columns?.swt_default?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_default?.column_display_name_1,
                            columns?.swt_default?.column_not_null)


                }
                    : defaultReturn
            }
            case 'STATUS': {
                return columns?.swt_status?.column_visibility ? {
                    ...allVs[columns?.swt_status?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_status?.column_display_name_1,
                            columns?.swt_status?.column_not_null)


                }
                    : defaultReturn
            }
        }
    }, [columns])

    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={
                    <SVG_Referrals fontColor="#077263" />
                }
                title={tab_referral_to?.tab_display_name_1}>

                <Grid xs={12} sm={12} container sx={containerSpacing2CSS}>
                    {columns?.ddl_referral_type?.column_visibility && (
                        <Grid sm={3} xs={12} order={columns?.ddl_referral_type?.column_sequence_no}>
                            <SelectRF name='ddl_referral_type'
                                rules={fieldValidations('REFERRALTYPE')}
                                isRequired={columns?.ddl_referral_type?.column_not_null}
                                label={columns?.ddl_referral_type?.column_display_name_1}
                                title={`${columns?.ddl_referral_type?.column_tool_tip}`} >
                                <Option value="LAB">LAB</Option>
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_referral_code?.column_visibility && (
                        <Grid sm={3} xs={12} order={columns?.txt_referral_code?.column_sequence_no}>
                            <InputRF
                                rules={fieldValidations('REFERRALCODE')}
                                isRequired={columns?.txt_referral_code?.column_not_null}
                                title={`${columns?.txt_referral_code?.column_tool_tip}`}
                                name='txt_referral_code' label={columns?.txt_referral_code?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_referral_name?.column_visibility && (
                        <Grid sm={3} xs={12} order={columns?.txt_referral_name?.column_sequence_no}>
                            <InputRF
                                rules={fieldValidations('REFERRALNAME')}
                                isRequired={columns?.txt_referral_name?.column_not_null}
                                title={`${columns?.txt_referral_name?.column_tool_tip}`}
                                name='txt_referral_name' label={columns?.txt_referral_name?.column_display_name_1}></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_category?.column_visibility && (
                        <Grid sm={3} xs={12} order={columns?.ddl_category?.column_sequence_no}>
                            <SelectRF name='ddl_category' label={columns?.ddl_category?.column_display_name_1}
                                //  rules={fieldValidations('CATEGORY')}
                                //  isRequired={columns?.ddl_category?.column_not_null}
                                title={`${columns?.ddl_category?.column_tool_tip}`}>
                                <Option value="Private">Private</Option>
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_house_type?.column_visibility && (
                        <Grid sm={3} xs={12} order={columns?.ddl_house_type?.column_sequence_no}>
                            <SelectRF name='ddl_house_type' label={columns?.ddl_house_type?.column_display_name_1}
                                title={`${columns?.ddl_house_type?.column_tool_tip}`}></SelectRF>
                        </Grid>
                    )}

                    {columns?.swt_default?.column_visibility && (
                        <Grid sm={2} xs={12} md={2} order={columns?.swt_default?.column_sequence_no}>
                            <Stack direction={"column"} sx={{ display: "flex" }} >
                                <FormLabelAT>{columns?.swt_default?.column_display_name_1}</FormLabelAT>
                                <SwitchRF
                                    title={`${columns?.swt_default?.column_tool_tip}`}
                                    sx={{ display: "flex", alignSelf: "start" }}
                                    size="sm"
                                    name="swt_default"
                                />
                            </Stack>
                        </Grid>
                    )}
                    {columns?.swt_status?.column_visibility && (
                        <Grid sm={2} xs={12} md={2} order={columns?.swt_status?.column_sequence_no}>
                            <Stack direction={"column"} sx={{ display: "flex" }} >
                                <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                <SwitchRF
                                    title={`${columns?.swt_status?.column_tool_tip}`}
                                    sx={{ display: "flex", alignSelf: "start" }}
                                    size="sm"
                                    name="swt_status"
                                    startDecorator={columns?.swt_status?.column_display_name_3}
                                    endDecorator={columns?.swt_status?.column_display_name_2}
                                />
                            </Stack>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>
        </FormProvider>

    )
})
export default React.memo(Sym_referral_to_seg);
Sym_referral_to_seg.displayName = "Sym_referral_to_seg"