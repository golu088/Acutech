'use client';
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Stack } from "@mui/joy";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import { iconSize_14px } from "@acutech_appearance/iconSize";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { IUomGroupMasterTabDetails } from "./Isym_unit_of_measurement_group_master_section";
import ScaleIcon from '@mui/icons-material/Scale';
import * as allVs from '@acutech_utils/validationSchema'
import { toast } from "react-toastify";
type AdditionalFieldType = 'UOMGROUPCODE' | 'UOMGROUPNAME' | 'DESCRIPTION' | 'DISPLAYNAME'
interface IProps {
    tab_uom_group_master?: IUomGroupMasterTabDetails | undefined;
}
export interface IUomGroupMastrDefault {
    txt_uom_group_code?: string | undefined
    txt_uom_group_name?: string | undefined
    txt_uom_group_display_name?: string | undefined
    txt_description?: string | undefined
    swt_uom_group_status?: boolean
}
const initValues: IUomGroupMastrDefault = {
    txt_uom_group_code: "",
    txt_uom_group_name: "",
    txt_uom_group_display_name: "",
    txt_description: "",
    swt_uom_group_status: true,
}
const SYM_unit_of_measurement_group_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_uom_group_master = props?.tab_uom_group_master
    const columns = tab_uom_group_master?.columns
    const formMethods = useForm({
        defaultValues: initValues
    });
    const [segmentProperties, setSegmentProperty] = React.useState({
        isDisable: false,
        isLoading: false,
        isSaving: false,
        isRebind: false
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
    const handleOnNew = () => {
        window.history.replaceState(null, '', window.location.pathname);
        reset({ ...initValues })
    }
    const handleOnSave = async () => {
        const vValue = getValues()
        var param = initValues;
        await handleSubmit(
            (param1: IUomGroupMastrDefault) => {
                param = param1
            },
            (param: FieldErrors<IUomGroupMastrDefault>) => {
                const fieldError = Object.keys(param)[0] as unknown as IUomGroupMastrDefault;
                const eProperty = fieldError as unknown as keyof FieldErrors<IUomGroupMastrDefault>;
                toast.error(param[eProperty]?.message);
            }
        )();
        return param

    }
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "UOMGROUPCODE": {
                return columns?.txt_uom_group_code?.column_visibility ? {
                    ...allVs[columns?.txt_uom_group_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_uom_group_code?.column_display_name_1,
                            columns?.txt_uom_group_code?.column_not_null)

                } : defaultReturn;
            }
            case 'UOMGROUPNAME': {
                return columns?.txt_uom_group_name?.column_visibility ? {
                    ...allVs[columns?.txt_uom_group_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_uom_group_name?.column_display_name_1,
                            columns?.txt_uom_group_name?.column_not_null)
                } : defaultReturn;
            }
            case 'DESCRIPTION': {
                return columns?.txt_description?.column_visibility ? {
                    ...allVs[columns?.txt_description?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)
                } : defaultReturn;
            }
            case 'DISPLAYNAME': {
                return columns?.txt_uom_group_display_name?.column_visibility ? {
                    ...allVs[columns?.txt_uom_group_display_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_uom_group_display_name?.column_display_name_1,
                            columns?.txt_uom_group_display_name?.column_not_null)

                } : defaultReturn;
            }
        }
    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_uom_group_master?.tab_display_name_1}
                subtitle={tab_uom_group_master?.tab_display_name_2}
                widgetIcon={<ScaleIcon sx={{ color: '#007475' }} />}
                toolbar={
                    <Stack direction={'row'}>
                        {columns?.btn_new?.column_visibility && (
                            <Button
                                title={`${columns?.btn_new?.column_tool_tip}`}
                                onClick={handleOnNew}
                                size='sm' sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                                color="primary" startDecorator={<AddIcon fontSize='small' />}>{columns?.btn_new?.column_display_name_1}</Button>
                        )}

                        {columns?.btn_save?.column_visibility && (
                            <Button loading={segmentProperties.isSaving} loadingPosition="start"
                                title={`${columns?.btn_save?.column_tool_tip}`}
                                onClick={handleOnSave}
                                sx={{ fontSize: '12px', marginLeft: '10px', minHeight: '4vh', maxHeight: '30px' }}
                                color="primary" startDecorator={<SaveIcon sx={{ ...iconSize_14px }} />}>
                                {columns?.btn_save?.column_display_name_1}</Button>
                        )}

                    </Stack>
                }>
                <Grid container sx={{ ...containerSpacing2CSS }}>
                    {columns?.txt_uom_group_code?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_uom_group_code"
                                rules={fieldValidations('UOMGROUPCODE')}
                                isRequired={columns?.txt_uom_group_code?.column_not_null}
                                label={columns?.txt_uom_group_code?.column_display_name_1}
                                title={`${columns?.txt_uom_group_code?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_uom_group_name?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_uom_group_name" label={columns?.txt_uom_group_name?.column_display_name_1}
                                rules={fieldValidations('UOMGROUPNAME')}
                                isRequired={columns?.txt_uom_group_name?.column_not_null}
                                title={`${columns?.txt_uom_group_name?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}
                    {columns?.txt_uom_group_display_name?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_uom_group_display_name" label={columns?.txt_uom_group_display_name?.column_display_name_1}
                                title={`${columns?.txt_uom_group_display_name?.column_tool_tip}`}></InputRF>
                        </Grid>
                    )}

                    {columns?.swt_uom_group_status?.column_visibility && (
                        <Grid sm={2.5} xs={12} md={2.5}>
                            <Stack direction={"column"} sx={{ display: "flex" }} >
                                <FormLabelAT>{columns?.swt_uom_group_status?.column_display_name_1}</FormLabelAT>
                                <SwitchRF
                                    title={`${columns?.swt_uom_group_status?.column_tool_tip}`}
                                    sx={{ display: "flex", alignSelf: "start" }}
                                    size="sm"
                                    name="swt_uom_group_status"
                                    startDecorator={columns?.swt_uom_group_status?.column_display_name_2}
                                    endDecorator={columns?.swt_uom_group_status?.column_display_name_3}
                                />
                            </Stack>
                        </Grid>
                    )}
                    {columns?.txt_description?.column_visibility && (
                        <Grid md={12} xs={12} sm={12}>
                            <TextAreaRF label={columns?.txt_description?.column_display_name_1}
                                title={`${columns?.txt_description?.column_tool_tip}`}
                                name="txt_description"></TextAreaRF>
                        </Grid>
                    )}

                </Grid>
            </LayoutSet1>
        </FormProvider>

    );
};

export default React.memo(SYM_unit_of_measurement_group_master_segment);
SYM_unit_of_measurement_group_master_segment.displayName = "SYM_unit_of_measurement_group_master_segment"
