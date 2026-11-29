"use client";
import {
    containerSpacing2CSS,
    headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import { Button, Grid, IconButton, Option, Stack } from "@mui/joy";
import * as React from "react";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { FormProvider, useForm } from "react-hook-form";
import ButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import Bms_corporate_dues_report_segment from "./bms_corporate_dues_report_segment";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import SwitchRF from "@acutech_lib/SwitchRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetAllDuesReportEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {
    txt_search_key: string;
    ddl_bill_type: string | null;
    ddl_customer: string | null | number;
    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    swt_filter_type?: boolean;
    ddl_admitted_status?: string | null;
    txt_dues_amount?: string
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
    txt_search_key: "",
    swt_filter_type: false,
    dt_from_date: new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        0,  // hours
        1,  // minutes
        0,  // seconds
        0   // milliseconds
    ),

    dt_to_date: new Date(),
    ddl_bill_type: 'OPD',
    ddl_customer: null,
    ddl_admitted_status: '',
    txt_dues_amount: ''
};
const Bms_corporate_dues_report_section = () => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
    } = formMethods;
    const watchbilltype = watch("ddl_bill_type")
    const watchFrom = watch("dt_from_date");
    const watchswitch = watch("swt_filter_type");
    const watchTo = watch("dt_to_date");
    const { data: Status,

    } = useQuery({
        queryKey: ["Status"],
        queryFn: async () => {

            return await GetStatusValueEP("EMR_IPD_ENCOUNTER_STATUS");
        },
    });
    const filteredStatus = React.useMemo(() => {
        if (!Status) return [];

        return Status?.data?.filter(
            (item: { code: string }) => item.code !== "CANCELLED"
        );
    }, [Status?.data]);
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };
    const {
        data: billTypeList,
    } = useQuery({
        queryKey: ["BILL_TYPE", watchFrom, watchswitch, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();

            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date) : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date) : '';
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', '', '', '', 'BILL_TYPE', '', '', '', vValues?.txt_search_key ?? '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: GetCustomerList,
        refetch: refetchCustomerList,
        isFetching: isCustomerFetching,
        isLoading: CustomerLoding,
        isError: isCustomerError,
    } = useQuery({
        queryKey: ["Customer", watchFrom, watchswitch, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();

            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date) : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date) : '';
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', '', '', '', 'CUSTOMER_LIST', '', '', '', vValues?.txt_search_key ?? '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: GetDuesReportList,
        refetch: refetchDuesReportList,
        isFetching: isDuesReportFetching,
        isLoading: DuesReportLoding,
        isError: isDuesReportError,
    } = useQuery({
        queryKey: ["DuesReport",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const dateRange = vValues?.swt_filter_type === false ? true : false
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date) : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date) : '';
            const Bill_type = vValues?.ddl_bill_type === 'IPD' ? 'CAT120' : vValues?.ddl_bill_type === 'OPD' ? 'CAT130' : '';
            const AdmittedStatus = (vValues?.ddl_bill_type === 'IPD' || vValues?.ddl_bill_type === 'OPD') ? (vValues?.ddl_admitted_status === 'ADMITTED' ? 'ADMITTED' : vValues?.ddl_admitted_status === 'RELEASED' ? "RELEASED" : "ALL") : 'ALL'
            return await GetAllDuesReportEP(dateRange, AdmittedStatus, vValues?.txt_dues_amount ?? '', vValues?.ddl_customer ?? '', from, To, Bill_type, vValues?.txt_search_key ?? '',
                '', true, 5, 1, 'REPORT'
            );
        },
    });
    React.useEffect(() => {
        if (billTypeList?.length) {
            setValue("ddl_bill_type", "OPD");
        }
    }, [billTypeList, setValue]);
    const handleOnSearchClick = () => {
        refetchDuesReportList();
    };
    const handleOnClearClick = () => {
        reset({
            txt_search_key: "",
            swt_filter_type: false,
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
            ddl_bill_type: 'OPD',
            ddl_customer: null,
        });
        refetchDuesReportList();
    };
    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                    <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
                        <ActionContainer
                            renderFilters={undefined}
                            renderMain={
                                undefined
                            }
                        >
                            <Stack about="actionstack" sx={headerStackFluid1CSS}>
                                <Grid container sx={{ ...containerSpacing2CSS }} md={12}>
                                    <Grid sm={1.2}>
                                        <SwitchRF
                                            sx={{
                                                marginTop: 1.5,
                                                transform: "scale(0.95)",
                                            }}


                                            name="swt_filter_type"
                                            startDecorator={"Between"}
                                            endDecorator={"All"}
                                            size="sm"
                                        // sx={{
                                        //   alignSelf: "center",
                                        // }}
                                        ></SwitchRF>
                                    </Grid>
                                    {watchswitch === false && (
                                        <>
                                            <Grid sm={2}>
                                                <DateTimePickerRF name="dt_from_date" label={"From Date"}
                                                    format={"dd/MM/yyyy HH:mm"}
                                                    formControlSx={{
                                                        "& .MuiInput-root": {
                                                            width: "100%",
                                                        },
                                                    }}
                                                // ampm={false}
                                                ></DateTimePickerRF>
                                            </Grid>
                                            <Grid sm={2}>
                                                <DateTimePickerRF name="dt_to_date" label={"To Date"}
                                                    format={"dd/MM/yyyy HH:mm"}
                                                    formControlSx={{
                                                        "& .MuiInput-root": {
                                                            width: "100%",
                                                        },
                                                    }}
                                                // ampm={false}
                                                ></DateTimePickerRF>
                                            </Grid></>)}
                                    <Grid sm={!watchswitch ? 3.5 : watchbilltype === 'OPD' ? 4 : 3}>
                                        <SelectRF name={"ddl_customer"} label={"Sponsor Name"}>
                                            <Option value={null}>--Select All--</Option>
                                            {GetCustomerList?.data?.map((data: { customer_id: number, customer_name: string }, index: number) => (
                                                <Option key={data?.customer_id} value={data?.customer_id}>
                                                    {data?.customer_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={!watchswitch ? 1.5 : 2.5}>
                                        <SelectRF name={"ddl_bill_type"} label={"BillType"}>
                                            <Option value={null}>All</Option>
                                            {billTypeList?.data?.map((data: { billing_category_id: number, billing_category_name: string }, index: number) => (
                                                <Option key={data?.billing_category_id} value={data?.billing_category_name}>
                                                    {data?.billing_category_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    {watchbilltype !== 'OPD' && (
                                        <Grid sm={!watchswitch ? 1.5 : 2.5}>
                                            <SelectRF name={"ddl_admitted_status"} label={"Admitted Status"}>
                                                <Option value={''}>All</Option>
                                                {filteredStatus?.map((data: { code: string, id: number }, index: number) => (
                                                    <Option key={data?.id} value={data?.code}>
                                                        {data?.code}
                                                    </Option>
                                                ))}
                                            </SelectRF>
                                        </Grid>
                                    )}

                                    <Grid sm={!watchswitch ? 1.5 : watchbilltype === 'OPD' ? 4 : watchbilltype === 'IPD' ? 2.5 : 2.5}>
                                        <InputRF label={"Dues Amount ≥"} name='txt_dues_amount' thousand_separator></InputRF>
                                    </Grid>

                                    <Grid sm={!watchswitch ? 3 : 4}>
                                        <InputRF
                                            name="txt_search_key"
                                            label="Search Key"

                                        ></InputRF>
                                    </Grid>
                                    <Grid sm={!watchswitch ? 0.5 : 0.5} sx={{ marginTop: 1 }}>
                                        {/* <Grid sm={4} xs={12} md={4} sx={{ marginTop: 1.5 }}> */}
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isDuesReportFetching}
                                                sx={{ flexGrow: 1 }}
                                                startDecorator={<SearchIcon />}>{"Search"}</Button>
                                            <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClearClick}>
                                                <ClearAllIcon></ClearAllIcon>
                                            </IconButton>
                                        </Stack>
                                        {/* </Grid> */}
                                        {/* <Stack
                                            sx={{
                                                flexDirection: "row",
                                                justifyContent: "space-between",
                                                columnGap: 0.5,
                                                marginTop: 1.3
                                            }}
                                        >
                                            <IconButton
                                                onClick={handleOnSearchClick}
                                                loading={isDuesReportFetching}
                                                variant="soft"
                                                color="warning"

                                            >
                                                <SearchIcon></SearchIcon>
                                            </IconButton>
                                            <IconButton
                                                variant="soft"
                                                color="danger"
                                                onClick={handleOnClearClick}
                                            >
                                                <ClearAllIcon></ClearAllIcon>
                                            </IconButton>
                                        </Stack> */}
                                    </Grid>

                                </Grid>
                                {/* <ButtonContainer
                                    P_ButtonSet={{
                                        isNewVisible: false,
                                        isSaveVisible: false,
                                        isPrintVisible: true,
                                        isExportVisible: true,
                                        isSaveandNewVisible: false,
                                    }}
                                    handleOnSubheaderButtonClick={
                                        handleOnSubheaderButtonClick
                                    }
                                ></ButtonContainer> */}
                            </Stack>

                        </ActionContainer>

                        <Grid container sx={containerSpacing2CSS}>
                            <Grid xs={12}>
                                <Bms_corporate_dues_report_segment
                                    watchbilltype={watchbilltype}
                                    SessionUser={SessionUser}
                                    loading={DuesReportLoding || isDuesReportFetching}
                                    GetDuesReportList={GetDuesReportList?.data} />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_corporate_dues_report_section);
Bms_corporate_dues_report_section.displayName = "Bms_corporate_dues_report_section";
