"use client"
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { Grid } from '@mui/joy';
import * as React from 'react';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { IAvatarBox } from '@acutech_lib/AvatarUploader';
import { compressImage, fileToBase64 } from '@acutech_utils/appConstants';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useSponsorSection } from './bms_sponsor_master_section_store';
import * as allVs from "@acutech_utils/validationSchema";
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';

type AddtionalFieldType = "DESCRIPTION"
let renderCount = 1;
const BMS_sponsor_master_addinfo_tab_description = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)
    const columns = props?.tab_sponsor_addinfo_description?.columns;
    // const pSponsorData = props?.VSponsorData;
    const sponsorSectionstore = useSponsorSection();
    const defaultValue: ISponsorMasterDetailsDefault = {
        txt_description: '',
        img_bulding_logo_image: '',
    }
    // console.log('pSponsorData', pSponsorData);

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
        setFocus,

        formState: { isValid: fromIsValid },
    } = formMethods;

    const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
        if (data?.eventType === "SELECT") {

            let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
            const result = await fileToBase64(comp_img as File).catch((e) => Error(e));

            if (result instanceof Error) {
                console.log("Error: ", result.message);
                return;
            }

        } else {
            // setValue("img_profile_image", null);
        }
    }, []);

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
            case "DESCRIPTION": {
                return columns?.txt_description?.column_visibility &&
                    columns?.txt_description?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_description.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_description?.column_display_name_1,
                            columns?.txt_description?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])

    React.useEffect(() => {
        if (props?.mdescription) {
            const vdiscription = props?.mdescription as ISponsorMasterDetailsDefault;
            if (vdiscription != undefined) {
                reset(vdiscription)
            }
            setFocus("txt_description")
        }
    }, [props?.mdescription])
    return (
        <FormProvider {...formMethods}>
            {/* <Grid container
                sx={{ flexGrow: 1, borderRadius: '4px' }}> */}
            <Grid container sx={containerSpacing2CSS}>
                {columns?.txt_description?.column_visibility && (
                    <Grid sm={12} md={12} xs={12}
                        sx={{ order: columns?.txt_description?.column_sequence_no }}
                    >
                        <TextAreaRF
                            label={columns?.txt_description?.column_display_name_1} minRows={4}
                            title={columns?.txt_description?.column_tool_tip ?? ''}
                            name="txt_description"
                            rules={fieldValidations("DESCRIPTION")}
                            isRequired={columns?.txt_description?.column_not_null}
                            variant="outlined"
                        />
                    </Grid>
                )}

                {/* </Grid> */}
                {/* <Grid md={1.8} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AvatarUploader
                        placeholder={'EEEEEE'}
                        variant={'square'}
                        id={'img_bulding_logo_image'}
                        isDisabled={false}
                        height={'120px'}
                        width={'120px'}
                        handleOnImageSelect={handleOnImageSelect}>
                    </AvatarUploader>
                </Grid> */}
            </Grid>
        </FormProvider>


    )
}
export default BMS_sponsor_master_addinfo_tab_description;
BMS_sponsor_master_addinfo_tab_description.displayName = "BMS_sponsor_master_addinfo_tab_description"
