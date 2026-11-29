'use client';
import * as React from "react";
import { Grid, Option } from '@mui/joy';
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputRF from "@acutech_lib/InputRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { IReferredByMasterTabDetails } from "./Isym_referred_by_master_sec";
import * as allVs from '@acutech_utils/validationSchema'
type AdditionalFieldType = 'CONTACTNAME' | 'DESIGNATION' | 'CELLPHONENO' | 'ALTERNATECELLNO' | 'EMAILID'
export interface IReferredByMasterContact {
    txt_contact_name?: string | undefined;
    ddl_designation?: string | undefined;
    txt_cell_phone_no?: IPhoneInput;
    txt_alternative_cell_no?: IPhoneInput;
    txt_email_id?: string | undefined;
}
const initValues: IReferredByMasterContact = {
    txt_contact_name: "",
    ddl_designation: "",
    txt_cell_phone_no: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_alternative_cell_no: {
        "dialingCode": "+91",
        "value": "",
        "type": "PHONE"
    },
    txt_email_id: '',

}
interface IProps {
    tab_referred_by_contact?: IReferredByMasterTabDetails | undefined
}
const SYM_referred_by_master_contact_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const tab_referred_by_contact = props?.tab_referred_by_contact;
    const columns = tab_referred_by_contact?.columns;
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initValues;
            await handleSubmit(
                (param1: IReferredByMasterContact) => {
                    param = param1
                },
                (param: FieldErrors<IReferredByMasterContact>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IReferredByMasterContact;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IReferredByMasterContact>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            reset({ ...initValues });
        }

    }), []);
    const {
        isLoading: isdesignationsLoading,
        error: designationsError,
        data: designationsList,
        isFetching: isdesignationsFetching,
    } = useQuery({
        queryKey: ["DESIGNATIONS"],

        queryFn: async () => {
            return await GetCommonValuesEP("DESIGNATIONS", true);
        },
    });
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "CONTACTNAME": {
                return columns?.txt_contact_name?.column_visibility ? {
                    ...allVs[columns?.txt_contact_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_contact_name?.column_display_name_1,
                            columns?.txt_contact_name?.column_not_null)

                } : defaultReturn;
            }
            case 'DESIGNATION': {
                return columns?.ddl_designation?.column_visibility ? {
                    ...allVs[columns?.ddl_designation?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_designation?.column_display_name_1,
                            columns?.ddl_designation?.column_not_null)
                } : defaultReturn;
            }
            case 'CELLPHONENO': {
                return columns?.txt_cell_phone_no?.column_visibility ? {
                    ...allVs[columns?.txt_cell_phone_no?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_cell_phone_no?.column_display_name_1,
                            columns?.txt_cell_phone_no?.column_not_null)
                } : defaultReturn;
            }
            case 'ALTERNATECELLNO': {
                return columns?.txt_alternative_cell_no?.column_visibility ? {
                    ...allVs[columns?.txt_alternative_cell_no?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_alternative_cell_no?.column_display_name_1,
                            columns?.txt_alternative_cell_no?.column_not_null)

                } : defaultReturn;
            }
            case 'EMAILID': {
                return columns?.txt_email_id?.column_visibility ? {
                    ...allVs[columns?.txt_email_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_email_id?.column_display_name_1,
                            columns?.txt_email_id?.column_not_null)


                } : defaultReturn
            }
        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_referred_by_contact?.tab_display_name_1}
                subtitle={tab_referred_by_contact?.tab_display_name_2}>
                <Grid container sx={containerSpacing2CSS} sm={12}>
                    {columns?.txt_contact_name?.column_visibility && (
                        <Grid sm={4} xs={12}>
                            <InputRF name="txt_contact_name" label={columns?.txt_contact_name?.column_display_name_1}
                                rules={fieldValidations('CONTACTNAME')}
                                isRequired={columns?.txt_contact_name?.column_not_null}
                                title={`${columns?.txt_contact_name?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_designation?.column_visibility && (
                        <Grid sm={4} xs={12}>
                            <SelectRF name="ddl_designation" label={columns?.ddl_designation?.column_display_name_1}
                                title={`${columns?.ddl_designation?.column_tool_tip}`}>
                                {!isdesignationsLoading &&
                                    (designationsList != undefined || designationsList != null)
                                    ? designationsList?.data?.map((data: { Designation_id: number, Designation_name: string | undefined }) => (
                                        <Option key={data.Designation_id} value={data.Designation_id}>
                                            {data.Designation_name}
                                        </Option>
                                    ))
                                    : null}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_cell_phone_no?.column_visibility && (
                        <Grid sm={4} xs={12}>
                            <PhoneInputRF name="txt_cell_phone_no" label={columns?.txt_cell_phone_no?.column_display_name_1}
                                rules={fieldValidations('CELLPHONENO')}
                                isRequired={columns?.txt_cell_phone_no?.column_not_null}
                                title={`${columns?.txt_cell_phone_no?.column_tool_tip}`}>
                            </PhoneInputRF>
                        </Grid>
                    )}
                    {columns?.txt_alternative_cell_no?.column_visibility && (
                        <Grid sm={4.5} xs={12}>
                            <PhoneInputRF name="txt_alternative_cell_no" label={columns?.txt_alternative_cell_no?.column_display_name_1}
                                rules={fieldValidations('ALTERNATECELLNO')}
                                isRequired={columns?.txt_alternative_cell_no?.column_not_null}
                                title={`${columns?.txt_alternative_cell_no?.column_tool_tip}`}>
                            </PhoneInputRF>
                        </Grid>
                    )}
                    {columns?.txt_email_id?.column_visibility && (
                        <Grid sm={4} xs={12}>
                            <InputRF name="txt_email_id" label={columns?.txt_email_id?.column_display_name_1}
                                title={`${columns?.txt_email_id?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>
        </FormProvider>

    );
};

export default React.memo(SYM_referred_by_master_contact_details_segment);
SYM_referred_by_master_contact_details_segment.displayName = "SYM_referred_by_master_contact_details_segment"
