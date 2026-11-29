'use client';
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Stack, Option } from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import ScaleIcon from '@mui/icons-material/Scale';
import * as allVs from '@acutech_utils/validationSchema'
import { IUomConversionMasterTabDetails } from "./Isym_uom_conversion_master_sec";
type AdditionalFieldType = 'UOMGROUP' | 'FROMUOMCODE' | 'TOUOMCODE' | 'CONVERSIONVALUE' | 'REVERSECONVERRION'

interface IProps {
    tab_uom_conversion_master?: IUomConversionMasterTabDetails | undefined;
}
export interface IUomConversionMastrDefault {
    ddl_uom_group?: string | undefined
    ddl_from_uom_code?: string | undefined
    ddl_to_uom_code?: string | undefined
    txt_conversion_value?: string | undefined
    txt_reverse_conversion_value?: string | undefined
    swt_status?: boolean
}
const initValues: IUomConversionMastrDefault = {
    ddl_uom_group: "",
    ddl_from_uom_code: "",
    ddl_to_uom_code: "",
    txt_conversion_value: "",
    txt_reverse_conversion_value: "",
    swt_status: true
}
const SYM_uom_conversion_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const tab_uom_conversion_master = props?.tab_uom_conversion_master
    const columns = tab_uom_conversion_master?.columns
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
    const [stripe, setStripe] = React.useState("odd");
    const uom_group = [
        { id: "1", value: "Diagnostics Test" },
        { id: "1", value: "Drugs" },
        { id: "1", value: "Height" },
        { id: "1", value: "Item" },
        { id: "1", value: "Valuem" },
        { id: "1", value: "Weight" }
    ]
    const from_uom_code = [
        { id: "1", value: "%" },
        { id: "1", value: "(3rd Gen.)" },
        { id: "1", value: "ELISA" },
        { id: "1", value: "." },
        { id: "1", value: "/Cu mm" },
        { id: "1", value: "KG" },
        { id: "1", value: "Lt" },
        { id: "1", value: "Unit" },
        { id: "1", value: "ml" },
        { id: "1", value: "mm" },
        { id: "1", value: "strip(5)" },
        { id: "1", value: "strip(6)" },
        { id: "1", value: "BOX-20" },
    ]
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = initValues;
            await handleSubmit(
                (param1: IUomConversionMastrDefault) => {
                    param = param1
                },
                (param: FieldErrors<IUomConversionMastrDefault>) => {
                    const fieldError = Object.keys(param)[0] as unknown as IUomConversionMastrDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IUomConversionMastrDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { param };
        },
        clearAll: async () => {
            reset({ ...initValues });
        }

    }), []);

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "UOMGROUP": {
                return columns?.ddl_uom_group?.column_visibility ? {
                    ...allVs[columns?.ddl_uom_group?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_uom_group?.column_display_name_1,
                            columns?.ddl_uom_group?.column_not_null)

                } : defaultReturn;
            }
            case 'FROMUOMCODE': {
                return columns?.ddl_from_uom_code?.column_visibility ? {
                    ...allVs[columns?.ddl_from_uom_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_from_uom_code?.column_display_name_1,
                            columns?.ddl_from_uom_code?.column_not_null)
                } : defaultReturn;
            }
            case 'TOUOMCODE': {
                return columns?.ddl_to_uom_code?.column_visibility ? {
                    ...allVs[columns?.ddl_to_uom_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_to_uom_code?.column_display_name_1,
                            columns?.ddl_to_uom_code?.column_not_null)
                } : defaultReturn;
            }
            case 'CONVERSIONVALUE': {
                return columns?.txt_conversion_value?.column_visibility ? {
                    ...allVs[columns?.txt_conversion_value?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_conversion_value?.column_display_name_1,
                            columns?.txt_conversion_value?.column_not_null)

                } : defaultReturn;
            }
            case 'REVERSECONVERRION': {
                return columns?.txt_reverse_conversion_value?.column_visibility ? {
                    ...allVs[columns?.txt_reverse_conversion_value?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_reverse_conversion_value?.column_display_name_1,
                            columns?.txt_reverse_conversion_value?.column_not_null)


                } : defaultReturn
            }
        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_uom_conversion_master?.tab_display_name_1}
                subtitle={tab_uom_conversion_master?.tab_display_name_2}
                widgetIcon={<ScaleIcon sx={{ color: '#007475' }} />}>
                <Grid container sx={{ ...containerSpacing2CSS }}>
                    {columns?.ddl_uom_group?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <SelectRF name="ddl_uom_group" size='sm'
                                label={columns?.ddl_uom_group?.column_display_name_1}
                                title={`${columns?.ddl_uom_group?.column_tool_tip}`} >
                                {uom_group?.map((x, index) => (
                                    <Option key={index} value={x?.value ?? ""}>{x?.value}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_from_uom_code?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <SelectRF name="ddl_from_uom_code" size='sm'
                                rules={fieldValidations('FROMUOMCODE')}
                                isRequired={columns?.ddl_from_uom_code?.column_not_null}
                                label={columns?.ddl_from_uom_code?.column_display_name_1}
                                title={`${columns?.ddl_from_uom_code?.column_tool_tip}`} >
                                {from_uom_code?.map((x, index) => (
                                    <Option key={index} value={x?.value ?? ""}>{x?.value}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.ddl_to_uom_code?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <SelectRF name="ddl_to_uom_code" size='sm'
                                rules={fieldValidations('TOUOMCODE')}
                                isRequired={columns?.ddl_to_uom_code?.column_not_null}
                                label={columns?.ddl_to_uom_code?.column_display_name_1}
                                title={`${columns?.ddl_to_uom_code?.column_tool_tip}`} >
                                {from_uom_code?.map((x, index) => (
                                    <Option key={index} value={x?.value ?? ""}>{x?.value}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.txt_conversion_value?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_conversion_value" label={columns?.txt_conversion_value?.column_display_name_1}

                                title={`${columns?.txt_conversion_value?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_reverse_conversion_value?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_reverse_conversion_value" label={columns?.txt_reverse_conversion_value?.column_display_name_1}
                                title={`${columns?.txt_reverse_conversion_value?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.swt_status?.column_visibility && (
                        <Grid sm={2.5} xs={12} md={2.5}>
                            <Stack direction={"column"} sx={{ display: "flex" }} >
                                <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                <SwitchRF
                                    title={`${columns?.swt_status?.column_tool_tip}`}
                                    sx={{ display: "flex", alignSelf: "start" }}
                                    size="sm"
                                    name="swt_status"
                                    startDecorator="Inactive"
                                    endDecorator="Active"
                                />
                            </Stack>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>

        </FormProvider>

    );
};

export default React.memo(SYM_uom_conversion_master_segment);
SYM_uom_conversion_master_segment.displayName = "SYM_uom_conversion_master_segment"
