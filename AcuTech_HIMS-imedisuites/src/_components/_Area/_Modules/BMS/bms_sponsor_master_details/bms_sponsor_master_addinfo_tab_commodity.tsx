"use client"
import * as React from 'react';
import { ICommodity, IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { AutocompleteOption, Grid } from '@mui/joy';
import AutoCompleteRF from '@acutech_lib/AutoCompleteRF';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import * as allVs from "@acutech_utils/validationSchema";
import { GetProductFamiliesItemsEP } from '@acutech_WEP_GLOBAL/IMS/ims_product_familiesWEB/ims_product_families';
import { useQuery } from '@tanstack/react-query';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';


type AddtionalFieldType = "COMMODITY"

const defaultValue: ISponsorMasterDetailsDefault = {
    atc_commodity: [],
}

const BMS_sponsor_master_addinfo_tab_commodity = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const columns = props?.tab_sponsor_addinfo_commodity?.columns;
    const pSponsorData = props?.VSponsorData;
    const formMethods = useForm({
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
    const { data: commoditydata } = useQuery({
        queryKey: ['BMS_sponsor_master_addinfo_tab_commodity'],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetProductFamiliesItemsEP('SALEABLE_ITEM', '{"Get": "ALL_SALEABLE_ITEM"}', true, 5, 1)
    });
    console.log("commoditydata", commoditydata);

    React.useEffect(() => {
        if (props?.mcommodity) {
            const vcommodity = props?.mcommodity as ISponsorMasterDetailsDefault;
            if (vcommodity && vcommodity.atc_commodity) {
                reset(vcommodity)
            } else {

            }
        }
    }, [props?.mcommodity])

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
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "COMMODITY": {
                return columns?.atc_commodity?.column_visibility &&
                    columns?.atc_commodity?.column_validation_schema_name ? {
                    ...allVs[columns?.atc_commodity.column_validation_schema_name as "vsCheckLength"]
                        (columns?.atc_commodity?.column_display_name_1,
                            columns?.atc_commodity?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {columns?.atc_commodity?.column_visibility && (
                    <Grid sm={12} md={12} xs={12}
                        sx={{ order: columns?.atc_commodity?.column_sequence_no }}>
                        <AutoCompleteRF<ICommodity>
                            filterSelectedOptions={true}
                            multiple
                            name="atc_commodity"
                            //rules={fieldValidations("COMMODITY")}
                            isRequired={columns?.atc_commodity?.column_not_null}
                            label={columns?.atc_commodity?.column_display_name_1}
                            apiFn={() => { }}
                            optionList={commoditydata?.data ? commoditydata?.data : []}
                            getOptionLabel={(option: ICommodity) =>
                                `${option.product_family_name}`
                            }
                            isOptionEqualToValue={(
                                option: ICommodity,
                                value: ICommodity
                            ) => option.product_family_name === value.product_family_name}
                            renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: ICommodity) => (
                                <AutocompleteOption {...propss} key={option.product_family_id}>
                                    {option.product_family_name}
                                </AutocompleteOption>
                            )}
                            defaultValue={null}
                        ></AutoCompleteRF>
                    </Grid>
                )}
            </Grid>
        </FormProvider>

    )
}
export default React.memo(BMS_sponsor_master_addinfo_tab_commodity);
BMS_sponsor_master_addinfo_tab_commodity.displayName = "BMS_sponsor_master_addinfo_tab_commodity"