"use client";
import {
    containerSpacing2CSS,
    headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import { Button, Checkbox, Grid, IconButton, Option, Stack } from "@mui/joy";
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { FormProvider, useForm } from "react-hook-form";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentItemWiseRevenueReportEP, GetIPDCollectionSummaryDepartmentWiseEP, GetMultipleCollectionSummaryBillWiseEP, GetOPDBillingReportEP, GetOPDCollectionSummaryDepartmentWiseEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import InputRF from "@acutech_lib/InputRF";
import Bms_opd_billing_details_report_segment from "./bms_opd_billing_details_report_segment";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {

    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    txt_search_key?: string;
    ddl_doctor?: string[];
    ddl_receipt_mode?: string[];
    ddl_department?: string[];
    swt_include_creditmemo?: boolean;
}
export interface ISessionUser {
    action?: string;
    doctor_id?: number;
    email_id?: string;
    error?: string;
    first_name?: string;
    full_name?: string;
    installation_id?: number;
    isLoggedIn?: boolean;
    org_code?: string;
    org_id?: number;
    selected_location_id?: number;
    selected_org_id?: number;
    user_id?: number;
    user_name?: string;
    user_type?: string;
}

const now = new Date();

const initValues: IinitValues = {

    dt_from_date: new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,
        1,
        0,
        0
    ),

    dt_to_date: new Date(),
    ddl_doctor: [],
    ddl_receipt_mode: [],
    ddl_department: [],
    txt_search_key: '',
    swt_include_creditmemo: true
};
const Bms_itemwise_summary_report_section = () => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const [filterKey, setFilterKey] = React.useState(0);
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
    } = formMethods;
    const watchFrom = watch("dt_from_date");
    const watchTo = watch("dt_to_date");
    const includeWatch = watch("swt_include_creditmemo")
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };
    const {
        data: PaymentMode,
        refetch: refetchPaymentMode,
        isFetching: isPaymentModeFetching,
        isLoading: PaymentModeLoding,
        isError: isPaymentModeError,
    } = useQuery({
        queryKey: ["PaymentMode", watchFrom, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_ids = [{ "billing_category_code": "CAT130" }]
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', JSON.stringify(billing_category_ids) ?? '', '', '', 'DAILY_CASH_PAYMENT_MODE', '', '', '', '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: Department,
        refetch: refetchDepartment,
        isFetching: isDepartmentFetching,
        isLoading: DepartmentLoding,
        isError: isDepartmentError,
    } = useQuery({
        queryKey: ["Department", watchFrom, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_ids = [{ "billing_category_code": "CAT130" }]
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', JSON.stringify(billing_category_ids) ?? '', '', '', 'DEPARTMENT', '', '', '', '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: Doctor,
        refetch: refetchDoctor,
        isFetching: isDoctorFetching,
        isLoading: DoctorLoding,
        isError: isDoctorError,
    } = useQuery({
        queryKey: ["Doctor", watchFrom, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_ids = [{ "billing_category_code": "CAT130" }]
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
            return await GetReportFilterDateWiseListEP(from, To, '', '',
                JSON.stringify(department_ids) ?? "", JSON.stringify(billing_category_ids) ?? '', '', '', 'DOCTOR', '', '', '', '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: GetOPDBillingReport,
        refetch: refetchGetOPDBillingReport,
        isFetching: isGetOPDBillingReportFetching,
        isLoading: GetOPDBillingReportLoding,
        isError: isGetOPDBillingReportError,
    } = useQuery({
        queryKey: ["GetOPDBillingReport",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : [];
            const doctor_ids = vValues?.ddl_doctor?.length ? vValues.ddl_doctor?.map((item: any) => ({ employee_id: item, })) : [];
            const receipt_mode_ids = vValues?.ddl_receipt_mode?.length ? vValues.ddl_receipt_mode?.map((item: any) => ({ receipt_mode_id: item, })) : [];
            return await GetOPDBillingReportEP(from ?? '', To ?? '',
                JSON.stringify(department_ids) ?? '',
                JSON.stringify(doctor_ids) ?? '',
                JSON.stringify(receipt_mode_ids) ?? '',
                '', '', true, 5, 1, vValues?.txt_search_key
            );
        },
    });


    const handleOnSearchClick = () => {
        refetchGetOPDBillingReport();
    };
    const handleOnClearClick = () => {
        reset({ ...initValues });
        setFilterKey(k => k + 1);
        refetchGetOPDBillingReport();
    };

    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                    <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
                        <ActionContainer
                            renderFilters={undefined}
                            renderMain={undefined}>
                            <Stack about="actionstack" sx={headerStackFluid1CSS}>
                                <Grid container sx={{ ...containerSpacing2CSS }} md={12} >

                                    <Grid sm={1.5}>
                                        <DatePickerRF name="dt_from_date" label={"From Date"}
                                            format={"dd/MM/yyyy"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DatePickerRF>
                                    </Grid>
                                    <Grid sm={1.5}>
                                        <DatePickerRF name="dt_to_date" label={"To Date"}
                                            format={"dd/MM/yyyy"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DatePickerRF>
                                    </Grid>
                                    {/* <Grid sm={2}>
                                        <SelectRF name={"ddl_department"} label={"Department"} multiple key={`dept-${filterKey}`}
                                            onBlur={() => { refetchDoctor(); }}
                                        >
                                            {Department?.data?.map((data: { department_id: number, department_name: string }, index: number) => (


                                                <Option
                                                    key={data?.department_id}
                                                    value={data?.department_id}
                                                    label={data?.department_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.department_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={2}>
                                        <SelectRF name={"ddl_doctor"} label={"Doctor"} multiple key={`doc-${filterKey}`}>
                                            {Doctor?.data?.map((data: { employee_id: number, employee_name: string }, index: number) => (

                                                <Option
                                                    key={data?.employee_id}
                                                    value={data?.employee_id}
                                                    label={data?.employee_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.employee_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={2}>
                                        <SelectRF name={"ddl_receipt_mode"} label={"Payment Mode"} multiple key={`mode-${filterKey}`}>
                                            {PaymentMode?.data?.map((data: { mode: string, mode_id?: number }, index: number) => (

                                                <Option
                                                    key={data?.mode_id}
                                                    value={data?.mode_id}
                                                    label={data?.mode}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.mode}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid> */}
                                    <Grid sm={1.5}>
                                        <InputRF name={"txt_search_key"} label={"Search"} autoComplete="off">

                                        </InputRF>
                                    </Grid>
                                    <Grid sm={1.5}>
                                        <FormLabelAT>Include CreditMemo</FormLabelAT>
                                        <SwitchRF
                                            sx={{
                                                // marginTop: 1.5,
                                                transform: "scale(0.95)",
                                            }}


                                            name="swt_include_creditmemo"
                                            size="sm"
                                        ></SwitchRF>
                                    </Grid>

                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isGetOPDBillingReportFetching}
                                                sx={{ flexGrow: 1 }}
                                                startDecorator={<SearchIcon />}>{"Search"}</Button>
                                            <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClearClick}>
                                                <ClearAllIcon></ClearAllIcon>
                                            </IconButton>
                                        </Stack>
                                    </Grid>

                                </Grid>
                            </Stack>

                        </ActionContainer>

                        <Grid container sx={containerSpacing2CSS}>
                            <Grid xs={12}>
                                <Bms_opd_billing_details_report_segment
                                    loading={GetOPDBillingReportLoding || isGetOPDBillingReportFetching}
                                    GetOPDBillingReport={GetOPDBillingReport?.data}
                                    includeWatch={includeWatch}
                                />
                            </Grid>

                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_itemwise_summary_report_section);
Bms_itemwise_summary_report_section.displayName = "Bms_itemwise_summary_report_section";
