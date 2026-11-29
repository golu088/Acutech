import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import AvatarUploader, { IAvatarBox } from '@acutech_lib/AvatarUploader';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import { compressImage, fileToBase64, getImageFormat } from '@acutech_utils/appConstants';
import * as allVs from "@acutech_utils/validationSchema";
import { Box, Grid, Option, Stack, Tooltip } from '@mui/joy';
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { IBankFormTabs } from './ISym_bank_form_section';
import AssuredWorkloadIcon from '@mui/icons-material/AssuredWorkload';
import { useQuery } from '@tanstack/react-query';
import { GetBankAccountDetails, GetBankAccountList, GetBankList, GetBanksDetails } from '@acutech_WEP_MASTER/SYM/sym_banksWEB/sym_banksWEB';
import { IBankDetails, IQuickCode } from './ISym_bank';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { IBankDetailsRef } from './sym_bank_sec';
type AdditionalFieldType =
    | "BANKNAME"
    | "BANKCODE"
    | "BANKDISPLAYNAME"
    | "BANKPRINTNAME"
    | "BANKTYPE"
    | "ROUTINGNUMBER"
    | "ACCOUNTDESCRIPTION"
    | "BRANCHNAME"
    ;
export interface ISym_bank_details {
    isNew?: boolean
    img_bank_name_image?: string | null,
    txt_bank_name?: string,
    txt_bank_code?: string,
    txt_bank_display_name?: string,
    txt_bank_print_name?: string,
    ddl_bank_type?: string,
    txt_branch_name?: string,
    txt_routing_number?: string,
    txt_discription?: string,
    swt_status?: boolean,
}
const initValues: ISym_bank_details = {
    img_bank_name_image: null,
    txt_bank_name: "",
    txt_bank_code: "",
    txt_bank_display_name: "",
    txt_bank_print_name: "",
    ddl_bank_type: "",
    txt_branch_name: "",
    txt_routing_number: "",
    txt_discription: "",
    swt_status: true,
    isNew: false,
}
interface IProps {
    segmentColValues: IBankFormTabs | undefined,
    bank_details_id?: number | null
    ref: React.RefObject<IBankDetailsRef|null>
}
const Sym_bank_details_seg = ({ segmentColValues, bank_details_id ,ref}: IProps ) => {
    const formMethods = useForm<ISym_bank_details>({
        defaultValues: initValues,
    });
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
        formState: { isValid: fromIsValid },
    } = formMethods;

 
    let columns = segmentColValues?.tab_bank?.columns;
    console.log("columns...", watch("img_bank_name_image"));
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
                case "BANKNAME": {
                    return columns?.txt_bank_name?.column_visibility &&
                        columns?.txt_bank_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_bank_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_bank_name?.column_display_name_1,
                                columns?.txt_bank_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "BANKCODE": {
                    return columns?.txt_bank_code?.column_visibility &&
                        columns?.txt_bank_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_bank_code
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_bank_code?.column_display_name_1,
                                columns?.txt_bank_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "BANKDISPLAYNAME": {
                    return columns?.txt_bank_display_name?.column_visibility &&
                        columns?.txt_bank_display_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_bank_display_name
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.txt_bank_display_name?.column_display_name_1,
                                columns?.txt_bank_display_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "BANKPRINTNAME": {
                    return columns?.txt_bank_print_name?.column_visibility &&
                        columns?.txt_bank_print_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_bank_print_name
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_bank_print_name?.column_display_name_1,
                                columns?.txt_bank_print_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
                case "BANKTYPE": {
                    return columns?.ddl_bank_type?.column_visibility &&
                        columns?.ddl_bank_type?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_bank_type
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.ddl_bank_type?.column_display_name_1,
                                columns?.ddl_bank_type?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "ROUTINGNUMBER": {
                    return columns?.txt_routing_number?.column_visibility &&
                        columns?.txt_routing_number?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_routing_number
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.txt_routing_number?.column_display_name_1,
                                columns?.txt_routing_number?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }

                case "BRANCHNAME": {
                    return columns?.txt_branch_name?.column_visibility &&
                        columns?.swt_status?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.swt_status
                                    ?.column_validation_schema_name as "vsCheckLength"
                            ](
                                columns?.swt_status?.column_display_name_1,
                                columns?.swt_status?.column_not_null
                            ),
                        }
                        : defaultReturn;
                }
            }
        },
        [columns]
    );
    console.log("bankDetailsIdww", bank_details_id)
   
    const {
            data: banksDetails,
            isLoading: isbanksDetailsLoading,
            error: banksDetailsError,
            isFetching: isbanksDetailsFetching,
            isError: isbanksDetailsError,
            isRefetching: isbanksDetailsRefetching,
            refetch: refetchbanksDetails
        } = useQuery({
            queryKey: ["banksDetailsKey",bank_details_id],
            refetchOnWindowFocus: false,
            queryFn: async () => {
    
                let res = await GetBanksDetails(bank_details_id??null, true);
    
                if (res) {
                    return res.data;
                } else {
                    return {}
                }
            },
        });
        
        const {
                data: BankType,
        
            } = useQuery({
                queryKey: ["BankTypeKey"],
                queryFn: async () => {
                    let res = await GetQuickCodesEP("SYM_BANK_TYPES", true, 5, 1);
                    if (res) {
                        return res.data;
                    } else {
                        return {}
                    }
                },
            });
   
    React.useEffect(() => {
        if (banksDetails?.length>0) {
            let bankDetailsId = banksDetails?.find((item:IBankDetails) => item?.bank_id === Number(bank_details_id))
            reset({

                txt_bank_name: bankDetailsId?.txt_bank_name,
                txt_bank_code: bankDetailsId?.txt_bank_code,
                txt_bank_display_name: bankDetailsId?.txt_bank_display_name,
                txt_bank_print_name: bankDetailsId?.txt_bank_print_name,
                ddl_bank_type: bankDetailsId?.ddl_bank_type,
                txt_branch_name: bankDetailsId?.txt_branch_name,
                txt_routing_number: bankDetailsId?.txt_routing_number,
                txt_discription: bankDetailsId?.txt_discription,
                swt_status: bankDetailsId?.swt_status,

            })
        }
    }, [banksDetails])
    const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
        if (data?.eventType === "SELECT") {

            let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
            const result = await fileToBase64(comp_img as File).catch((e) => Error(e));

            if (result instanceof Error) {
                return;
            }
            setValue("img_bank_name_image", result as unknown as string);
            setValue("isNew", true)
        } else {
            setValue("img_bank_name_image", null);
        }
    }, []);
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                let param = {};
                let isValidated = false
                await handleSubmit(
                    (param1: ISym_bank_details) => {
                        param = param1
                    },
                    (param: FieldErrors<ISym_bank_details>) => {
                        const fieldError = Object.keys(param)[0] as unknown as ISym_bank_details;
                        const eProperty = fieldError as unknown as keyof FieldErrors<ISym_bank_details>;
                        isValidated = true;
                        toast.error(param[eProperty]?.message);
                    }
                )();
                return { isValidated, param };
            },
            clearAll: async () => {
                reset({ ...initValues })
            }
        }),
        []
    );
    return (

        <FormProvider {...formMethods}>
            <LayoutSet1
            widgetIcon={
                <AssuredWorkloadIcon/>
            }
                title={segmentColValues?.tab_bank?.tab_display_name_1}

            >
                <Grid container
                    flexDirection={{ xs: 'column-reverse', md: 'row', lg: 'row' }}
                >
                    <Grid xs={12} sm={8} container sx={{ ...containerSpacing2CSS }}>
                        {
                            columns?.txt_bank_name?.column_visibility && (

                                <Grid sx={{order:columns?.txt_bank_name?.column_sequence_no}} xs={6} sm={6}>
                                    <Tooltip title={columns?.txt_bank_name?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("BANKNAME")}
                                            isRequired={columns?.txt_bank_name?.column_not_null}
                                            name="txt_bank_name" title={columns?.txt_bank_name?.column_tool_tip !== null ? columns?.txt_bank_name?.column_tool_tip : ""} label={columns?.txt_bank_name?.column_display_name_1}> </InputRF>
                                    </Tooltip>

                                </Grid>
                            )
                        }
                        {
                            columns?.txt_bank_code?.column_visibility && (
                                <Grid sx={{order:columns?.txt_bank_code?.column_sequence_no}} xs={6} sm={6}>

                                    <InputRF autoComplete='off'
                                        rules={fieldValidations("BANKCODE")}
                                        isRequired={columns?.txt_bank_code?.column_not_null}
                                        name="txt_bank_code" title={columns?.txt_bank_code?.column_tool_tip !== null ? columns?.txt_bank_code?.column_tool_tip : ""} label={columns?.txt_bank_code?.column_display_name_1}> </InputRF>

                                </Grid>
                            )}
                        {
                            columns?.txt_bank_display_name?.column_visibility && (
                                <Grid sx={{order:columns?.txt_bank_display_name?.column_sequence_no}} xs={6} sm={6}>
                                    <Tooltip title={columns?.txt_bank_display_name?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("BANKDISPLAYNAME")}
                                            isRequired={columns?.txt_bank_display_name?.column_not_null}
                                            title={columns?.txt_bank_code?.column_tool_tip !== null ? columns?.txt_bank_code?.column_tool_tip : ""} name="txt_bank_display_name" label={columns?.txt_bank_display_name?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.txt_bank_print_name?.column_visibility && (
                                <Grid sx={{order:columns?.txt_bank_print_name?.column_sequence_no}} xs={6} sm={6}>
                                    <Tooltip title={columns?.txt_bank_print_name?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("BANKPRINTNAME")}
                                            isRequired={columns?.txt_bank_print_name?.column_not_null}
                                            title={columns?.txt_bank_code?.column_tool_tip !== null ? columns?.txt_bank_code?.column_tool_tip : ""} name="txt_bank_print_name" label={columns?.txt_bank_print_name?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }
                        {
                            columns?.ddl_bank_type?.column_visibility && (
                                <Grid sx={{order:columns?.ddl_bank_type?.column_sequence_no}} xs={6} sm={6}>
                                    <Tooltip title={columns?.ddl_bank_type?.column_tool_tip}>
                                        <SelectRF
                                            rules={fieldValidations("BANKTYPE")}
                                            isRequired={columns?.ddl_bank_type?.column_not_null}
                                            name="ddl_bank_type" title={columns?.ddl_bank_type?.column_tool_tip !== null ? columns?.ddl_bank_type?.column_tool_tip : ""} label={columns?.ddl_bank_type?.column_display_name_1}>
                                            {
                                                BankType?.map((item:IQuickCode) => (
                                                    <Option key={item?.quick_code_value_id} value={item?.code}>{item?.description}</Option>
                                                ))
                                            }
                                        </SelectRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }

                        {
                            columns?.txt_account_discription?.column_visibility && (
                                <Grid sx={{order:columns?.txt_account_discription?.column_sequence_no}} xs={6} sm={6}>
                                    <Tooltip title={columns?.txt_account_discription?.column_tool_tip}>
                                        <InputRF autoComplete='off'
                                            rules={fieldValidations("ACCOUNTDESCRIPTION")}
                                            isRequired={columns?.txt_account_discription?.column_not_null}
                                            title={columns?.txt_account_discription?.column_tool_tip !== null ? columns?.txt_account_discription?.column_tool_tip : ""} name="txt_discription" label={columns?.txt_account_discription?.column_display_name_1}> </InputRF>
                                    </Tooltip>
                                </Grid>
                            )
                        }

                        {columns?.swt_status?.column_visibility && (
                            <Grid sm={6} xs={12} md={6}
                                sx={{ order: columns?.swt_status?.column_sequence_no ,display:"flex",justifyContent:"start",alignItems:"start"}} >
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
                    <Grid xs={12} sm={3.7} container
                        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                        <Box>
                            <AvatarUploader
                                placeholder={'EEEEEE'}
                                variant={'circular'}
                                id={'img_supplier_image'}
                                avatar={Number(bank_details_id) > 0 ? getImageFormat('SUPPLIER ', Number(bank_details_id)) : null}
                                isDisabled={false}
                                // height={'120px'}
                                // width={'120px'}
                                handleOnImageSelect={handleOnImageSelect}>
                            </AvatarUploader>
                        </Box>
                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>

    )
}
export default React.memo(Sym_bank_details_seg);
Sym_bank_details_seg.displayName="Sym_bank_details_seg"