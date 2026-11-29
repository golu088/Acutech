"use client"
import { GetSalutationsEP } from '@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB';
import { containerSpacing2CSS, inputStartDecorator1CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import PhoneInputRF from '@acutech_lib/PhoneInputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { Grid, Option } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import * as allVs from "@acutech_utils/validationSchema";

type AddtionalFieldType = "AUTHORIZED SIGNATORY NAME" | "CONTACT #" | "EMAIL"

const defaultValue: ISponsorMasterDetailsDefault = {
    ddl_authorized_signatory_salutation_id: null,
    txt_authorized_signatory_name: '',
    txt_contact_no: {
        type: "PHONE",
        value: '',
        dialingCode: ''
    },
    txt_email: '',
}

const BMS_sponsor_master_addinfo_tab_aurthority = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)
    const columns = props?.tab_sponsor_addinfo_aurthority?.columns;
    const pSponsorData = props?.VSponsorData;
    const formMethods = useForm({
        defaultValues: defaultValue, shouldFocusError: shouldFocusErrors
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


    const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
        queryKey: ['ddl_authority_salutation'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetSalutationsEP('general', true, 5, 1)
    });

    React.useEffect(() => {
        if (props?.mauthority) {
            const vauthrai = props?.mauthority as ISponsorMasterDetailsDefault;
            reset(vauthrai)
        }
    }, [props?.mauthority])

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = { data: defaultValue, isValidated: false };
            await handleSubmit(
                (param1: ISponsorMasterDetailsDefault) => {
                    param = {
                        data: param1,
                        isValidated: true
                    }
                },
                (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return param;
        },
        clearAll: async () => {
            reset({ ...defaultValue });
        }

    }), [props.handleOnTabChange]);
    // React.useImperativeHandle(
    //     ref,
    //     () => ({
    //         getData: async (valid: boolean) => {
    //             debugger;
    //             let isValidated = true;
    //             let param;
    //             await handleSubmit(
    //                 (param1: ISponsorMasterDetailsDefault) => {
    //                     param = {
    //                         data: param1,
    //                     }
    //                     // console.log("param", param);

    //                 },

    //                 (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
    //                     setshouldFocusErrors(valid)
    //                     if (valid) {
    //                         isValidated = false
    //                         const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
    //                         const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
    //                         toast.error(param[eProperty]?.message);
    //                     }
    //                 }


    //             )();

    //             return {
    //                 param, isValidated,
    //             }
    //         },
    //         clearAll: async () => {
    //             reset({ ...defaultValue })
    //         }
    //     }), [props?.handleOnChange])


    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "AUTHORIZED SIGNATORY NAME": {
                return columns?.txt_authorized_signatory_name?.column_visibility &&
                    columns?.txt_authorized_signatory_name?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_authorized_signatory_name.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_authorized_signatory_name?.column_display_name_1,
                            columns?.txt_authorized_signatory_name?.column_not_null)
                } : defaultReturn
            }
            case "CONTACT #": {
                return columns?.txt_contact_no?.column_visibility &&
                    columns?.txt_contact_no?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_contact_no.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_contact_no?.column_display_name_1,
                            columns?.txt_contact_no?.column_not_null)
                } : defaultReturn
            }
            case "EMAIL": {
                return columns?.txt_email?.column_visibility &&
                    columns?.txt_email?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_email.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_email?.column_display_name_1,
                            columns?.txt_email?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {columns?.txt_authorized_signatory_name?.column_visibility && (
                    <Grid sm={12} md={4} xs={12}
                        sx={{ order: columns?.txt_authorized_signatory_name?.column_sequence_no }}>
                        <InputRF
                            label={columns?.txt_authorized_signatory_name?.column_display_name_1}
                            title={columns?.txt_authorized_signatory_name?.column_tool_tip ?? ''}
                            name="txt_authorized_signatory_name"
                            variant="outlined"
                            autoComplete='off'
                            // isRequired={columns?.txt_authorized_signatory_name?.column_not_null}
                            // rules={fieldValidations("AUTHORIZED SIGNATORY NAME")}
                            sx={{ padding: '0px' }}
                            startDecorator={
                                <SelectRF
                                    name="ddl_authorized_signatory_salutation_id"
                                    sx={inputStartDecorator1CSS}
                                    variant="soft"
                                    size="sm">
                                    {!isSalutationLoading && (SalutationList?.data) ? SalutationList?.data.map((data: { salutation_id: number, salutation_value: string }) =>
                                        <Option key={data?.salutation_id} value={data?.salutation_id}>{data.salutation_value}</Option>
                                    ) : null}
                                </SelectRF>
                            }>
                        </InputRF>
                    </Grid>
                )}

                {columns?.txt_contact_no?.column_visibility && (
                    <Grid sm={12} md={4} xs={12}
                        sx={{ order: columns?.txt_contact_no?.column_sequence_no }}>
                        <PhoneInputRF
                            label={columns?.txt_contact_no?.column_display_name_1}
                            title={columns?.txt_contact_no?.column_tool_tip ?? ''}
                            name="txt_contact_no"
                            variant="outlined"
                            // isRequired={columns?.txt_contact_no?.column_not_null}
                            // rules={fieldValidations("CONTACT #")}
                            autoComplete="off"
                        />
                    </Grid>
                )}

                {columns?.txt_email?.column_visibility && (
                    <Grid sm={12} md={4} xs={12}
                        sx={{ order: columns?.txt_email?.column_sequence_no }}>
                        <InputRF
                            label={columns?.txt_email?.column_display_name_1}
                            title={columns?.txt_email?.column_tool_tip ?? ''}
                            name="txt_email"
                            variant="outlined"
                            // isRequired={columns?.txt_email?.column_not_null}
                            // rules={fieldValidations("EMAIL")}
                            autoComplete='off'
                        />
                    </Grid>
                )}
            </Grid>
        </FormProvider>
    )
}
export default React.memo(BMS_sponsor_master_addinfo_tab_aurthority);
BMS_sponsor_master_addinfo_tab_aurthority.displayName = "BMS_sponsor_master_addinfo_tab_aurthority"
