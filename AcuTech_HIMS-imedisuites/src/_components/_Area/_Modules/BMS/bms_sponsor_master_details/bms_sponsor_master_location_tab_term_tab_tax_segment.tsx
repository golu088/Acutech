"use client"
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { Box, Grid, Option } from '@mui/joy';
import * as  React from 'react'
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { useQuery } from '@tanstack/react-query';
import { GetCommonValueEP } from '@acutech_WEP_GLOBAL/FMS/fms_commonsWEB/fms_commonWEB';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Loader2 from '../../../../_Layouts/Loader2';
import ClickAwayListener from 'react-click-away-listener';
import * as  allVs from "@acutech_utils/validationSchema";

type AddtionalFieldType = "TAX_REG_NO" | "GSTI_NO" | "PAYABLE_TAX_CODE"
const defaultValue: ISponsorMasterDetailsDefault = {
    txt_reg_no: '',
    txt_gst_number: '',
    ddl_payable_tax_code_id: null,

}
const BMS_sponsor_master_location_tab_term_tab_tax_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const sponsorSectionstore = useSponsorSection();
    const pIndex = props?.pIndex;
    const columns = props?.tab_sponsor_termcondition_tax?.columns;
    const formMethods = useForm({
        defaultValues: defaultValue
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: CommonValue } = useQuery({
        queryKey: ['CommonValueKey'],
        queryFn: async () => {
            return await GetCommonValueEP('PAYABLE_TAX', true, 5, 1)
        },
    })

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

    React.useEffect(() => {
        if (props.Vlocationdata && props.Vlocationdata.reference_id) {
            const storeLocationTab = sponsorSectionstore.getTermlocation(Number(props.pIndex));
            if (storeLocationTab) {
                // setFocus("ddl_department_group_id")
                reset({ ...storeLocationTab })
            }
        }
    }, [props.Vlocationdata?.reference_id, props.cIndex, props.sIndex]);
    const storeLocationTab = sponsorSectionstore.getTermlocation(Number(pIndex))
    const onClickAway = async () => {
        React.startTransition(() => {
            console.time("setLocationList");
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);
            console.log("onClickAway_address")
            console.timeEnd("setLocationList");
        })
    }
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "TAX_REG_NO": {
                return columns?.txt_reg_no?.column_visibility &&
                    columns?.txt_reg_no?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_reg_no.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_reg_no?.column_display_name_1,
                            columns?.txt_reg_no?.column_not_null)
                } : defaultReturn
            }
            case "GSTI_NO": {
                return columns?.txt_gst_number?.column_visibility &&
                    columns?.txt_gst_number?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_gst_number.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_gst_number?.column_display_name_1,
                            columns?.txt_gst_number?.column_not_null)
                } : defaultReturn
            }
            case "PAYABLE_TAX_CODE": {
                return columns?.ddl_payable_tax_code_id?.column_visibility &&
                    columns?.ddl_payable_tax_code_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_payable_tax_code_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_payable_tax_code_id?.column_display_name_1,
                            columns?.ddl_payable_tax_code_id?.column_not_null)
                } : defaultReturn
            }

        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>
                    <Loader2
                        sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
                        msg={`Loading ${props.locationData?.txt_location}'s data ..`}>
                    </Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                        {columns?.txt_reg_no?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_reg_no?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_reg_no?.column_display_name_1}
                                    title={columns?.txt_reg_no?.column_tool_tip ?? ''}
                                    name="txt_reg_no"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_gst_number?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_gst_number?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_gst_number?.column_display_name_1}
                                    title={columns?.txt_gst_number?.column_tool_tip ?? ''}
                                    name="txt_gst_number"
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.ddl_payable_tax_code_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_payable_tax_code_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_payable_tax_code_id?.column_display_name_1}
                                    title={columns?.ddl_payable_tax_code_id?.column_tool_tip ?? ''}
                                    name="ddl_payable_tax_code_id"
                                    variant="outlined">
                                    {
                                        CommonValue?.data?.map((data: { id: number, value: string }) =>
                                            <Option key={data.id} value={data.id}>{data.value}</Option>
                                        )
                                    }
                                </SelectRF>

                            </Grid>
                        )}
                    </Grid>
                </Box>
            </ClickAwayListener>

        </FormProvider>
    )
}
export default React.memo(BMS_sponsor_master_location_tab_term_tab_tax_segment);
BMS_sponsor_master_location_tab_term_tab_tax_segment.displayName = "BMS_sponsor_master_location_tab_term_tab_tax_segment"
