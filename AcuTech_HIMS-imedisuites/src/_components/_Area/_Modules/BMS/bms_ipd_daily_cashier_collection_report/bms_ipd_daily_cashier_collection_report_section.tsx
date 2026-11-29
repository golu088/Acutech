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
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import ButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import { GetIPDDailyCashierCollectionEP, GetIPDDailyCashierCollectionSummaryEP, GetOPDCompDailyCashierCollectionSummaryEP, GetOPDDailyCashierCollectionSummaryEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import Bms_ipd_daily_cashier_collection_report_segment from "./bms_ipd_daily_cashier_collection_report_segment";
import DatePickerRF from "@acutech_lib/DatePickerRF";



ModuleRegistry.registerModules([AllCommunityModule]);

interface IinitValues {
    dt_from_date: Date | string | null;
    ddl_user?: any[];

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
    ddl_user: [],

};

const Bms_ipd_daily_cashier_collection_report_section = () => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const [onlyShowIpdTotal, setOnlyShowIpdTotal] = React.useState(false);
    const [filterKey, setFilterKey] = React.useState(0);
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
        data: IPDDailyCashierCollection,
        refetch: refetchIPDDailyCashierCollection,
        isFetching: isIPDDailyCashierCollectionFetching,
        isLoading: IPDDailyCashierCollectionLoding,
        isError: isIPDDailyCashierCollectionError,
    } = useQuery({
        queryKey: ["IPDDailyCashierCollection",],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const To = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';

            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: item, })) : '';
            return await GetIPDDailyCashierCollectionEP(from ?? '', To ?? '', 'IPD',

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
        queryKey: ["OPDDailyCashierCollectionSummary",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const To = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: String(item), })) : '';

            return await GetOPDDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'OPD',
                JSON.stringify(user_ids),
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
        queryKey: ["OPDCompDailyCashierCollectionSummary",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const To = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: String(item), })) : '';

            return await GetOPDCompDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'comp',
                JSON.stringify(user_ids),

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
        queryKey: ["IPDDailyCashierCollectionSummary",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const To = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] ?? '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: String(item), })) : '';

            return await GetIPDDailyCashierCollectionSummaryEP(from ?? '', To ?? '', 'IPD',
                JSON.stringify(user_ids),

                "", true, 5, 1);
        },
    });
    const handleOnSearchClick = () => {
        const vValues = getValues();
        setOnlyShowIpdTotal(Boolean(vValues?.ddl_user && vValues?.ddl_user?.length > 0 ? true : false));
        refetchIPDDailyCashierCollection();
        refetchIPDDailyCashierCollectionSummary();
        refetchOPDCompDailyCashierCollectionSummary();
        refetchOPDDailyCashierCollectionSummary();
    };

    const handleOnClearClick = () => {
        reset({
            ...initValues
        });
        setOnlyShowIpdTotal(false);
        refetchIPDDailyCashierCollection();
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
                                        <DatePickerRF name="dt_from_date" label={"Date"}
                                            format={"dd/MM/yyyy"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DatePickerRF>
                                    </Grid>
                                    <Grid sm={1.5}>
                                        <SelectRF name={"ddl_user"} label={"User"} multiple key={`user-${filterKey}`}>
                                            {GetUser?.data?.map((data: { ddl_user_id: number, User_name: string }, index: number) => (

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

                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isIPDDailyCashierCollectionFetching}
                                                sx={{ flexGrow: 1 }}
                                                startDecorator={<SearchIcon />}>{"Search"}</Button>
                                            <IconButton variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClearClick}>
                                                <ClearAllIcon></ClearAllIcon>
                                            </IconButton>
                                        </Stack>
                                    </Grid>

                                    {/* <ButtonContainer
                                        P_ButtonSet={{
                                            isExportVisible: true,
                                            // isExportLoading: sectionProperties.isSavingLoading,
                                        }}
                                    //   handleOnSubheaderButtonClick={handleOnClick}
                                    >

                                    </ButtonContainer> */}
                                </Grid>
                            </Stack>

                        </ActionContainer>

                        <Grid container sx={containerSpacing2CSS}>
                            <Grid xs={12}>
                                <Bms_ipd_daily_cashier_collection_report_segment
                                    reportDate={IPDDailyCashierCollection?.data && IPDDailyCashierCollection?.data[0]?.receipt_date}
                                    GetOpdCashierCollection={OPDDailyCashierCollectionSummary}
                                    GetIpdCashierCollection={IPDDailyCashierCollectionSummary}
                                    GetSponsorCashierCollection={OPDCompDailyCashierCollectionSummary}
                                    OpdCashierRowGridData={IPDDailyCashierCollection}
                                    // PatientBedOccupancyReport={PatientBedOccupancyReport?.data ?? []}
                                    loading={IPDDailyCashierCollectionLoding || isIPDDailyCashierCollectionFetching}
                                    onlyShowIpdTotal={onlyShowIpdTotal}
                                />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_ipd_daily_cashier_collection_report_section);
Bms_ipd_daily_cashier_collection_report_section.displayName = "Bms_ipd_daily_cashier_collection_report_section";
