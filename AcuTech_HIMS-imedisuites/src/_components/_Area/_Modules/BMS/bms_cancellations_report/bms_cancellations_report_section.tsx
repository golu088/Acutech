"use client";
import {
    containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import { Button, Checkbox, Grid, IconButton, Option, Stack } from "@mui/joy";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import { useQueries, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";

import SearchIcon from "@mui/icons-material/Search";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import InputRF from "@acutech_lib/InputRF";
import { GetAllCancellationsEP } from "@acutech_WEP/Report/BMS/bms_cancellationWEB/bms_cancellationWEB";
import Bms_credit_cancellations_report_seg from "./bms_credit_cancellations_report_seg";
import Bms_receipt_cancellations_report_seg from "./bms_receipt_cancellations_report_seg";
import Bms_discharge_cancellations_report_seg from "./bms_discharge_cancellations_report_seg";
import Bms_return_cancellations_report_seg from "./bms_return_cancellations_report_seg";
import Bms_admission_cancellations_report_seg from "./bms_admission_cancellations_report_seg";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { ICancellationsFormTabs } from "./Ibms_cancellations_report_section";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import Bms_billing_cancellation_report_seg from "./bms_billing_cancellation_report_seg";

ModuleRegistry.registerModules([AllCommunityModule]);
export interface IDefault {
    ddl_select_user: any[];
    dt_from_date: Date | null;
    dt_to_date: Date | null;
    txt_search_key?: string;
    ddl_view: string[];
}
const initValues: IDefault = {
    ddl_select_user: [],
    dt_from_date: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate(),
        0,
        1,
        0,
        0,
    ),
    dt_to_date: new Date(),
    txt_search_key: '',
    ddl_view: [],
};
interface IProps {
    userPermission?: IPermissionData;

}
const Bms_cancellations_report_section = ({
    userPermission,

}: IProps) => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const { handleSubmit, watch, setValue, clearErrors, reset, getValues } =
        formMethods;
    const [selectedView, setSelectedView] = React.useState<string[]>([]);
    const [filterKey, setFilterKey] = React.useState(0);
    const watchFrom = watch("dt_from_date");
    const watchTo = watch("dt_to_date")

    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["bms_cancellations_report"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            let res = await GetUserFormRuleEP("bms_cancellations_report");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });

    if (isFormError) {
        throw new CustomPageLoadError(
            "SERVER_ERROR",
            "E0001",
            "CancellationFormDataQuery",
            "bms_cancellations_report",
            null,
            "System error message",
            "Custom",
            "Oh no! Something went wrong.",
        );
    }

    const segmentColValues: ICancellationsFormTabs | undefined = React.useMemo(() => {
        const segmentValues: ICancellationsFormTabs = {};

        if (!isFormError && formData) {
            for (const [key, value] of Object.entries(formData)) {
                if (Array.isArray(value)) {
                    for (const f_tabs of value) {
                        segmentValues[
                            f_tabs.tab_internal_control_id as unknown as "tab_action_cancellation_report"
                        ] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {
                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {
                                    segmentValues[
                                        f_tabs?.tab_internal_control_id as unknown as "tab_action_cancellation_report"
                                    ]!.columns = Object.fromEntries(ccl);
                                }
                            }
                        }
                    }
                }
            }

            return {
                ...(segmentValues as ICancellationsFormTabs),
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string,
            } as ICancellationsFormTabs;
        }
    }, [formData]);
    const CANCELLATION_TYPES = [
        "ADMISSION",
        "DISCHARGE",
        "RECEIPT",
        "RETURN",
        "CREDIT_MEMO",
        "BILLING"
    ] as const;

    type CancellationType = (typeof CANCELLATION_TYPES)[number];


    const cancellationQueries = useQueries({
        queries: CANCELLATION_TYPES.map((type) => ({
            queryKey: ["AllCancellations", type],
            queryFn: async () => {
                const vValue = getValues();
                // const user = vValue?.ddl_select_user
                //     ? [{ user_id: String(vValue.ddl_select_user) }]
                //     : [];
                const user = vValue?.ddl_select_user
                    ? vValue.ddl_select_user.map(id => ({
                        user_id: id
                    }))
                    : [];

                return await GetAllCancellationsEP(
                    vValue?.dt_from_date
                        ? format(vValue.dt_from_date, "yyyy-MM-dd HH:mm:ss")
                        : "",
                    vValue?.dt_to_date
                        ? format(vValue.dt_to_date, "yyyy-MM-dd HH:mm:ss")
                        : "",
                    JSON.stringify(user),
                    // '',
                    vValue?.txt_search_key ?? "",
                    type,
                    "",
                    true,
                    5,
                    1
                );
            },
        })),
    });


    const [
        admissionQuery,
        dischargeQuery,
        receiptQuery,
        returnQuery,
        creditMemoQuery,
        BillingQuery,
    ] = cancellationQueries;

    const admissionData = admissionQuery.data;
    const dischargeData = dischargeQuery.data;
    const receiptData = receiptQuery.data;
    const returnData = returnQuery.data;
    const creditMemoData = creditMemoQuery.data;
    const BillingData = BillingQuery.data;
    const isAnyLoading = cancellationQueries.some((q) => q.isLoading);
    const isAllSuccess = cancellationQueries.every((q) => q.isSuccess);

    const refetchAll = () => cancellationQueries.forEach((q) => q.refetch());



    const {
        isLoading: isuserForDataLoading,
        data: userForData,
        error: userForDataError,
        isFetching: isuserForDataFetching,
        isError: isuserForDataError,
        isRefetching: isuserForDataRefetching,
        refetch: refetchuserForData,
    } = useQuery({
        queryKey: ["USER_FOR_CANCEL_REPORT", watchFrom, watchTo],
        queryFn: async () => {
            const vValue = getValues();
            const from = FormatDateTIME(vValue?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValue?.dt_to_date)?.split(' ')[0];
            return await GetReportFilterDateWiseListEP(
                from ?? "",
                To ?? "",
                "",
                "",
                "",
                "",
                "",
                "",
                "USER_FOR_CANCEL_REPORT",
                "",
                "",
                "",
                "",
                "",
                true,
                5,
                1,
            );
        },
    });



    const handleOnSearchClick = () => {
        const vValue = getValues();
        const selected = vValue?.ddl_view ?? [];
        setSelectedView(vValue?.ddl_view || []);

        refetchAll();
    };
    const handleOnClearClick = () => {
        reset(initValues);
        setSelectedView([])
        refetchAll();

        setFilterKey(k => k + 1);
    };

    // const viewList = [
    //     { "value": "ADMISSION_CANCEL", "label": "Admission Cancel" },
    //     { "value": "DISCHARGE_CANCEL", "label": "Discharge Cancel" },
    //     { "value": "RECEIPT_CANCEL", "label": "Receipt Cancel" },
    //     { "value": "RETURN_CANCEL", "label": "Return Cancel" },
    //     { "value": "CREDIT_MEMMO_CANCEL", "label": "Credit Memmo" }
    // ];
    const viewList = React.useMemo(() => {
        const fvalue =
            segmentColValues?.tab_action_cancellation_report?.columns?.ddl_view
                ?.column_filter_values;
        console.log("fvalue---", fvalue);
        const filterOption =
            fvalue && fvalue !== "" ? JSON.parse(fvalue) : undefined;
        return filterOption;
    }, [
        segmentColValues?.tab_action_cancellation_report?.columns?.ddl_view,
    ]);

    const segmentVisibility = React.useMemo(() => {
        const isViewSelected = selectedView.length > 0;

        return {
            billing: isViewSelected
                ? selectedView.includes("BILLING_CANCEL")
                : true, // hamesha show

            admission: isViewSelected
                ? selectedView.includes("ADMISSION_CANCEL")
                : (admissionData?.data?.length ?? 0) > 0,

            receipt: isViewSelected
                ? selectedView.includes("RECEIPT_CANCEL")
                : (receiptData?.data?.length ?? 0) > 0,

            return: isViewSelected
                ? selectedView.includes("RETURN_CANCEL")
                : (returnData?.data?.length ?? 0) > 0,

            discharge: isViewSelected
                ? selectedView.includes("DISCHARGE_CANCEL")
                : (dischargeData?.data?.length ?? 0) > 0,

            creditMemo: isViewSelected
                ? selectedView.includes("CREDIT_MEMMO_CANCEL")
                : (creditMemoData?.data?.length ?? 0) > 0,
        };
    }, [
        selectedView,
        admissionData?.data,
        receiptData?.data,
        returnData?.data,
        dischargeData?.data,
        creditMemoData?.data,
        BillingData?.data,
    ]);
    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                    <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
                        <ActionContainer
                            renderFilters={undefined}
                            renderMain={
                                <Grid container sx={containerSpacing2CSS}>
                                    {segmentColValues?.tab_action_cancellation_report?.columns?.ddl_view?.column_visibility && (

                                        <Grid xs={12} sm={3} md={1.5} >
                                            <SelectRF key={`view-${filterKey}`}
                                                label={segmentColValues?.tab_action_cancellation_report?.columns?.ddl_view?.column_display_name_1}
                                                title={segmentColValues?.tab_action_cancellation_report?.columns?.ddl_view?.column_tool_tip}
                                                name="ddl_view"
                                                multiple
                                            >
                                                {viewList?.map(
                                                    (x: { value: string; label: string }) => (
                                                        <Option
                                                            key={x?.value}
                                                            value={x?.value}
                                                            label={x?.label}
                                                        >
                                                            <Checkbox
                                                                overlay
                                                                label={x?.label}
                                                            ></Checkbox>
                                                        </Option>
                                                    ),
                                                )}
                                            </SelectRF>
                                        </Grid>
                                    )}
                                    {segmentColValues?.tab_action_cancellation_report?.columns?.dt_from_date?.column_visibility && (

                                        <Grid xs={12} sm={3} md={1.5} >
                                            <DateTimePickerRF
                                                label={segmentColValues?.tab_action_cancellation_report?.columns?.dt_from_date?.column_display_name_1}
                                                name="dt_from_date"
                                                format={"dd/MM/yyyy hh:mm"}
                                                formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                            />
                                        </Grid>
                                    )}

                                    {segmentColValues?.tab_action_cancellation_report?.columns?.dt_to_date?.column_visibility && (

                                        <Grid xs={12} sm={3} md={1.5}>
                                            <DateTimePickerRF
                                                label={segmentColValues?.tab_action_cancellation_report?.columns?.dt_to_date?.column_display_name_1}
                                                name="dt_to_date"
                                                format={"dd/MM/yyyy hh:mm"}
                                                formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                            />
                                        </Grid>)}
                                    {segmentColValues?.tab_action_cancellation_report?.columns?.ddl_select_user?.column_visibility && (
                                        <Grid xs={12} sm={3} md={1.5}>
                                            <SelectRF key={`user-${filterKey}`} multiple
                                                label={segmentColValues?.tab_action_cancellation_report?.columns?.ddl_select_user?.column_display_name_1}
                                                name="ddl_select_user"
                                            >

                                                {userForData?.data?.map(
                                                    (x: { ddl_user_id: string; User_name: string }) => (
                                                        // <Option key={x?.ddl_user_id} value={x?.ddl_user_id}>
                                                        //     {x?.User_name}
                                                        // </Option>
                                                        <Option
                                                            key={x?.ddl_user_id}
                                                            value={x?.ddl_user_id}
                                                            label={x?.User_name}
                                                        >
                                                            <Checkbox
                                                                overlay
                                                                label={x?.User_name}
                                                            ></Checkbox>
                                                        </Option>
                                                    ),
                                                )}
                                            </SelectRF>
                                        </Grid>)}
                                    {segmentColValues?.tab_action_cancellation_report?.columns?.txt_search_key?.column_visibility && (
                                        <Grid xs={12} sm={3} md={2.5}>
                                            <InputRF
                                                label={segmentColValues?.tab_action_cancellation_report?.columns?.txt_search_key?.column_display_name_1}
                                                name="txt_search_key"
                                            >

                                            </InputRF>
                                        </Grid>)}
                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            {segmentColValues?.tab_action_cancellation_report?.columns?.btn_search?.column_visibility && (
                                                <Button
                                                    sx={{ padding: "5px 10px" }}
                                                    size="sm"
                                                    title={segmentColValues?.tab_action_cancellation_report?.columns?.btn_search?.column_display_name_1}

                                                    loading={isAnyLoading || cancellationQueries.some((q) => q.isFetching)}
                                                    // variant="soft"
                                                    // color="warning"
                                                    startDecorator={<SearchIcon />}
                                                    onClick={handleOnSearchClick}
                                                >
                                                    {segmentColValues?.tab_action_cancellation_report?.columns?.btn_search?.column_display_name_1}
                                                </Button>)}
                                            {segmentColValues?.tab_action_cancellation_report?.columns?.btn_clear?.column_visibility && (
                                                <IconButton
                                                    variant="soft"
                                                    color="danger"
                                                    title={segmentColValues?.tab_action_cancellation_report?.columns?.btn_clear?.column_display_name_1}
                                                    onClick={handleOnClearClick}
                                                    size="sm"
                                                >
                                                    <ClearAllIcon></ClearAllIcon>
                                                </IconButton>)}
                                        </Stack>
                                    </Grid>
                                </Grid>
                            }
                        ></ActionContainer>

                        <Grid container sx={containerSpacing2CSS}>

                            {segmentVisibility.billing && (
                                <Grid xs={12}>
                                    <Bms_billing_cancellation_report_seg
                                        rowCount={Number(BillingData?.data?.length)}
                                        data={BillingData?.data}
                                        loading={BillingQuery.isLoading || BillingQuery.isFetching}
                                    />
                                </Grid>
                            )}
                            {segmentVisibility.admission &&
                                userPermission &&
                                userPermission?.segment_list &&
                                userPermission?.segment_list?.find(
                                    (x: { segment_code?: string }) =>
                                        x?.segment_code === "tab_admission_cancellation",
                                )?.segment_view_allowed && (
                                    <Grid xs={12}>
                                        <Bms_admission_cancellations_report_seg
                                            rowCount={admissionData?.data?.length}
                                            data={admissionData?.data}
                                            loading={admissionQuery.isLoading || admissionQuery.isFetching}
                                        />
                                    </Grid>
                                )}

                            {segmentVisibility.return && userPermission &&
                                userPermission?.segment_list &&
                                userPermission?.segment_list?.find(
                                    (x: { segment_code?: string }) =>
                                        x?.segment_code === "tab_return_cancellations",
                                )?.segment_view_allowed && (
                                    <Grid xs={12}>
                                        <Bms_return_cancellations_report_seg
                                            rowCount={returnData?.data?.length}
                                            data={returnData?.data}
                                            loading={returnQuery.isLoading || returnQuery.isFetching}
                                        />
                                    </Grid>
                                )}
                            {segmentVisibility.receipt && userPermission &&
                                userPermission?.segment_list &&
                                userPermission?.segment_list?.find(
                                    (x: { segment_code?: string }) =>
                                        x?.segment_code === "tab_receipt_cancellation",
                                )?.segment_view_allowed && (
                                    <Grid xs={12}>
                                        <Bms_receipt_cancellations_report_seg
                                            rowCount={receiptData?.data?.length}
                                            data={receiptData?.data}
                                            loading={receiptQuery.isLoading || receiptQuery.isFetching}
                                        />
                                    </Grid>
                                )}
                            {segmentVisibility.discharge && userPermission &&
                                userPermission?.segment_list &&
                                userPermission?.segment_list?.find(
                                    (x: { segment_code?: string }) =>
                                        x?.segment_code === "tab_discharge_cancellation",
                                )?.segment_view_allowed && (
                                    <Grid xs={12}>
                                        <Bms_discharge_cancellations_report_seg
                                            rowCount={dischargeData?.data?.length}
                                            data={dischargeData?.data}
                                            loading={dischargeQuery.isLoading || dischargeQuery.isFetching}
                                        />
                                    </Grid>
                                )}
                            {segmentVisibility.creditMemo && userPermission &&
                                userPermission?.segment_list &&
                                userPermission?.segment_list?.find(
                                    (x: { segment_code?: string }) =>
                                        x?.segment_code === "tab_creditmemo_cancellation",
                                )?.segment_view_allowed && (
                                    <Grid xs={12}>
                                        <Bms_credit_cancellations_report_seg
                                            rowCount={creditMemoData?.data?.length}
                                            data={creditMemoData?.data}
                                            loading={creditMemoQuery.isLoading || creditMemoQuery.isFetching}
                                        />
                                    </Grid>
                                )}

                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack>
        </FormProvider>
    );
};

export default React.memo(Bms_cancellations_report_section);
Bms_cancellations_report_section.displayName =
    "Bms_cancellations_report_section";
