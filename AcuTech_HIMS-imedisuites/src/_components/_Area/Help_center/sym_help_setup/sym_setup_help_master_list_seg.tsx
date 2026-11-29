"use_client";
import * as React from "react";
import { Grid, Option } from "@mui/joy";
import { containerSpacing2CSS, CSSTextStyleU1 } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import InputRF from "@acutech_lib/InputRF";
import { IHelpSetupColumnTabDetails } from "./Isym_help_setup_sec";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { toast } from "react-toastify";
import * as allVs from '@acutech_utils/validationSchema';
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
interface IDefault {
    help_id?: number | null;
    ddl_module_id: number | null;
    ddl_web_page_id: number | null;
    txt_help_code: string;
    txt_help_name: string;
    txt_short_desc: string;
    txt_long_desc: string;
    swt_status: string;
    status_id: number | null;
    help_module_name?: string;
    web_page_name?: string;
    Status_code?: string
}
interface IProps {
    tab_popup_help_setup?: IHelpSetupColumnTabDetails;
    mMasterDetails?: IDefault
    help_id: number | null
    updateProperties?: boolean
}
export interface HelpOption {
    help_id?: number;
    help_code?: string;
    help_name?: string;
}
interface Isaving {
    isSavingLoading: boolean;
    isNewLoading: boolean;
    sectionKey: string;
}
const initVaues: IDefault = {
    help_id: null,
    ddl_module_id: null,
    ddl_web_page_id: null,
    txt_help_code: "",
    txt_help_name: "",
    txt_short_desc: "",
    txt_long_desc: "",
    swt_status: "DRAFT",
    help_module_name: "",
    web_page_name: "",
    status_id: null
};
type AdditionalFieldType = 'Module' | 'Help_Code' | 'Help_Name'
const Sym_setup_help_master_list_seg = ({
    ref,
    tab_popup_help_setup,
    mMasterDetails,
    help_id,
    updateProperties
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {

    const formMethods = useForm<IDefault>({
        defaultValues: initVaues,
    });

    const columns = tab_popup_help_setup?.columns
    const {
        getValues,
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const { data: webPages } = useQuery({
        queryKey: ["WEB_PAGE_poopup"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetCommonValueEP("WEB_PAGE", true, "");
            return res?.data ?? [];
        },
    });
    const { data: modules } = useQuery({
        queryKey: ["SYM_MODULE_poopup"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetCommonValueEP("SYM_MODULE", true, "");
            return res?.data ?? [];
        },
    });
    const { data: status } = useQuery({
        queryKey: ["SYM_HELP_DEPLOYMENT_STATUS"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetStatusValueEP("SYM_HELP_DEPLOYMENT_STATUS");
            return res?.data ?? [];
        },
    });
    React.useEffect(() => {
        if (mMasterDetails) {

            reset(mMasterDetails);
        }

    }, [mMasterDetails])
    // const selectedModuleName = React.useMemo(() => {
    //     const selectedModule = modules?.find((mod: { module_id: number }) => mod.module_id === ddl_module_id);
    //     return selectedModule?.module_name || "";
    // }, [modules, ddl_module_id]);

    // const selectedWebPageName = React.useMemo(() => {
    //     const selectedWebPage = webPages?.find((page: { web_page_id: number }) => page.web_page_id === ddl_web_page_id);
    //     return selectedWebPage?.web_page_name || "";
    // }, [webPages, ddl_web_page_id]);

    const fieldValidations = React.useCallback((Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
            case "Module": {
                return columns?.ddl_module_id?.column_visibility ? {
                    ...allVs[columns?.ddl_module_id?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.ddl_module_id?.column_display_name_1,
                            columns?.ddl_module_id?.column_not_null)

                } : defaultReturn;
            }
            case "Help_Code": {
                return columns?.txt_help_code?.column_visibility ? {
                    ...allVs[columns?.txt_help_code?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_help_code?.column_display_name_1,
                            columns?.txt_help_code?.column_not_null)

                } : defaultReturn;
            }
            case "Help_Name": {
                return columns?.txt_help_name?.column_visibility ? {
                    ...allVs[columns?.txt_help_name?.column_validation_schema_name as 'vsCheckLength']
                        (columns?.txt_help_name?.column_display_name_1,
                            columns?.txt_help_name?.column_not_null)

                } : defaultReturn;
            }
        }
    }, [columns])
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initVaues;
            await handleSubmit(
                (param1: IDefault) => {
                    const selectedModule = modules?.find((mod: { module_id: number }) => mod.module_id === param1.ddl_module_id);
                    const selectedWebPage = webPages?.find((page: { web_page_id: number }) => page.web_page_id === param1.ddl_web_page_id);
                    const StatusId = status?.find((page: { code: string }) => page.code === param1.swt_status);
                    param = {
                        ...param1,
                        help_module_name: selectedModule?.module_name,
                        web_page_name: selectedWebPage?.web_page_name,
                        status_id: StatusId?.id
                    };
                },
                (param: FieldErrors<IDefault>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            setFocus("ddl_module_id")
            reset({ ...initVaues });
        }

    }), [modules, webPages]);
    return (
        <FormProvider {...formMethods}>

            <Grid container sx={{ ...containerSpacing2CSS }}>
                {columns?.ddl_module_id?.column_visibility && (
                    <Grid xs={3}>
                        <SelectRF name="ddl_module_id" label={columns?.ddl_module_id?.column_display_name_1 || "Module Name"}
                            rules={fieldValidations('Module')}
                            disabled={updateProperties}
                            isRequired={columns?.ddl_module_id?.column_not_null}>
                            {modules?.map(
                                (
                                    x: { module_id: number; module_name: string },
                                    index: number
                                ) => (
                                    <Option key={index} value={x.module_id}>
                                        {x.module_name}
                                    </Option>
                                )
                            )}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.ddl_web_page_id?.column_visibility && (
                    <Grid xs={3}>
                        <SelectRF name="ddl_web_page_id"
                            disabled={updateProperties}
                            label={columns?.ddl_web_page_id?.column_display_name_1 || "Web Page Name"}>
                            {webPages?.map(
                                (
                                    x: { web_page_id: number; web_page_name: string },
                                    index: number
                                ) => (
                                    <Option key={index} value={x.web_page_id}>
                                        {x.web_page_name}
                                    </Option>
                                )
                            )}
                        </SelectRF>
                    </Grid>
                )}

                {columns?.txt_help_code?.column_visibility && (
                    <Grid xs={3}>
                        <InputRF name="txt_help_code"
                            inputSx={CSSTextStyleU1}

                            label={columns?.txt_help_code?.column_display_name_1}
                            autoComplete="off"
                            rules={fieldValidations('Help_Code')}
                            isRequired={columns?.txt_help_code?.column_not_null}
                            disabled={help_id ? true : false}
                        ></InputRF>
                    </Grid>
                )}
                {columns?.txt_help_name?.column_visibility && (
                    <Grid xs={3}>
                        <InputRF name="txt_help_name"
                            autoComplete="off"
                            disabled={updateProperties}
                            rules={fieldValidations('Help_Name')}
                            isRequired={columns?.txt_help_name?.column_not_null}
                            label={columns?.txt_help_name?.column_display_name_1}>

                        </InputRF>
                    </Grid>
                )}

                {columns?.txt_short_desc?.column_visibility && (
                    <Grid xs={4}>
                        <TextAreaRF name="txt_short_desc"
                            disabled={updateProperties}
                            label={columns?.txt_short_desc?.column_display_name_1}></TextAreaRF>
                    </Grid>
                )}

                {columns?.txt_long_desc?.column_visibility && (
                    <Grid xs={6}>
                        <TextAreaRF
                            name="txt_long_desc"
                            disabled={updateProperties}
                            label={columns?.txt_long_desc?.column_display_name_1}></TextAreaRF>
                    </Grid>
                )}
                {columns?.swt_status?.column_visibility && (
                    <Grid xs={2}>
                        <SelectRF
                            name="swt_status"
                            disabled={updateProperties}
                            label={columns?.swt_status?.column_display_name_1 || "Status"}>
                            {status?.map(
                                (
                                    x: { id: number; value: string, code: string },
                                    index: number
                                ) => (
                                    <Option key={index} value={x.code}>
                                        {x.value}
                                    </Option>
                                )
                            )}
                        </SelectRF>
                        {/* <Stack direction={"column"} sx={{ display: "flex" }}>
                            <FormLabelAT>{columns?.swt_status?.column_display_name_1}</FormLabelAT>
                            <SwitchRF
                                title={`${"Status"} `}
                                sx={{ display: "flex", alignSelf: "start" }}
                                size="sm"
                                name="swt_status"
                                startDecorator="Inactive"
                                endDecorator="Active" />
                        </Stack> */}
                    </Grid>
                )}

            </Grid>

            {/* </LayoutSet1> */}
        </FormProvider>
    );
};
export default React.memo(Sym_setup_help_master_list_seg);
Sym_setup_help_master_list_seg.displayName = "Sym_setup_help_master_list_seg";
