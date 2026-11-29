"use client"
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Grid, Option, Stack, Typography } from '@mui/joy';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SwitchRF from '@acutech_lib/SwitchRF';
import AvatarUploader, { IAvatarBox } from '@acutech_lib/AvatarUploader';
import { compressImage, fileToBase64, getImageFormat } from '@acutech_utils/appConstants';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { useQuery } from '@tanstack/react-query';
import { GetCommonValueEP } from '@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB';
import { toast } from 'react-toastify';
import * as allVs from "@acutech_utils/validationSchema";
import HandshakeIcon from '@mui/icons-material/Handshake';
import { CSSTextStyleU1 } from '@acutech_appearance/customStyle';

type AddtionalFieldType = "SPONSOR NAME" | "SPONSOR DISPLAY NAME" | "SPONSOR CODE" | "SPONSOR TYPE" | "SPONSOR #" | "URL" | "STATUS"

const BMS_sponsor_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const vSponsorId = props?.SponsorId;
    const tab_sponsor_master_details = props?.tab_sponsor_master_details;
    const columns = props?.tab_sponsor_master_details?.columns;
    const defaultValue: ISponsorMasterDetailsDefault = {
        sponsor_id: 0,
        img_sponsor_photo: null,
        txt_sponsor_name: '',
        txt_sponsor_code: '',
        txt_sponsor_display_name: '',
        txt_sponsor_number: '',
        ddl_sponsor_type_id: 0,
        txt_url: '',
        swt_status: true,
        isNew: false
    }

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
        setFocus,

        formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: CustomerType } = useQuery({
        queryKey: ['CustomerTypeKey'],
        queryFn: async () => {
            return await GetCommonValueEP('CUSTOMER_TYPE_MASTER', true, 5, 1)
        },
    })

    React.useEffect(() => {
        setFocus("txt_sponsor_name")
        if (props?.SponsorData) {
            const vsponsor = props?.SponsorData as ISponsorMasterDetailsDefault;
            reset(vsponsor)
        }
    }, [props?.SponsorData])


    const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
        if (data?.eventType === "SELECT") {

            let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
            const result = await fileToBase64(comp_img as File).catch((e) => Error(e));

            if (result instanceof Error) {
                console.log("Error: ", result.message);
                return;
            }
            setValue("img_sponsor_photo", result as unknown as string);
            setValue("isNew", true)
        }
        else {
            setValue("img_sponsor_photo", null);
        }
    }, []);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: ISponsorMasterDetailsDefault = defaultValue;
            await handleSubmit(
                (param: ISponsorMasterDetailsDefault) => {
                    params = param;
                },
                (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            setFocus("txt_sponsor_name")
            reset({ ...defaultValue });

        }
    }));

    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "SPONSOR NAME": {
                return columns?.txt_sponsor_name?.column_visibility &&
                    columns?.txt_sponsor_name?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_sponsor_name.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_sponsor_name?.column_display_name_1,
                            columns?.txt_sponsor_name?.column_not_null)
                } : defaultReturn
            }
            case "SPONSOR DISPLAY NAME": {
                return columns?.txt_sponsor_display_name?.column_visibility &&
                    columns?.txt_sponsor_display_name?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_sponsor_display_name.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_sponsor_display_name?.column_display_name_1,
                            columns?.txt_sponsor_display_name?.column_not_null)
                } : defaultReturn
            }
            case "SPONSOR CODE": {
                return columns?.txt_sponsor_code?.column_visibility &&
                    columns?.txt_sponsor_code?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_sponsor_code.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_sponsor_code?.column_display_name_1,
                            columns?.txt_sponsor_code?.column_not_null)
                } : defaultReturn
            }
            case "SPONSOR TYPE": {
                return columns?.ddl_sponsor_type_id?.column_visibility &&
                    columns?.ddl_sponsor_type_id?.column_validation_schema_name ? {
                    ...allVs[columns?.ddl_sponsor_type_id.column_validation_schema_name as "vsCheckLength"]
                        (columns?.ddl_sponsor_type_id?.column_display_name_1,
                            columns?.ddl_sponsor_type_id?.column_not_null)
                } : defaultReturn
            }
            case "SPONSOR #": {
                return columns?.txt_sponsor_number?.column_visibility &&
                    columns?.txt_sponsor_number?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_sponsor_number.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_sponsor_number?.column_display_name_1,
                            columns?.txt_sponsor_number?.column_not_null)
                } : defaultReturn
            }
            case "URL": {
                return columns?.txt_url?.column_visibility &&
                    columns?.txt_url?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_url.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_url?.column_display_name_1,
                            columns?.txt_url?.column_not_null)
                } : defaultReturn
            }
            case "STATUS": {
                return columns?.swt_status?.column_visibility &&
                    columns?.swt_status?.column_validation_schema_name ? {
                    ...allVs[columns?.swt_status.column_validation_schema_name as "vsCheckLength"]
                } : defaultReturn
            }

        }

    }, [columns])
    const vValue = watch('txt_sponsor_display_name');
    return (
        <LayoutSet1
            widgetIcon={<HandshakeIcon sx={{ color: '#007475' }}></HandshakeIcon>}
            title={tab_sponsor_master_details?.tab_display_name_1}
            subtitle={tab_sponsor_master_details?.tab_display_name_2}>
            <FormProvider {...formMethods}>
                <Grid container
                    sx={{ flexGrow: 1, borderRadius: '4px' }}
                    flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}
                >
                    <Grid container spacing={1} md={8}>
                        {columns?.txt_sponsor_name?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_sponsor_name?.column_sequence_no }}
                            >
                                <InputRF
                                    label={columns?.txt_sponsor_name?.column_display_name_1}
                                    title={columns?.txt_sponsor_name?.column_tool_tip ?? ''}
                                    name="txt_sponsor_name"
                                    rules={fieldValidations("SPONSOR NAME")}
                                    variant="outlined"
                                    isRequired={columns?.txt_sponsor_name?.column_not_null}
                                    onBlur={(event: React.BaseSyntheticEvent) => {

                                        if (
                                            vSponsorId === 0 &&
                                            vValue === ""
                                        ) {
                                            setValue(
                                                "txt_sponsor_display_name",
                                                event.target.value
                                            );
                                        }
                                    }}
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_sponsor_display_name?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_sponsor_display_name?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_sponsor_display_name?.column_display_name_1}
                                    title={columns?.txt_sponsor_display_name?.column_tool_tip ?? ''}
                                    name="txt_sponsor_display_name"
                                    rules={fieldValidations("SPONSOR DISPLAY NAME")}
                                    isRequired={columns?.txt_sponsor_display_name?.column_not_null}
                                    variant="outlined"
                                    autoComplete='off'
                                />
                            </Grid>
                        )}

                        {columns?.txt_sponsor_code?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.txt_sponsor_code?.column_sequence_no }}>
                                <InputRF inputSx={CSSTextStyleU1}
                                    label={columns?.txt_sponsor_code?.column_display_name_1}
                                    title={columns?.txt_sponsor_code?.column_tool_tip ?? ''}
                                    name="txt_sponsor_code"
                                    rules={fieldValidations("SPONSOR CODE")}
                                    variant="outlined"
                                    isRequired={columns?.txt_sponsor_code?.column_not_null}
                                    autoComplete='off'
                                />
                            </Grid>
                        )}


                        {columns?.txt_sponsor_number?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}

                                sx={{
                                    order: columns?.txt_sponsor_number?.column_sequence_no,
                                    justifyContent: "center",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center"
                                }}>
                                <FormLabelAT>{columns?.txt_sponsor_number?.column_display_name_1}</FormLabelAT>
                                <Typography level="title-sm">{props?.SponsorData?.txt_sponsor_number}</Typography>
                            </Grid>
                        )}

                        {columns?.ddl_sponsor_type_id?.column_visibility && (
                            <Grid sm={12} md={4} xs={12}
                                sx={{ order: columns?.ddl_sponsor_type_id?.column_sequence_no }}>
                                <SelectRF

                                    label={columns?.ddl_sponsor_type_id?.column_display_name_1}
                                    title={columns?.ddl_sponsor_type_id?.column_tool_tip ?? ''}
                                    name="ddl_sponsor_type_id"
                                    rules={fieldValidations("SPONSOR TYPE")}
                                    isRequired={columns?.ddl_sponsor_type_id?.column_not_null}
                                    variant="outlined"
                                >
                                    {
                                        CustomerType?.data?.map((data: { id: number, value: string }) =>
                                            <Option key={data.id} value={data.id}>{data.value}</Option>
                                        )
                                    }

                                </SelectRF>

                            </Grid>
                        )}

                        {columns?.txt_url?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_url?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_url?.column_display_name_1}
                                    title={columns?.txt_url?.column_tool_tip ?? ''}
                                    name="txt_url"
                                    variant="outlined"
                                    autoComplete='off'
                                    // isRequired={columns?.txt_url?.column_not_null}
                                    rules={fieldValidations("URL")}
                                />
                            </Grid>
                        )}
                        {columns?.swt_status?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.swt_status?.column_sequence_no }}>
                                <Stack direction={'column'} display={'flex'}>
                                    <FormLabelAT >{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF sx={{ display: 'flex', alignSelf: 'start' }} size='sm'
                                        name="swt_status"
                                        endDecorator={columns?.swt_status?.column_display_name_2}
                                        startDecorator={columns?.swt_status?.column_display_name_3}
                                    >
                                    </SwitchRF>
                                </Stack>

                            </Grid>
                        )}
                    </Grid>
                    <Grid md={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* <AvatarUploader
                            placeholder={'EEEEEE'}
                            displayValue={props?.SponsorData?.txt_sponsor_name}
                            // value={props?.SponsorData?.txt_sponsor_name}
                            id={'img_sponsor_photo'}
                            avatar={Number(vSponsorId) > 0 ? getImageFormat('SPONSOR', Number(vSponsorId)) : null}
                            isDisabled={false}
                            height={'100px'}
                            width={'100px'}
                            handleOnImageSelect={handleOnImageSelect}>
                        </AvatarUploader> */}
                        <AvatarUploader
                            uniqueKey={
                                (vSponsorId as unknown) as string
                            }
                            variant={"circular"}
                            id={"img_sponsor_photo"}
                            isDisabled={false}
                            avatar={
                                //   props?.abdmData
                                //     ? `data:image/png;base64,${props?.abdmData?.kyc_photo}`
                                // : 
                                null
                            }
                            height={"90px"}
                            width={"90px"}
                            handleOnImageSelect={handleOnImageSelect}
                            value={(props?.SponsorData?.txt_sponsor_name ?? "" as unknown) as string}
                            flag="SPONSOR"
                            reference_id={
                                (vSponsorId as unknown) as string
                            }
                        ></AvatarUploader>
                    </Grid>
                </Grid>

            </FormProvider>
        </LayoutSet1 >
    )
}
export default React.memo(BMS_sponsor_details_segment);
BMS_sponsor_details_segment.displayName = "BMS_sponsor_details_segment"
