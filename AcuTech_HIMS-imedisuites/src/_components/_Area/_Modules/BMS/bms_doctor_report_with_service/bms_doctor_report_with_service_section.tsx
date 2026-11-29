"use client";
import {
    containerSpacing2CSS,
    headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import { Button, Grid, IconButton, Option, Stack, Tab, tabClasses, TabList, TabPanel, Tabs } from "@mui/joy";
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
import { GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import Bms_doctor_report_with_service_segment from "./bms_doctor_report_with_service_segment";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetDoctorServiceWiseReportEP, GetDoctorSummarisedReportEP } from "@acutech_WEP/Report/BMS/bms_doctor_service_collectionWEB/bms_doctor_service_collectionWEB";
import Bms_doctor_report_summarised_segment from "./bms_doctor_report_summarised_segment";

ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {
    ddl_sponsor_type?: string | number | null;
    ddl_doctor_id: string | null | number;
    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_sponsor?: any[];
    swt_filter_type?: boolean;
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
    ddl_doctor_id: null,
    ddl_sponsor: [],
    ddl_sponsor_type: null,
    swt_filter_type: false,
};

const TAB_NAMES = [
    "OPD Consultation",
    "IPD Consultation",
    "Services",
    "Surgery",
    "Radiology",
    "Pathology",
    "Summarised Consultation",
] as const;

type TTabName = typeof TAB_NAMES[number];
const Bms_doctor_report_with_service_section = () => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const [selectedListTab, setSelectedListTab] = React.useState<number>(0);
    const [selectedTabName, setSelectedTabName] = React.useState<TTabName>(TAB_NAMES[0]);
    const handleTabChange = (
        event: React.SyntheticEvent<Element, Event> | null,
        value: string | number | null,
    ) => {
        if (typeof value === "number") {
            setSelectedListTab(value);
            setSelectedTabName(TAB_NAMES[value]);
        }
    };
    const tabSx = {
        // overflowX: "auto",
        // overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollbarWidth: "thin",
        overscrollBehavior: "contain auto",
        position: "relative",
        width: "100%",
    };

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
    const watchTo = watch("dt_to_date");
    const watchdoctor = watch("ddl_doctor_id");
    const watchswitch = watch("swt_filter_type");
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };

    const {
        data: GetDoctor,
        refetch: refetchDoctor,
        isFetching: isDoctorFetching,
        isLoading: DoctorLoding,
        isError: isDoctorError,
    } = useQuery({
        queryKey: ["Doctor", watchFrom, watchTo, watchswitch],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const vValues = getValues();
            const from = FormatDateTIME(vValues?.dt_from_date);
            const To = FormatDateTIME(vValues?.dt_to_date);
            return await GetReportFilterDateWiseListEP(from, To, '', '', '', '', '', '', 'DOCTOR', '', '', '', '',
                '', true, 5, 1
            );
        },
    });

    const {
        data: DoctorServiceWiseReportWise,
        refetch: refetchDoctorServiceWiseReport,
        isFetching: isDoctorServiceWiseReportFetching,
        isLoading: DoctorServiceWiseReportLoding,
        isError: isDoctorServiceWiseReportError,
    } = useQuery({
        queryKey: ["DoctorServiceWiseReport", selectedTabName],
        refetchOnWindowFocus: false,
        enabled: selectedTabName !== 'Summarised Consultation',
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date) : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date) : '';
            const selectedTab = (selectedTabName === "OPD Consultation" || selectedTabName === "IPD Consultation") ? "Consultation" : selectedTabName;

            const billtype = selectedTabName === "OPD Consultation" ? "OPD" : selectedTabName === "IPD Consultation" ? "IPD" : "";
            return await GetDoctorServiceWiseReportEP(vValues?.ddl_doctor_id ?? '', from ?? '', To ?? '', billtype ?? '', selectedTab ?? '', true, 5, 1, ''
            );
        },
    });

    const {
        data: DoctorSummarisedReport,
        refetch: refetchDoctorSummarisedReport,
        isFetching: isDoctorSummarisedReportFetching,
        isLoading: DoctorSummarisedReportLoding,
        isError: isDoctorSummarisedReportError,
    } = useQuery({
        queryKey: ["DoctorSummarisedReport", watchFrom, watchTo, selectedTabName],
        refetchOnWindowFocus: false,
        enabled: selectedTabName === 'Summarised Consultation',
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            return await GetDoctorSummarisedReportEP(from ?? '', To ?? '', "", true, 5, 1, ''
            );
        },
    });

    const handleOnSearchClick = () => {
        refetchDoctorServiceWiseReport();
        refetchDoctorSummarisedReport();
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
            ddl_doctor_id: null,
            ddl_sponsor: [],
            ddl_sponsor_type: null,
            swt_filter_type: false,
        });
        refetchDoctorServiceWiseReport();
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
                                                    format={"dd/MM/yyyy"}
                                                    formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                                ></DateTimePickerRF>
                                            </Grid>
                                            <Grid sm={1.5}>
                                                <DateTimePickerRF name="dt_to_date" label={"To Date"}
                                                    format={"dd/MM/yyyy"}
                                                    formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                                                ></DateTimePickerRF>
                                            </Grid></>)}
                                    <Grid sm={2.5}>
                                        <SelectRF name={"ddl_doctor_id"} label={"Doctor Name"}>
                                            <Option value={null}>--Select All--</Option>
                                            {GetDoctor?.data?.map((data: { employee_id: number, employee_name: string }, index: number) => (
                                                <Option key={data?.employee_id} value={data?.employee_id}>
                                                    {data?.employee_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>



                                    <Grid sm={0.5} sx={{ marginTop: 1 }}>
                                        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                                            <Button size="sm" title="Search" variant="solid" color="primary"
                                                onClick={handleOnSearchClick}
                                                loading={isDoctorServiceWiseReportFetching}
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
                                <Tabs
                                    value={selectedListTab}
                                    onChange={handleTabChange}
                                    variant="outlined"
                                    aria-label="Pricing plan"
                                    sx={{
                                        ...tabSx,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        "--Tabs-spacing": "0.2rem",
                                    }}
                                >
                                    <TabList
                                        sx={{
                                            borderRadius: 5,
                                            p: 0,
                                            mb: 0.3,
                                            [`& .${tabClasses.root}`]: {
                                                fontSize: "sm",
                                                fontWeight: "lg",
                                                [`&.${tabClasses.focusVisible}`]: {
                                                    outlineOffset: "-4px",
                                                },
                                                [`&.${tabClasses.selected}`]: {
                                                    color: "white",
                                                    bgcolor: "var(--Main-Header-Background)",
                                                },
                                                [`&:not(.${tabClasses.selected})`]: {
                                                    bgcolor:
                                                        "var(--variant-softBg, var(--joy-palette-neutral-softBg, var(--joy-palette-neutral-100, #F0F4F8)))",
                                                    color: "gray",
                                                },
                                            },
                                        }}
                                    >

                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>OPD Consultaion</Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>IPD Consultaion</Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>Services </Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>Surgery</Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>Radiology</Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>Pathology</Tab>
                                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>Summarised Consultaion</Tab>
                                    </TabList>

                                    {[0, 1, 2, 3, 4, 5].map((tab) => (
                                        <TabPanel key={tab} value={tab} sx={{ mt: 0, pt: 0.3 }}>
                                            <Grid container sx={{ ...containerSpacing2CSS }}>
                                                <Grid xs={12}>
                                                    <Bms_doctor_report_with_service_segment
                                                        DoctorServiceWiseReportWise={DoctorServiceWiseReportWise?.data ?? []}
                                                    />
                                                </Grid>
                                            </Grid>
                                        </TabPanel>
                                    ))}

                                    {/* Summarised Consultation */}
                                    <TabPanel value={6} sx={{ mt: 0, pt: 0.3 }}>
                                        <Grid container sx={{ ...containerSpacing2CSS }}>
                                            <Grid xs={12}>
                                                <Bms_doctor_report_summarised_segment
                                                    DoctorSummarisedReport={DoctorSummarisedReport?.data ?? []} />
                                            </Grid>
                                        </Grid>
                                    </TabPanel>
                                </Tabs>
                            </Grid>

                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Bms_doctor_report_with_service_section);
Bms_doctor_report_with_service_section.displayName = "Bms_doctor_report_with_service_section";
