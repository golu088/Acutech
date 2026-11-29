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
import { GetDepartmentItemWiseRevenueReportEP, GetIPDCollectionSummaryDepartmentWiseEP, GetMultipleCollectionSummaryBillWiseEP, GetOPDCollectionSummaryDepartmentWiseEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import InputRF from "@acutech_lib/InputRF";
import Bms_itemwise_summary_report_segment from "./bms_itemwise_summary_report_segment";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";

ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {
    ddl_bill_type?: string | number | null;
    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    txt_search_key?: string;
    ddl_department: string[],
    ddl_item: string[],
    swt_final: boolean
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
    ddl_bill_type: null,
    txt_search_key: '',
    ddl_department: [],
    swt_final: false,
    ddl_item: [],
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
    const Type = watch("ddl_bill_type");
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };
    const getFilterData = async (type: string) => {
        const vValues = getValues();
        const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0]
        const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
        const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
        const billing_category_ids = vValues?.ddl_bill_type ? [{ billing_category_code: vValues.ddl_bill_type === "IPD" ? "CAT120" : vValues.ddl_bill_type === "OPD" ? "CAT130" : String(vValues.ddl_bill_type), },]
            : [];
        const item_ids = vValues?.ddl_item?.length ? vValues.ddl_item?.map((item: any) => ({ item_id: item, })) : '';

        const res = await GetReportFilterDateWiseListEP(
            from,
            To,
            "",

            "",
            JSON.stringify(department_ids) ?? "",
            JSON.stringify(billing_category_ids) ?? "",
            JSON.stringify(item_ids) ?? "",
            "",
            type,
            "",
            "",
            "",
            "",
            "",
            true,
            5,
            1
        );

        return res?.data ?? [];
    };


    const { data: billTypes = [] } = useQuery({
        queryKey: ["BILL_TYPE", watchFrom,],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: () => getFilterData("BILL_TYPE"),
    });



    const { data: departments = [], refetch: refetchDepartments } = useQuery({
        queryKey: ["DEPARTMENT", watchFrom],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: () => getFilterData("DEPARTMENT"),
    });

    const { data: items = [], refetch: refetchItem } = useQuery({
        queryKey: ["ITEM_LIST", watchFrom],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: () => getFilterData("ITEM_LIST"),
    });


    const filterLists = React.useMemo(
        () => ({

            billTypes,
            departments,
            items,

        }),
        [
            billTypes,
            departments,
            items,

        ]
    );
    const {
        data: DepartmentItemWiseRevenueReport,
        refetch: refetchDepartmentItemWiseRevenueReport,
        isFetching: isDepartmentItemWiseRevenueReportFetching,
        isLoading: DepartmentItemWiseRevenueReportLoding,
        isError: isDepartmentItemWiseRevenueReportError,
    } = useQuery({
        queryKey: ["DepartmentItemWiseRevenueReport",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0];
            const To = FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0];
            const billing_category_code = vValues?.ddl_bill_type === "IPD" ? 'CAT120' : vValues?.ddl_bill_type === "OPD" ? "CAT130" : ''
            const billtype = vValues?.ddl_bill_type === "IPD" ? 'IPD' : vValues?.ddl_bill_type === "OPD" ? "OPD" : ''
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';

            const item_ids = vValues?.ddl_item?.length ? vValues.ddl_item?.map((item: any) => ({ item_id: item, })) : '';
            return await GetDepartmentItemWiseRevenueReportEP(billing_category_code, from ?? '', To ?? '', billtype,
                vValues?.txt_search_key, JSON.stringify(department_ids) ?? "", JSON.stringify(item_ids) ?? "", vValues?.swt_final, '', true, 5, 1
            );
        },
    });


    const handleOnSearchClick = () => {
        refetchDepartmentItemWiseRevenueReport();
    };
    const handleOnClearClick = () => {
        reset({ ...initValues });
        setFilterKey(k => k + 1);
        refetchDepartmentItemWiseRevenueReport();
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

                                    <Grid sm={1}>
                                        <DatePickerRF name="dt_from_date" label={"From Date"}
                                            format={"dd/MM/yyyy"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DatePickerRF>
                                    </Grid>
                                    <Grid sm={1}>
                                        <DatePickerRF name="dt_to_date" label={"To Date"}
                                            format={"dd/MM/yyyy"}
                                            formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                        ></DatePickerRF>
                                    </Grid>
                                    <Grid sm={1}>
                                        <SelectRF name={"ddl_bill_type"} label={"Bill Type"}
                                            onBlur={() => {
                                                refetchItem();
                                                refetchDepartments()
                                            }}>
                                            <Option value={null}>
                                                {"--Select--"}
                                            </Option>
                                            {filterLists?.billTypes?.map((data: { billing_category_id: number, billing_category_name: string }, index: number) => (

                                                <Option key={data?.billing_category_id} value={data?.billing_category_name}>
                                                    {data?.billing_category_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    {Type !== "OPD" && (

                                        <Grid sm={1}>
                                            <FormLabelAT>Only Finalize</FormLabelAT>
                                            <SwitchRF
                                                sx={{
                                                    // marginTop: 1.5,
                                                    transform: "scale(0.95)",
                                                }}


                                                name="swt_final"
                                                size="sm"
                                            ></SwitchRF>
                                        </Grid>
                                    )}
                                    <Grid sm={2}>
                                        <SelectRF name={"ddl_department"} label={"Department"} multiple key={`dept-${filterKey}`}
                                            onBlur={() => {
                                                refetchItem();
                                            }}
                                        >

                                            {filterLists?.departments?.map((data: { department_id: number, department_name: string }, index: number) => (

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
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_item"} label={"Item Name"} multiple key={`item-${filterKey}`}
                                        >

                                            {filterLists?.items?.map((data: { item_id: number, item_name: string }, index: number) => (

                                                <Option
                                                    key={data?.item_id}
                                                    value={data?.item_id}
                                                    label={data?.item_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.item_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>

                                    {/* <Grid sm={1.5}>
                                        <InputRF name={"txt_search_key"} label={"Search"} autoComplete="off">

                                        </InputRF>
                                    </Grid> */}


                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isDepartmentItemWiseRevenueReportFetching}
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
                                <Bms_itemwise_summary_report_segment
                                    loading={DepartmentItemWiseRevenueReportLoding || isDepartmentItemWiseRevenueReportFetching}
                                    DepartmentItemWiseRevenueReport={DepartmentItemWiseRevenueReport} />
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
