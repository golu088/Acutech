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
import { GetIPDBillingDeatilForEnconterPatientEP, GetPatientDischargeListEP, GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import SwitchRF from "@acutech_lib/SwitchRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import Hcs_patient_discharge_list_segment from "./hcs_patient_discharge_list_segment";
import InputRF from "@acutech_lib/InputRF";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { GetAdmittedPatientReportEP } from "@acutech_WEP/Report/EMR/emr_patient_encounter_reportWEB/emr_patient_encounter_reportWEB";


ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {

    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_department?: string[];
    swt_filter_type?: boolean;
    ddl_consultant?: string[];
    ddl_customer?: string[];
    txt_search_key?: string
    ddl_reason?: string[];
    tgl_filter_flag?: string;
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
    ddl_consultant: [],
    dt_to_date: new Date(),
    ddl_department: [],
    ddl_customer: [],
    swt_filter_type: false,
    ddl_reason: [],
    txt_search_key: '',
    tgl_filter_flag: "DISCHRAGE"
};
interface Iprops {
    viewBilluserPermission: boolean
}
const Hcs_patient_discharge_list_section = ({ viewBilluserPermission }: Iprops) => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const [filterKey, setFilterKey] = React.useState(0);
    const [segmentData, setSegmentData] = React.useState({
        patientList: [] as any[],
        billingList: [] as any[],
        loading: false,
        tglFlag: "DISCHRAGE" as string,
    });

    // console.log("viewBilluserPermission", viewBilluserPermission)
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
    const watchswitch = watch("swt_filter_type");
    const watchToggle = watch("tgl_filter_flag");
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
        const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
        const doctor_ids = vValues?.ddl_consultant?.length ? vValues.ddl_consultant?.map((item: any) => ({ employee_id: item, })) : '';

        const res = await GetReportFilterDateWiseListEP(
            from,
            To,
            "",
            "",
            JSON.stringify(department_ids) ?? "",
            "",
            "",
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


    const { data: departments = [], refetch: refetchDepartments } = useQuery({
        queryKey: ["DEPARTMENT", segmentData],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData(segmentData?.tglFlag === "DISCHRAGE" ? "DISCHARGE_ENCOUNTER_DEPARMENT" : "ENCOUNTER_DEPARMENT"),
    });
    const { data: doctors = [], refetch: refetchdoc } = useQuery({
        queryKey: ["DOCTOR", segmentData],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData(segmentData?.tglFlag === "DISCHRAGE" ? "DISCHARGE_ENCOUNTER_DOCTOR" : "ENCOUNTER_DOCTOR"),
    });
    const { data: customers = [], refetch: refetchcustomer } = useQuery({
        queryKey: ["CUSTOMER_LIST"],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("CUSTOMER_LIST"),
    });
    const { data: Reason = [], refetch: refetchItem } = useQuery({
        queryKey: ["DISCHARGE_REASON",],
        enabled: watchFrom !== "",
        refetchOnWindowFocus: false,
        queryFn: async () => await getFilterData("DISCHARGE_REASON"),
    });
    React.useEffect(() => {
        let isMounted = true;

        const timer = setTimeout(async () => {
            if (!isMounted) return;

            try {
                await refetchDepartments();
                if (!isMounted) return;

                await refetchdoc();
                if (!isMounted) return;

                await refetchcustomer();
                if (!isMounted) return;

                await refetchDepartments();
                if (!isMounted) return;

                await refetchItem();

            } catch (error) {
                console.error("Refetch error:", error);
            }
        }, 400);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [watchFrom, watchswitch, watchTo, segmentData]);



    const filterLists = React.useMemo(
        () => ({
            customers,
            departments,
            Reason,
            doctors,
        }),
        [
            customers,
            departments,
            Reason,
            doctors,
        ]
    );
    const {
        data: PatientDischargeList,
        refetch: refetchPatientDischargeList,
        isFetching: isPatientDischargeListFetching,
        isLoading: PatientDischargeListLoding,
        isError: isPatientDischargeListError,
    } = useQuery({
        queryKey: ["PatientDischargeList",],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
            const doctor_ids = vValues?.ddl_consultant?.length ? vValues.ddl_consultant?.map((item: any) => ({ employee_id: item, })) : '';
            const customer_ids = vValues?.ddl_customer?.length ? vValues.ddl_customer?.map((item: any) => ({ customer_id: item, })) : '';
            const discharge_reason = vValues?.ddl_reason?.length ? vValues.ddl_reason?.map((item: any) => ({ discharge_code: item, })) : '';
            return await GetPatientDischargeListEP(from ?? '', To ?? '', '', '', JSON.stringify(department_ids) ?? "",
                JSON.stringify(customer_ids) ?? "",
                JSON.stringify(doctor_ids) ?? "", JSON.stringify(discharge_reason) ?? "", vValues?.txt_search_key ?? "", "", '', true, 5, 1
            );
        },
    });
    const {
        data: AdmittedPatientReport,
        refetch: refetchAdmittedPatientReport,
        isFetching: isAdmittedPatientReportFetching,
        isLoading: AdmittedPatientReportLoding,
        isError: isAdmittedPatientReportError,
    } = useQuery({
        queryKey: ["AdmittedPatientReport",],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
            const doctor_ids = vValues?.ddl_consultant?.length ? vValues.ddl_consultant?.map((item: any) => ({ employee_id: item, })) : '';
            const customer_ids = vValues?.ddl_customer?.length ? vValues.ddl_customer?.map((item: any) => ({ customer_id: item, })) : '';

            return await GetAdmittedPatientReportEP(from ?? '', To ?? '', '', JSON.stringify(department_ids) ?? "",
                JSON.stringify(customer_ids) ?? "",
                JSON.stringify(doctor_ids) ?? "", "", vValues?.txt_search_key ?? "", "", '', true, 5, 1
            );
        },
    });
    const {
        data: IPDBillingDeatilForEnconterPatient,
        refetch: refetchIPDBillingDeatilForEnconterPatient,
        isFetching: isIPDBillingDeatilForEnconterPatientFetching,
        isLoading: IPDBillingDeatilForEnconterPatientLoding,
        isError: isIPDBillingDeatilForEnconterPatientError,
    } = useQuery({
        queryKey: ["IPDBillingDeatilForEnconterPatient",],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            const department_ids = vValues?.ddl_department?.length ? vValues.ddl_department?.map((item: any) => ({ department_id: item, })) : '';
            const doctor_ids = vValues?.ddl_consultant?.length ? vValues.ddl_consultant?.map((item: any) => ({ employee_id: item, })) : '';
            const customer_ids = vValues?.ddl_customer?.length ? vValues.ddl_customer?.map((item: any) => ({ customer_id: item, })) : '';
            const discharge_reason = vValues?.ddl_reason?.length ? vValues.ddl_reason?.map((item: any) => ({ discharge_code: item, })) : '';
            return await GetIPDBillingDeatilForEnconterPatientEP(from ?? '', To ?? '', '', '', JSON.stringify(department_ids) ?? "",
                JSON.stringify(customer_ids) ?? "",
                JSON.stringify(doctor_ids) ?? "", JSON.stringify(discharge_reason) ?? "", vValues?.txt_search_key ?? "", "", '', true, 5, 1
            );
        },
    });
    const handleOnSearchClick = async () => {
        const tgl = getValues("tgl_filter_flag");
        setSegmentData(prev => ({ ...prev, loading: true }));

        if (tgl === "DISCHRAGE") {
            const [discharge, billing] = await Promise.all([
                refetchPatientDischargeList(),
                refetchIPDBillingDeatilForEnconterPatient(),
            ]);
            setSegmentData({
                patientList: discharge?.data?.data ?? [],
                billingList: billing?.data?.data ?? [],
                loading: false,
                tglFlag: "DISCHRAGE",
            });
        } else {
            const admitted = await refetchAdmittedPatientReport();
            setSegmentData({
                patientList: admitted?.data?.data ?? [],
                billingList: [],
                loading: false,
                tglFlag: "ADMITTED",
            });
        }
    };
    const handleOnClearClick = async () => {
        reset({ ...initValues });
        setFilterKey(k => k + 1);
        setSegmentData({ patientList: [], billingList: [], loading: false, tglFlag: "DISCHRAGE" });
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
                                <Grid container sx={{ ...containerSpacing2CSS }} md={12} lg={12}>
                                    <Grid xs={12} sm={12} md={2}
                                        sx={{
                                            marginTop: 1,
                                        }}>
                                        <ToggleButtonGroupRF
                                            name="tgl_filter_flag"
                                            label={''}
                                            variant={"soft"}
                                            color="primary"
                                            completelyHideLabel={false}
                                            togglesx={{
                                                display: "flex",
                                                flex: "1 1 auto",
                                                flexWrap: { xs: "wrap", sm: "nowrap" },
                                                gap: { xs: "10px", sm: "0px" },
                                                "& .MuiButton-root": {
                                                    flexGrow: 1,
                                                    fontSize: { xs: "11px", sm: "10px", md: "11px" },
                                                },
                                            }}

                                            size="sm"
                                        >
                                            <Button value="DISCHRAGE" size="sm">
                                                {"Discharged"}
                                            </Button>

                                            <Button value="ADMITTED" size="sm">
                                                {"Admitted"}
                                            </Button>

                                        </ToggleButtonGroupRF>
                                    </Grid>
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
                                            </Grid></>)}
                                    <Grid sm={watchswitch ? 3 : 2}>
                                        <SelectRF name={"ddl_department"} label={"Department"} multiple key={`department-${filterKey}`}

                                        >
                                            {filterLists?.departments?.map((data: { department_id: number, department_name: string }, index: number) => (

                                                <Option
                                                    key={data?.department_id} value={data?.department_id}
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
                                    <Grid sm={watchswitch ? 3 : 2}>
                                        <SelectRF name={"ddl_consultant"} label={"Consultant"} multiple key={`consultant-${filterKey}`}>
                                            {filterLists?.doctors?.map((data: { employee_id: string, employee_name: string }, index: number) => (

                                                <Option
                                                    key={data?.employee_id} value={data?.employee_id}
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
                                    <Grid sm={watchswitch ? 2.5 : 1.5}>
                                        <SelectRF name={"ddl_customer"} label={"Customer"} multiple key={`customer-${filterKey}`}>

                                            {filterLists?.customers?.map((data: { customer_id: number, customer_name: string }, index: number) => (

                                                <Option
                                                    key={data?.customer_id} value={data?.customer_id}
                                                    label={data?.customer_name}
                                                >
                                                    <Checkbox
                                                        overlay
                                                        label={data?.customer_name}
                                                    ></Checkbox>
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    {watchToggle === "DISCHRAGE" && (


                                        <Grid sm={1.5}>
                                            <SelectRF name={"ddl_reason"} label={"Reason"} multiple key={`reason-${filterKey}`}>

                                                {filterLists?.Reason?.map?.((data: { code: string, value: string }, index: number) => (

                                                    <Option
                                                        key={data?.code} value={data?.code}
                                                        label={data?.value}
                                                    >
                                                        <Checkbox
                                                            overlay
                                                            label={data?.value}
                                                        ></Checkbox>
                                                    </Option>
                                                ))}
                                            </SelectRF>
                                        </Grid>)}
                                    <Grid sm={2.5}>
                                        <InputRF name={"txt_search_key"} label={"Search"}>

                                        </InputRF>
                                    </Grid>

                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isPatientDischargeListFetching}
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
                                {/* <Hcs_patient_discharge_list_segment
                                    viewBilluserPermission={viewBilluserPermission ?? false}
                                    IPDBillingDeatilForEnconterPatient={IPDBillingDeatilForEnconterPatient?.data ?? []}
                                    PatientDischargeList={PatientDischargeList?.data ?? []}
                                    loading={PatientDischargeListLoding || isPatientDischargeListFetching}
                                /> */}

                                <Hcs_patient_discharge_list_segment
                                    viewBilluserPermission={viewBilluserPermission ?? false}
                                    IPDBillingDeatilForEnconterPatient={segmentData.billingList}
                                    PatientDischargeList={segmentData.patientList}
                                    loading={segmentData.loading}
                                    tgl_filter_flag={segmentData.tglFlag}
                                />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Hcs_patient_discharge_list_section);
Hcs_patient_discharge_list_section.displayName = "Hcs_patient_discharge_list_section";
