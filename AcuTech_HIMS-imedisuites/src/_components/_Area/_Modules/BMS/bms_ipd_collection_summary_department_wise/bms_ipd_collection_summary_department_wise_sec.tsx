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
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { GetIPDCollectionSummaryDepartmentWiseEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import Bms_ipd_collection_summary_department_wise_seg from "./bms_ipd_collection_summary_department_wise_seg";

ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {
    ddl_sponsor_type?: string | number | null;
    ddl_department: string | null | number;
    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_sponsor?: any[];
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
    ddl_department: null,
    ddl_sponsor: [],
    ddl_sponsor_type: null
};
const Bms_ipd_collection_summary_department_wise_sec = () => {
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
    const watchdepartment = watch("ddl_department");
    // const watchsponsortype = watch("ddl_sponsor_type");
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };
    const {
        data: GetCustomerType,
        refetch: refetchCustomerType,
        isFetching: isCustomerTypeFetching,
        isLoading: CustomerTypeLoding,
        isError: isCustomerTypeError,
    } = useQuery({
        queryKey: ["CustomerType", watchFrom, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_ids = [{ "billing_category_code": "CAT120" }]
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', JSON.stringify(billing_category_ids) ?? '', '', '', 'CUSTOMER_TYPE', '', '', '', '',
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
        queryKey: ["Customer", watchFrom, watchTo],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_ids = [{ "billing_category_code": "CAT120" }]
            const json_filter = [{ "customer_type_id": vValues?.ddl_sponsor_type }]
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', JSON.stringify(billing_category_ids) ?? '', '', '', 'CUSTOMER_LIST', '', '', '', '',
                JSON.stringify(json_filter) ?? '', true, 5, 1
            );
        },
    });
    const {
        data: GetDepartment,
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
            const billing_category_ids = [{ "billing_category_code": "CAT120" }]
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', JSON.stringify(billing_category_ids) ?? '', '', '', 'DEPARTMENT', '', '', '', '',
                '', true, 5, 1
            );
        },
    });

    const {
        data: GetCollectionSummaryDepartmentWise,
        refetch: refetchCollectionSummaryDepartmentWise,
        isFetching: isCollectionSummaryDepartmentWiseFetching,
        isLoading: CollectionSummaryDepartmentWiseLoding,
        isError: isCollectionSummaryDepartmentWiseError,
    } = useQuery({
        queryKey: ["CollectionSummaryDepartmentWise",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];

            const sponsortype = vValues?.ddl_sponsor_type;
            const customer_ids = vValues?.ddl_sponsor?.length ? vValues.ddl_sponsor.map((item: any) => ({ customer_id: String(item), })) : '';
            return await GetIPDCollectionSummaryDepartmentWiseEP('CAT120', vValues?.ddl_department ?? '', from ?? '', To ?? '', 'IPD',
                //  sponsortype ?? '',
                customer_ids ? JSON.stringify(customer_ids) : '', '', true, 5, 1
            );
        },
    });



    const handleOnSearchClick = () => {
        refetchCollectionSummaryDepartmentWise();
    };
    const handleOnClearClick = () => {
        reset({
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
            ddl_department: null,
            ddl_sponsor: [],
            ddl_sponsor_type: null
        });
        setFilterKey(k => k + 1);
        refetchCollectionSummaryDepartmentWise();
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
                                    <Grid sm={1.5}>
                                        <DateTimePickerRF name="dt_to_date" label={"To Date"}
                                            format={"dd/MM/yyyy HH:mm"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DateTimePickerRF>
                                    </Grid>
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_department"} label={"Department"}>
                                            <Option value={null}>--Select All--</Option>
                                            {GetDepartment?.data?.map((data: { department_id: number, department_name: string }, index: number) => (
                                                <Option key={data?.department_id} value={data?.department_id}>
                                                    {data?.department_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_sponsor_type"} label={"Sponsor Type"}
                                            onBlur={() => {
                                                refetchCustomerList();
                                            }}>
                                            <Option value={null}>--Select All--</Option>
                                            {GetCustomerType?.data?.map((data: { customer_type_id: number, customer_type_name: string, customer_type_code: string }, index: number) => (
                                                <Option key={data?.customer_type_id} value={data?.customer_type_id}>
                                                    {data?.customer_type_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_sponsor"} label={"Sponsor"} multiple key={`company-${filterKey}`}>

                                            {GetCustomerList?.data?.map((data: { customer_id: number, customer_name: string }, index: number) => (
                                                <Option key={data?.customer_id} value={data?.customer_id}>
                                                    {data?.customer_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>


                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isCollectionSummaryDepartmentWiseFetching}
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
                                <Bms_ipd_collection_summary_department_wise_seg
                                    loading={CollectionSummaryDepartmentWiseLoding || isCollectionSummaryDepartmentWiseFetching}
                                    GetCollectionSummaryDepartmentWise={GetCollectionSummaryDepartmentWise?.data ?? []} />
                            </Grid>

                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_ipd_collection_summary_department_wise_sec);
Bms_ipd_collection_summary_department_wise_sec.displayName = "Bms_ipd_collection_summary_department_wise_sec";
