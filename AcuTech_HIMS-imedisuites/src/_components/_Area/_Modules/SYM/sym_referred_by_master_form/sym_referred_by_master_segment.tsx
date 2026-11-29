'use client';
import * as React from "react";
import { Grid, Stack, Option, Box } from '@mui/joy';
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { containerSpacing2CSS, inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { IReferredByMasterTabDetails } from "./Isym_referred_by_master_sec";
import * as allVs from '@acutech_utils/validationSchema';
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import { compressImage, fileToBase64 } from "@acutech_utils/appConstants";
type AdditionalFieldType = 'REFERREDBYTYPE' | 'REFERREDBYCODE' | 'REFERREDBYNAME' | 'DISPLAYNAME' | 'STATUS'

export interface IReferredByMaster {
    referred_by_id?: number | null
    img_referred_by_image?: string | undefined;
    ddl_referred_by_type?: string | undefined;
    txt_referred_by_code?: string | undefined;
    txt_referred_by_name?: string | undefined;
    ddl_referredBy_name_salutation_id?: number | null | undefined;
    txt_referred_by_display_name?: string | undefined;
    swt_status?: boolean;
    isNew?: boolean
}
const initValues: IReferredByMaster = {
    referred_by_id: 0,
    img_referred_by_image: "",
    ddl_referred_by_type: "",
    txt_referred_by_code: "",
    txt_referred_by_name: "",
    ddl_referredBy_name_salutation_id: null,
    txt_referred_by_display_name: "",
    swt_status: true,
    isNew: false
}
interface IProps {
    tab_referred_by?: IReferredByMasterTabDetails | undefined
    ref?: React.RefObject<unknown>
}
const SYM_referred_by_master_segment = (props: IProps) => {
    const tab_referred_by = props?.tab_referred_by;
    const columns = tab_referred_by?.columns;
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

    React.useImperativeHandle(props?.ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initValues;
            await handleSubmit(
                (param1: IReferredByMaster) => {
                    param = param1
                },
                (param: FieldErrors<IReferredByMaster>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IReferredByMaster;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IReferredByMaster>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            reset({ ...initValues });
        }

    }), []);
    const ddl_reffered_by_type = [
        { id: "0", value: "Self" },
        { id: "1", value: "Doctor" },
        { id: "2", value: "Hospital" },
        { id: "3", value: "Other" },
    ]
    const watchReferredByName = watch("ddl_referred_by_type")
    console.log("watchReferredByName", watchReferredByName);
    const { isLoading: isSalutationLoading, data: SalutationList, } = useQuery({
        queryKey: ['salutation'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetSalutationsEP('general', true, 5, 1)
    });
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "REFERREDBYTYPE": {
                return columns?.ddl_referred_by_type?.column_visibility ? {
                    ...allVs[columns?.ddl_referred_by_type?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_referred_by_type?.column_display_name_1,
                            columns?.ddl_referred_by_type?.column_not_null)

                } : defaultReturn;
            }
            case 'REFERREDBYCODE': {
                return columns?.txt_referred_by_code?.column_visibility ? {
                    ...allVs[columns?.txt_referred_by_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referred_by_code?.column_display_name_1,
                            columns?.txt_referred_by_code?.column_not_null)
                } : defaultReturn;
            }
            case 'REFERREDBYNAME': {
                return columns?.txt_referred_by_name?.column_visibility ? {
                    ...allVs[columns?.txt_referred_by_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referred_by_name?.column_display_name_1,
                            columns?.txt_referred_by_name?.column_not_null)
                } : defaultReturn;
            }
            case 'DISPLAYNAME': {
                return columns?.txt_referred_by_display_name?.column_visibility ? {
                    ...allVs[columns?.txt_referred_by_display_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_referred_by_display_name?.column_display_name_1,
                            columns?.txt_referred_by_display_name?.column_not_null)

                } : defaultReturn;
            }
            case 'STATUS': {
                return columns?.swt_status?.column_visibility ? {
                    ...allVs[columns?.swt_status?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.swt_status?.column_display_name_1,
                            columns?.swt_status?.column_not_null)


                } : defaultReturn
            }
        }
    }, [columns])
    const listDisplayName = watch('txt_referred_by_display_name')
    const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
        if (data?.eventType === "SELECT") {

            let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
            const result = await fileToBase64(comp_img as File).catch((e) => Error(e));

            if (result instanceof Error) {
                return;
            }
            setValue("img_referred_by_image", result as unknown as string);
            setValue("isNew", true)
        } else {
            setValue("img_referred_by_image", "");
        }
    }, []);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_referred_by?.tab_display_name_1}
                subtitle={tab_referred_by?.tab_display_name_2}
            >
                <Grid container sm={12} flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}>
                    <Grid container md={9} sx={containerSpacing2CSS}>
                        {columns?.ddl_referred_by_type?.column_visibility && (
                            <Grid sm={4} xs={12}>
                                <SelectRF name="ddl_referred_by_type"
                                    rules={fieldValidations('REFERREDBYTYPE')}
                                    isRequired={columns?.ddl_referred_by_type?.column_not_null}
                                    label={columns?.ddl_referred_by_type?.column_display_name_1}
                                    title={`${columns?.ddl_referred_by_type?.column_tool_tip}`}>
                                    {ddl_reffered_by_type?.map((x) => (
                                        <Option key={x?.value} value={x?.value}>{x?.value}</Option>
                                    ))}
                                </SelectRF>
                            </Grid>
                        )}

                        <Grid sm={4} xs={12}>
                            <InputRF name="txt_referred_by_code" label={columns?.txt_referred_by_code?.column_display_name_1}
                                rules={fieldValidations('REFERREDBYCODE')}
                                isRequired={columns?.txt_referred_by_code?.column_not_null}
                                title={`${columns?.txt_referred_by_code?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>
                        <Grid sm={4} xs={12}>
                            <InputRF name="txt_referred_by_name" label={columns?.txt_referred_by_name?.column_display_name_1}
                                sx={{ gap: 2 }}
                                onBlur={(event: React.BaseSyntheticEvent) => {
                                    if (
                                        listDisplayName === ""
                                    ) {
                                        setValue(
                                            "txt_referred_by_display_name",
                                            event.target.value
                                        );
                                    }
                                }}
                                rules={fieldValidations('REFERREDBYNAME')}
                                isRequired={columns?.txt_referred_by_name?.column_not_null}
                                title={`${columns?.txt_referred_by_name?.column_tool_tip}`}
                                startDecorator={
                                    watchReferredByName === "Doctor" && (
                                        <SelectRF label={''} name="ddl_referredBy_name_salutation_id"
                                            sx={inputStartDecorator1CSS}>
                                            {!isSalutationLoading ? SalutationList?.data?.map((data: { salutation_id: number, salutation_value: string }) =>
                                                <Option key={data.salutation_id} value={data.salutation_id}>{data.salutation_value}</Option>
                                            ) : null}

                                        </SelectRF>
                                    )
                                }>
                            </InputRF>
                        </Grid>
                        <Grid sm={4} xs={12}>
                            <InputRF name="txt_referred_by_display_name" label={columns?.txt_referred_by_display_name?.column_display_name_1}
                                title={`${columns?.txt_referred_by_display_name?.column_tool_tip}`}>
                            </InputRF>
                        </Grid>

                        <Grid sm={4} xs={12}>
                            <Stack direction={'column'} sx={{
                                display: 'flex',
                            }}>
                                <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                <SwitchRF name="swt_status"
                                    title={`${columns?.swt_status?.column_tool_tip}`}
                                    sx={{ display: 'flex', alignSelf: 'start' }}
                                    size='sm'>
                                </SwitchRF>
                            </Stack>
                        </Grid>
                    </Grid>
                    <Grid md={2.9} sm={2.9} xs={12} container
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <Box>
                            <AvatarUploader
                                placeholder={'EEEEEE'}
                                variant={'circular'}
                                id={'img_referred_by_image'}
                                avatar={null}
                                isDisabled={false}
                                height={'100px'}
                                width={'100px'}
                                handleOnImageSelect={handleOnImageSelect}>
                            </AvatarUploader>
                        </Box>

                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>

    );
}

export default React.memo(SYM_referred_by_master_segment);
SYM_referred_by_master_segment.displayName = "SYM_referred_by_master_segment"
