'use client'
import * as React from 'react'
import InputRF from '@acutech_lib/InputRF'
import SelectRF from '@acutech_lib/SelectRF'
import { Grid, Stack, Option, Box, Typography } from '@mui/joy'
import { FieldErrors, FormProvider, useForm } from 'react-hook-form'
import SwitchRF from '@acutech_lib/SwitchRF'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import * as allVs from '@acutech_utils/validationSchema'
import AvatarUploader, { IAvatarBox } from '@acutech_lib/AvatarUploader'
import { compressImage, fileToBase64, getImageFormat } from '@acutech_utils/appConstants'
import { useQuery } from '@tanstack/react-query'
import LayoutSet1 from '../../../../_Layouts/LayoutSet1'
import { GetSupplierTypesEP } from '@acutech_WEP_GLOBAL/PUS/pus_suppliersWEB/pus_suppliers'
import { toast } from 'react-toastify'
import { ISupplierFormTabDetails } from './ISupplier_from_section'
import { containerSpacing2CSS, CSSTextStyleU1 } from '@acutech_appearance/customStyle'
import InventoryIcon from '@mui/icons-material/Inventory';
type AdditionalFieldType = 'SUPPLIERNAME' | 'SUPPLIERCODE' | 'SUPPLIERDISPLAYNAME' | 'SUPPLIERNUMBER' | 'SUPPLIERTYPE'
interface IProps {
    supplierBasicDetails: ISupplierBasicInfoDefault | undefined
    supplier_id: number
    tab_supplier_basic_info: ISupplierFormTabDetails | undefined
}
export interface ISupplierBasicInfoDefault {
    img_supplier_image?: string | null
    supplier_id?: number | string | null
    txt_supplier_name?: string;
    txt_supplier_code?: string | undefined;
    txt_supplier_display_name?: string | undefined;
    txt_supplier_number?: string | undefined;
    ddl_supplier_type_id?: number | null | undefined;
    swt_status?: boolean | undefined;
    isNew?: boolean
}
const initValues: ISupplierBasicInfoDefault = {
    img_supplier_image: null,
    supplier_id: 0,
    txt_supplier_name: '',
    txt_supplier_code: '',
    txt_supplier_display_name: '',
    txt_supplier_number: '',
    ddl_supplier_type_id: 0,
    swt_status: true,
    isNew: false
}
const Pus_supplier_basic_info_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const supplierId = props?.supplier_id
    const tab_supplier_basic_info = props?.tab_supplier_basic_info;
    const columns = props?.tab_supplier_basic_info?.columns;
    const formMethods = useForm<ISupplierBasicInfoDefault>({
        defaultValues: initValues,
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
                return;
            }
            setValue("img_supplier_image", result as unknown as string);
            setValue("isNew", true)
        } else {
            setValue("img_supplier_image", null);
        }
    }, []);
    const { data: supplierTypes } = useQuery({
        queryKey: ['supplierTypeKey'],
        queryFn: async () => {
            return await GetSupplierTypesEP('supplierTypes', true, 5, 1)
        },
    })
    console.log('supplierTypes', supplierTypes);

    React.useEffect(() => {
        setFocus('txt_supplier_code')
        if (props?.supplierBasicDetails) {
            reset(props?.supplierBasicDetails)
        }

    }, [props?.supplierBasicDetails])

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                let isValidated = true;
                let params: ISupplierBasicInfoDefault = initValues;

                await handleSubmit(
                    (params1: ISupplierBasicInfoDefault) => {
                        params = {
                            ...params1
                        };
                    },
                    (params: FieldErrors<ISupplierBasicInfoDefault>) => {
                        isValidated = false;
                        const fieldError = Object.keys(params)[0] as unknown as ISupplierBasicInfoDefault;
                        const eProperty = fieldError as unknown as keyof FieldErrors<ISupplierBasicInfoDefault>;
                        toast.error(params[eProperty]?.message);
                    }
                )();
                //  }

                return { isValidated, params };
            },
            clearAll() {
                setFocus('txt_supplier_code')
                return handleOnNew()
            }
        }),
        []
    );
    const handleOnNew = () => {

        reset({ ...initValues })
        setValue("img_supplier_image", null);
    }
    const supplierNameWatch = watch('txt_supplier_name')
    // React.useEffect(() => {
    //     setValue('txt_supplier_display_name', supplierNameWatch)
    // }, [supplierNameWatch])
    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "SUPPLIERNAME": {
                return columns?.txt_supplier_name?.column_visibility ? {
                    ...allVs[columns?.txt_supplier_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_supplier_name?.column_display_name_1,
                            columns?.txt_supplier_name?.column_not_null)

                } : defaultReturn;
            }
            case 'SUPPLIERCODE': {
                return columns?.txt_supplier_code?.column_visibility ? {
                    ...allVs[columns?.txt_supplier_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_supplier_code?.column_display_name_1,
                            columns?.txt_supplier_code?.column_not_null)


                } : defaultReturn;
            }
            case 'SUPPLIERDISPLAYNAME': {
                return columns?.txt_supplier_display_name?.column_visibility ? {
                    ...allVs[columns?.txt_supplier_display_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_supplier_display_name?.column_display_name_1,
                            columns?.txt_supplier_display_name?.column_not_null)


                } : defaultReturn;
            }
            case 'SUPPLIERNUMBER': {
                return columns?.txt_supplier_number?.column_visibility ? {
                    ...allVs[columns?.txt_supplier_number?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_supplier_number?.column_display_name_1,
                            columns?.txt_supplier_number?.column_not_null)

                } : defaultReturn;
            }
            case 'SUPPLIERTYPE': {
                return columns?.ddl_supplier_type_id?.column_visibility ? {
                    ...allVs[columns?.ddl_supplier_type_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_supplier_type_id?.column_display_name_1,
                            columns?.ddl_supplier_type_id?.column_not_null)


                } : defaultReturn
            }

        }
    }, [columns])
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    const listDisplayName = watch('txt_supplier_display_name')
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<InventoryIcon sx={{ color: '#007475' }}></InventoryIcon>}
                title={tab_supplier_basic_info?.tab_display_name_1}
                subtitle='Please Enter Supplier Basic Info'
            >

                <Grid container
                    flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}
                >
                    <Grid container sx={containerSpacing2CSS} md={8}>

                        {columns?.txt_supplier_code?.column_visibility && (
                            <Grid md={6} xs={12} sm={6} sx={{ order: columns?.txt_supplier_code?.column_sequence_no }}>
                                <InputRF label={columns?.txt_supplier_code?.column_display_name_1}
                                    isRequired={columns?.txt_supplier_name?.column_not_null}
                                    title={columns?.txt_supplier_code?.column_tool_tip ?? 'enter supplier code'}
                                    autoComplete="off"
                                    inputSx={CSSTextStyleU1}
                                    name="txt_supplier_code"
                                    rules={fieldValidations('SUPPLIERCODE')}
                                ></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_supplier_name?.column_visibility && (
                            <Grid xs={12} sm={6} md={6}
                                sx={{ order: columns?.txt_supplier_name?.column_sequence_no }} >
                                <InputRF label={columns?.txt_supplier_name?.column_display_name_1}
                                    isRequired={columns?.txt_supplier_name?.column_not_null}
                                    name="txt_supplier_name"
                                    autoComplete="off"
                                    rules={fieldValidations('SUPPLIERNAME')}
                                    title={columns?.txt_supplier_name?.column_tool_tip ?? 'enter supplier name'}
                                    onBlur={(event: React.BaseSyntheticEvent) => {
                                        if (
                                            supplierId === 0 &&
                                            listDisplayName === ""
                                        ) {
                                            setValue(
                                                "txt_supplier_display_name",
                                                event.target.value
                                            );
                                        }
                                    }}
                                ></InputRF>

                            </Grid>
                        )}
                        {columns?.txt_supplier_display_name?.column_visibility && (
                            <Grid md={6} xs={12} sm={6} sx={{ order: columns?.txt_supplier_display_name?.column_sequence_no }}>
                                <InputRF label={columns?.txt_supplier_display_name?.column_display_name_1} name='txt_supplier_display_name'
                                    title={columns?.txt_supplier_display_name?.column_tool_tip ?? 'enter supplier number'}
                                    autoComplete="off"

                                // rules={fieldValidations('SUPPLIERDISPLAYNAME')}
                                ></InputRF>
                            </Grid>
                        )}
                        {columns?.txt_supplier_number?.column_visibility && (
                            <Grid md={6} xs={12} sm={6} sx={{
                                order: columns?.txt_supplier_number?.column_sequence_no,
                                justifyContent: "flex-end",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end"
                            }}>
                                {/* <FormLabelAT></FormLabelAT> */}
                                <Typography level="title-sm">{columns?.txt_supplier_number?.column_display_name_1} : {props?.supplierBasicDetails?.txt_supplier_number}</Typography>
                            </Grid>
                        )}
                        {columns?.ddl_supplier_type_id?.column_visibility && (
                            <Grid md={6} xs={12} sm={6} sx={{ order: columns?.ddl_supplier_type_id?.column_sequence_no }}>
                                <SelectRF name="ddl_supplier_type_id"
                                    rules={fieldValidations('SUPPLIERTYPE')}
                                    isRequired={columns?.ddl_supplier_type_id?.column_not_null}
                                    label={columns?.ddl_supplier_type_id?.column_display_name_1}
                                    title={columns?.ddl_supplier_type_id?.column_tool_tip ?? 'enter supplier number'}>
                                    {
                                        supplierTypes?.data?.map((data: { supplier_type_id: number, supplier_type_code: string }) =>
                                            <Option key={data.supplier_type_id} value={data.supplier_type_id ?? ""}>{data.supplier_type_code}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.swt_status?.column_visibility && (
                            <Grid sm={6} xs={12} md={6}
                                sx={{ order: columns?.swt_status?.column_sequence_no }}>
                                <Stack
                                    direction={"column"}
                                    sx={{
                                        display: "flex",
                                    }}
                                >
                                    <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                                    <SwitchRF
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
                    <Grid md={3.9} sm={3.9} xs={12} container
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <Box>
                            <AvatarUploader
                                uniqueKey={supplierId as unknown as string}
                                variant={'circular'}
                                id={'img_supplier_image'}
                                isDisabled={false}
                                avatar={null}
                                height={'120px'}
                                width={'120px'}
                                handleOnImageSelect={handleOnImageSelect}
                                value={supplierNameWatch as unknown as string}
                                flag="SUPPLIER"
                                reference_id={supplierId as unknown as string}
                            >
                            </AvatarUploader>
                        </Box>

                    </Grid>
                </Grid>

            </LayoutSet1>

        </FormProvider >
    )
}

export default React.memo(Pus_supplier_basic_info_segment);
Pus_supplier_basic_info_segment.displayName = 'Pus_supplier_basic_info_segment';
