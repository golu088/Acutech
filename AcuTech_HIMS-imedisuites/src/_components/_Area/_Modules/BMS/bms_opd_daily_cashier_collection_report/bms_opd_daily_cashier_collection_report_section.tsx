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
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import Bms_opd_daily_cashier_collection_report_segment from "./bms_opd_daily_cashier_collection_report_segment";
import { GetIPDDailyCashierCollectionSummaryEP, GetOPDCompDailyCashierCollectionSummaryEP, GetOpdDailyCashierCollectionEP, GetOPDDailyCashierCollectionSummaryEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import SwitchRF from "@acutech_lib/SwitchRF";



ModuleRegistry.registerModules([AllCommunityModule]);

const dummyProps = {
    GetOpdCashierCollection: {
        action: "success",
        title: "3 Data Found.",
        data: [
            {
                total_cash: 19356.00,
                credit_card_total: 2500.00,
                UPI_total: 4200.00,
                debit_card_total: 1500.00,
                Cheque_total: 1000.00,
                return_amount: 6660.00,
                total: 28556.00,
            },
        ],
    },
    OpdCashierRowGridData: {
        action: "success",
        title: "3 Data Found.",
        data: [
            {
                receipt_date: "01/06/2026",
                cashier_name: "system system",
                cash: 19356.00,
                credit_card: 2500.00,
                UPI: 4200.00,
                debit_card: 1500.00,
                cheque: 1000.00,
                total: 28556.00,
                return_amount: 6660.00,
                created_by: 1,
            },
            {
                receipt_date: "01/06/2026",
                cashier_name: "John Doe",
                cash: 12000.00,
                credit_card: 1800.00,
                UPI: 3500.00,
                debit_card: 1000.00,
                cheque: 500.00,
                total: 18800.00,
                return_amount: 1200.00,
                created_by: 2,
            },
            {
                receipt_date: "01/06/2026",
                cashier_name: "Jane Smith",
                cash: 15000.00,
                credit_card: 3000.00,
                UPI: 2500.00,
                debit_card: 2000.00,
                cheque: 1500.00,
                total: 24000.00,
                return_amount: 800.00,
                created_by: 3,
            },
        ],
    },

    GetIpdCashierCollection: {
        action: "success",
        title: "1 Data Found.",
        data: [
            {
                Cash_Total: 45000.00,
                credit_card_total: 12000.00,
                UPI_Total: 18000.00,
                debit_card_total: 5000.00,
                cheque_total: 3000.00,
                total: 83000.00,
                total_return_amount: 2500.00,
            },
        ],
    },

    GetSponsorCashierCollection: {
        action: "success",
        title: "1 Data Found.",
        data: [
            {
                total_cash: 8500.00,
                credit_card_total: 3000.00,
                UPI_total: 4500.00,
                debit_card_total: 1000.00,
                Cheque_total: 2000.00,
                return_amount: 500.00,
                total: 19000.00,
            },
        ],
    },
};
interface IinitValues {

    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_user?: any[];
    swt_filter_type?: boolean;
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
    ddl_user: [],
    swt_filter_type: false

};

const Bms_opd_daily_cashier_collection_report_section = () => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const [filterKey, setFilterKey] = React.useState(0);
    const [onlyShowOpdTotal, setOnlyShowOpdTotal] = React.useState(false);
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
    } = formMethods;
    const watchFrom = watch("dt_from_date");
    const watchswitch = watch("swt_filter_type")
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };

    const {
        data: GetUser,
        refetch: refetchUser,
        isFetching: isUserFetching,
        isLoading: UserLoding,
        isError: isUserError,
    } = useQuery({
        queryKey: ["User", watchFrom],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date);
            const To = FormatDateTIME(vValues?.dt_from_date);
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', '', '', '', 'DAILY_CASH_USER_FOR', '', '', '', '',
                '', true, 5, 1
            );
        },
    });
    const {
        data: OpdDailyCashierCollection,
        refetch: refetchOpdDailyCashierCollection,
        isFetching: isOpdDailyCashierCollectionFetching,
        isLoading: OpdDailyCashierCollectionLoding,
        isError: isOpdDailyCashierCollectionError,
    } = useQuery({
        queryKey: ["OpdDailyCashierCollection", watchFrom],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            // const user_ids = JSON.stringify([
            //     { user_id: 1 }
            // ]);

            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: item, })) : '';
            return await GetOpdDailyCashierCollectionEP(from ?? '', To ?? '', 'OPD',
                //  user_ids,
                JSON.stringify(user_ids),
                "", true, 5, 1);
        },
    });
    const {
        data: OPDDailyCashierCollectionSummary,
        refetch: refetchOPDDailyCashierCollectionSummary,
        isFetching: isOPDDailyCashierCollectionSummaryFetching,
        isLoading: OPDDailyCashierCollectionSummaryLoding,
        isError: isOPDDailyCashierCollectionSummaryError,
    } = useQuery({
        queryKey: ["OPDDailyCashierCollectionSummary", watchFrom],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: item, })) : '';
            // const user_ids = JSON.stringify([
            //     { user_id: 1 }
            // ]);

            return await GetOPDDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'OPD',
                JSON.stringify(user_ids),
                // user_ids,
                "", true, 5, 1);
        },
    });
    const {
        data: OPDCompDailyCashierCollectionSummary,
        refetch: refetchOPDCompDailyCashierCollectionSummary,
        isFetching: isOPDCompDailyCashierCollectionSummaryFetching,
        isLoading: OPDCompDailyCashierCollectionSummaryLoding,
        isError: isOPDCompDailyCashierCollectionSummaryError,
    } = useQuery({
        queryKey: ["OPDCompDailyCashierCollectionSummary", watchFrom],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: String(item), })) : '';
            // const user_ids = JSON.stringify([
            //     { user_id: 1 }
            // ]);

            return await GetOPDCompDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'comp',
                JSON.stringify(user_ids),
                // user_ids,
                "", true, 5, 1);
        },
    });
    const {
        data: IPDDailyCashierCollectionSummary,
        refetch: refetchIPDDailyCashierCollectionSummary,
        isFetching: isIPDDailyCashierCollectionSummaryFetching,
        isLoading: IPDDailyCashierCollectionSummaryLoding,
        isError: isIPDDailyCashierCollectionSummaryError,
    } = useQuery({
        queryKey: ["IPDDailyCashierCollectionSummary", watchFrom],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: String(item), })) : '';
            // const user_ids = JSON.stringify([
            //     { user_id: 1 }
            // ]);

            return await GetIPDDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'IPD',
                JSON.stringify(user_ids),
                // user_ids,
                "", true, 5, 1);
        },
    });
    const handleOnSearchClick = () => {
        const vValues = getValues();
        setOnlyShowOpdTotal(Boolean(vValues?.ddl_user && vValues?.ddl_user?.length > 0 ? true : false));
        refetchOpdDailyCashierCollection();
        refetchIPDDailyCashierCollectionSummary();
        refetchOPDCompDailyCashierCollectionSummary();
        refetchOPDDailyCashierCollectionSummary();

    };
    const handleOnClearClick = () => {
        reset({
            ...initValues
        });
        setOnlyShowOpdTotal(false);
        refetchOpdDailyCashierCollection();
        refetchIPDDailyCashierCollectionSummary();
        refetchOPDCompDailyCashierCollectionSummary();
        refetchOPDDailyCashierCollectionSummary();
        setFilterKey(k => k + 1);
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
                                        <DateTimePickerRF name="dt_from_date" label={"From Date"}
                                            format={"dd/MM/yyyy HH:mm"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DateTimePickerRF>
                                    </Grid>
                                    {/* <Grid sm={1.2}>
                                        <SwitchRF
                                            sx={{
                                                marginTop: 1.5,
                                                transform: "scale(0.95)",
                                            }}
                                            name="swt_filter_type"
                                            startDecorator={"Between"}
                                            endDecorator={"All"}
                                            size="sm"
                                        ></SwitchRF>
                                    </Grid>
                                    {watchswitch === false && (
                                        <>
                                            <Grid sm={1.5}>
                                                <DateTimePickerRF name="dt_from_date" label={"From Date"}
                                                    format={"dd/MM/yyyy HH:mm"}
                                                    formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                                ></DateTimePickerRF>
                                            </Grid>
                                            <Grid sm={1.5}>
                                                <DateTimePickerRF name="dt_to_date" label={"To Date"}
                                                    format={"dd/MM/yyyy HH:mm"}
                                                    formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                                ></DateTimePickerRF>
                                            </Grid></>)} */}
                                    <Grid sm={1.5}>
                                        <SelectRF name={"ddl_user"} label={"User"} multiple key={`user-${filterKey}`}>
                                            <Option value={null}>--Select All--</Option>
                                            {GetUser?.data?.map((data: { ddl_user_id: number, User_name: string }, index: number) => (
                                                // <Option key={data?.ddl_user_id} value={data?.ddl_user_id}>
                                                //     {data?.User_name}
                                                // </Option>
                                                <Option
                                                    key={data?.ddl_user_id}
                                                    value={data?.ddl_user_id}
                                                    label={data?.User_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.User_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>


                                    {/* <Grid sm={2}>
                                        <InputRF name={"txt_search_key"} label={"Search"} autoComplete="off">

                                        </InputRF>
                                    </Grid> */}
                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isOpdDailyCashierCollectionFetching}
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
                                <Bms_opd_daily_cashier_collection_report_segment
                                    reportDate={OpdDailyCashierCollection?.data && OpdDailyCashierCollection?.data[0]?.receipt_date}
                                    GetOpdCashierCollection={OPDDailyCashierCollectionSummary}
                                    GetIpdCashierCollection={IPDDailyCashierCollectionSummary}
                                    GetSponsorCashierCollection={OPDCompDailyCashierCollectionSummary}
                                    OpdCashierRowGridData={OpdDailyCashierCollection}
                                    // PatientBedOccupancyReport={PatientBedOccupancyReport?.data ?? []}
                                    loading={OpdDailyCashierCollectionLoding || isOpdDailyCashierCollectionFetching}
                                    onlyShowOpdTotal={onlyShowOpdTotal}
                                />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_opd_daily_cashier_collection_report_section);
Bms_opd_daily_cashier_collection_report_section.displayName = "Bms_opd_daily_cashier_collection_report_section";
