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
import { GetReportFilterDateWiseListEP, GetTotalItemWiseReportEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import InputRF from "@acutech_lib/InputRF";
import Bms_total_item_wise_report_segment from "./bms_total_item_wise_report_segment";


ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {
    ddl_bill_type?: any[] | null;
    ddl_doctor_id: any[] | null;
    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_sponsor?: string | number | null;
    swt_filter_type?: boolean;
    ddl_department_group: any[] | null;
    ddl_department: any[] | null;
    ddl_item: any[] | null;
    ddl_gender?: string | number | null,
    txt_search_key?: string
    ddl_package?: string | null
    ddl_user?: string[];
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
    ddl_doctor_id: [],
    ddl_sponsor: null,
    ddl_bill_type: [],
    swt_filter_type: false,
    ddl_department_group: [],
    ddl_department: [],
    txt_search_key: '',
    ddl_gender: null,
    ddl_item: [],
    ddl_package: 'ITEMS',
    ddl_user: []
};

const Bms_total_item_wise_report_section = () => {

    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const [filterKey, setFilterKey] = React.useState(0);
    const formMethods = useForm({
        defaultValues: initValues,
    });

    const {
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        reset,
        getValues,
    } = formMethods;
    const watchFrom = watch("dt_from_date");
    const watchswitch = watch("swt_filter_type");
    const watchTo = watch("dt_to_date");
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };

    const getFilterData = async (type: string) => {
        const vValues = getValues();
        const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : ""
        const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : "";
        const department_group_ids = vValues?.ddl_department_group?.length ? vValues.ddl_department_group?.map((item: any) => ({ department_group_id: item, })) : '';
        const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
        const billing_category_ids = vValues?.ddl_bill_type?.length
            ? vValues.ddl_bill_type.map((item) => ({
                billing_category_code:
                    item === "IPD"
                        ? "CAT120"
                        : item === "OPD"
                            ? "CAT130"
                            : String(item),
            }))
            : '';
        // const billing_category_ids = vValues?.ddl_bill_type?.length ? vValues.ddl_bill_type?.map((item: any) => ({ billing_category_id: item, })) : '';
        const item_ids = vValues?.ddl_item?.length ? vValues.ddl_item?.map((item: any) => ({ item_id: item, })) : '';
        const doctor_ids = vValues?.ddl_doctor_id?.length ? vValues.ddl_doctor_id?.map((item: any) => ({ employee_id: item, })) : '';
        const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: item, })) : '';
        const res = await GetReportFilterDateWiseListEP(
            from,
            To,
            JSON.stringify(user_ids) ?? "",
            JSON.stringify(department_group_ids) ?? "",
            JSON.stringify(department_ids) ?? "",
            JSON.stringify(billing_category_ids) ?? "",
            JSON.stringify(item_ids) ?? "",
            JSON.stringify(doctor_ids) ?? "",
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
    const { data: customers = [], refetch: refetchCustomers } = useQuery({
        queryKey: ["CUSTOMER_LIST"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("CUSTOMER_LIST"),
    });

    const { data: billTypes = [], refetch: refetchBillTypes } = useQuery({
        queryKey: ["BILL_TYPE"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("BILL_TYPE"),
    });

    const { data: departmentGroups = [], refetch: refetchDepartmentGroups } = useQuery({
        queryKey: ["DEPARTMENT_GROUP_LIST"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("DEPARTMENT_GROUP_LIST"),
    });

    const { data: departments = [], refetch: refetchDepartments } = useQuery({
        queryKey: ["DEPARTMENT"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("DEPARTMENT"),
    });

    const { data: items = [], refetch: refetchItem } = useQuery({
        queryKey: ["ITEM_LIST"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("ITEM_LIST"),
    });

    const { data: doctors = [], refetch: refetchdoc } = useQuery({
        queryKey: ["DOCTOR"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("DOCTOR"),
    });

    const { data: User = [], refetch: refetchUser } = useQuery({
        queryKey: ["BILLING_USER"],
        enabled: false,
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("BILLING_USER"),
    });

    React.useEffect(() => {
        let isMounted = true;

        const timer = setTimeout(async () => {
            if (!isMounted) return;

            try {
                await refetchCustomers();
                if (!isMounted) return;

                await refetchBillTypes();
                if (!isMounted) return;

                await refetchDepartmentGroups();
                if (!isMounted) return;

                await refetchDepartments();
                if (!isMounted) return;

                await refetchItem();
                if (!isMounted) return;

                await refetchdoc();
                if (!isMounted) return;

                await refetchUser();
            } catch (error) {
                console.error("Refetch error:", error);
            }
        }, 400);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [watchFrom, watchswitch, watchTo]);

    const filterLists = React.useMemo(
        () => ({
            customers,
            billTypes,
            departmentGroups,
            departments,
            items,
            doctors,
            User
        }),
        [
            customers,
            billTypes,
            departmentGroups,
            departments,
            items,
            doctors,
            User
        ]
    );
    const {
        isLoading: isGenderLoading,
        error: genderError,
        data: genderList,
        isFetching: isGenderFetching,
    } = useQuery({
        queryKey: ["Gender"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
    });
    const {
        data: ItemType,
    } = useQuery({
        queryKey: ["REPORT_ITEM_TYPE"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP("REPORT_ITEM_TYPE", true, 5, 1),
    });
    React.useEffect(() => {
        if (ItemType?.data?.length > 0) {
            setValue("ddl_package", "ITEMS")
        }

    }, [ItemType?.data])
    const {
        data: TotalItemWiseReport,
        refetch: refetchTotalItemWiseReport,
        isFetching: isTotalItemWiseReportFetching,
        isLoading: TotalItemWiseReportLoding,
        isError: isTotalItemWiseReportError,
    } = useQuery({
        queryKey: ["TotalItemWiseReport"],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            const department_group_ids = vValues?.ddl_department_group?.length ? vValues.ddl_department_group.map((item: any) => ({ department_group_id: String(item), })) : '';
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department.map((item: any) => ({ department_id: String(item), })) : '';
            const item_ids = vValues?.ddl_item?.length ? vValues.ddl_item.map((item: any) => ({ item_id: String(item), })) : '';
            const billing_category_ids = vValues?.ddl_bill_type?.length
                ? vValues.ddl_bill_type.map((item) => ({
                    billing_category_code:
                        item === "IPD"
                            ? "CAT120"
                            : item === "OPD"
                                ? "CAT130"
                                : String(item),
                }))
                : '';
            // const billing_category_ids = vValues?.ddl_bill_type?.length ? vValues.ddl_bill_type.map((item: any) => ({ billing_category_code: String(item), })) : '';
            const doctor_ids = vValues?.ddl_doctor_id?.length ? vValues.ddl_doctor_id.map((item: any) => ({ employee_id: String(item), })) : '';
            const itemtype = vValues?.ddl_package === 'ITEMS' ? "ONLY_PACKAGE" : vValues?.ddl_package === 'PACKAGE' ? 'ONLY_PACKAGE_ITEM' : '';
            const user_ids = vValues?.ddl_user?.length ? vValues.ddl_user?.map((item: any) => ({ user_id: item, })) : '';
            return await GetTotalItemWiseReportEP(from ?? '', To ?? '', JSON.stringify(user_ids) ?? "",
                department_group_ids ? JSON.stringify(department_group_ids) : '',
                department_ids ? JSON.stringify(department_ids) : '',
                billing_category_ids ? JSON.stringify(billing_category_ids) : '',
                item_ids ? JSON.stringify(item_ids) : '',
                doctor_ids ? JSON.stringify(doctor_ids) : '', itemtype,
                "", false, vValues?.ddl_gender ?? '', vValues?.ddl_sponsor ?? "", vValues?.txt_search_key ?? "", "", true, 5, 1
            );
        },
    });

    const handleOnSearchClick = () => {
        refetchTotalItemWiseReport();
    };
    const handleOnClearClick = () => {
        reset({
            ...initValues
        });
        setFilterKey(k => k + 1);
        refetchTotalItemWiseReport();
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
                                                    maxDate={watchFrom}
                                                    // maxTime={watchFrom}
                                                    formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                                ></DateTimePickerRF>
                                            </Grid></>)}
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_sponsor"} label={"Sponsor Name"}>
                                            <Option value={null}>--Select All--</Option>
                                            {filterLists?.customers?.map((data: { customer_id: number, customer_name: string }, index: number) => (
                                                <Option key={data?.customer_id} value={data?.customer_id}>
                                                    {data?.customer_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={watchswitch ? 2 : 1.5}>
                                        <SelectRF name={"ddl_bill_type"} label={"Bill Type"} multiple key={`bill-${filterKey}`}>
                                            {filterLists?.billTypes?.map((data: { billing_category_id: number, billing_category_name: string }, index: number) => (

                                                <Option
                                                    key={data?.billing_category_id}
                                                    value={data?.billing_category_name}
                                                    label={data?.billing_category_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.billing_category_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={watchswitch ? 3 : 1.5}>
                                        <SelectRF name={"ddl_department_group"} label={"Department Group"} multiple key={`group-${filterKey}`}
                                            onBlur={() => {
                                                refetchDepartments();
                                                refetchItem();
                                                refetchdoc();
                                            }}

                                        >

                                            {filterLists?.departmentGroups?.map((data: { department_group_id: number, department_group_name: string }, index: number) => (

                                                <Option
                                                    key={data?.department_group_id}
                                                    value={data?.department_group_id}
                                                    label={data?.department_group_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.department_group_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={watchswitch ? 3 : 2}>
                                        <SelectRF name={"ddl_department"} label={"Department"} multiple key={`dept-${filterKey}`}
                                            onBlur={() => {
                                                refetchItem();
                                                refetchdoc();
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
                                            onBlur={() => {
                                                refetchdoc();
                                            }}>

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
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_doctor_id"} label={"Doctor Name"} multiple key={`doc-${filterKey}`}>

                                            {filterLists?.doctors?.map((data: { employee_id: number, employee_name: string }, index: number) => (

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

                                    <Grid sm={1}>
                                        <SelectRF name={"ddl_gender"} label={"Gender"}>
                                            <Option value={null}>--Select All--</Option>
                                            {genderList?.data?.map((data: { code: string, value: string }, index: number) => (
                                                <Option key={data?.code} value={data?.code}>
                                                    {data?.value}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={1}>
                                        <SelectRF name={"ddl_package"} label={"Item Type"}>
                                            <Option value={null}>--Select All--</Option>
                                            {ItemType?.data?.map((data: { code: string, value: string }, index: number) => (
                                                <Option key={data?.code} value={data?.code}>
                                                    {data?.value}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={1}>
                                        <SelectRF name={"ddl_user"} label={"Select User"} multiple key={`user-${filterKey}`}>

                                            {filterLists?.User?.map((data: { user_id: string, user_name: string }, index: number) => (

                                                <Option
                                                    key={data?.user_id}
                                                    value={data?.user_id}
                                                    label={data?.user_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.user_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={2}>
                                        <InputRF name={"txt_search_key"} label={"Search"} autoComplete="off">

                                        </InputRF>
                                    </Grid>
                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isTotalItemWiseReportFetching}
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
                                <Bms_total_item_wise_report_segment TotalItemWiseReport={TotalItemWiseReport?.data ?? []}
                                    loading={TotalItemWiseReportLoding || isTotalItemWiseReportFetching} />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_total_item_wise_report_section);
Bms_total_item_wise_report_section.displayName = "Bms_total_item_wise_report_section";
