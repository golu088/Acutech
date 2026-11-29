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
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { buttonCodes } from "@acutech_CONTAINTER/ButtonContainer";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import Hcs_patient_revenue_facility_wise_segment from "./hcs_patient_revenue_facility_wise_segment";
import { GetPatientRevenueFacilityWiseEP } from "@acutech_WEP/Report/HCS/hcs_patient_revenue_wise_facilityWEB/hcs_patient_revenue_wise_facilityWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";


ModuleRegistry.registerModules([AllCommunityModule]);
interface IinitValues {

    dt_to_date: Date | string | null;
    dt_from_date: Date | string | null;
    ddl_Facility?: string | number | null;
    swt_filter_type?: boolean;
    ddl_item?: string | number | null;
    txt_search_key?: string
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
    ddl_item: "ITEMS",
    dt_to_date: new Date(),
    ddl_Facility: null,

    swt_filter_type: false,

    txt_search_key: '',

};

const Hcs_patient_revenue_facility_wise_section = () => {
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
    const watchFrom = watch("dt_from_date");
    const watchTo = watch("dt_to_date");
    const watchswitch = watch("swt_filter_type");
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {
            //   onHandleSaveButton();
        } else if (flag === "NEW") {
            reset({ ...initValues })
        }
    };

    const {
        data: facilitiesData,
        refetch: refetchFacilitiesData,
        isFetching: isFacilitiesDataFetching,
        isLoading: isFacilitiesDataLoading,
    } = useQuery({
        queryKey: ["FacilitiesDataKey", watchFrom, watchTo, watchswitch],
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            return await GetReportFilterDateWiseListEP(
                from,
                To,
                "",

                "",
                "",
                "",
                "",
                "",
                "REVNENUE_CATEGORY",
                "",
                "",
                "",
                "",
                "",
                true,
                5,
                1
            );
        },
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
            setValue("ddl_item", "ITEMS")
        }

    }, [ItemType?.data])
    const {
        data: PatientRevenueFacilityWise,
        refetch: refetchPatientRevenueFacilityWise,
        isFetching: isPatientRevenueFacilityWiseFetching,
        isLoading: PatientRevenueFacilityWiseLoding,
        isError: isPatientRevenueFacilityWiseError,
    } = useQuery({
        queryKey: ["PatientRevenueFacilityWise",],
        refetchOnWindowFocus: false,
        // enabled: Number(watchdoctor) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const from = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_from_date)?.split(' ')[0] : '';
            const To = vValues?.swt_filter_type === false ? FormatDateTIME(vValues?.dt_to_date)?.split(' ')[0] : '';
            const itemtype = vValues?.ddl_item === 'ITEMS' ? "ONLY_PACKAGE" : vValues?.ddl_item === 'PACKAGE' ? 'ONLY_PACKAGE_ITEM' : '';
            return await GetPatientRevenueFacilityWiseEP(from ?? '', To ?? '', vValues?.ddl_Facility ?? '', itemtype,
                false, vValues?.txt_search_key ?? "", true, 1, 5, ''
            );
        },
    });
    const handleOnSearchClick = () => {
        refetchPatientRevenueFacilityWise();
    };
    const handleOnClearClick = () => {
        reset({
            ...initValues
        });
        refetchPatientRevenueFacilityWise();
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
                                    <Grid sm={1.5}>
                                        <SelectRF name={"ddl_Facility"} label={"Bed Category"}>
                                            <Option value={null}>--Select All--</Option>
                                            {facilitiesData?.data?.map((data: { facility_id: number, facility_name: string }, index: number) => (
                                                <Option key={data?.facility_id} value={data?.facility_id}>
                                                    {data?.facility_name}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                    <Grid sm={1.5}>
                                        <SelectRF name={"ddl_item"} label={"Item Type"}>
                                            <Option value={null}>--Select All--</Option>
                                            {ItemType?.data?.map((data: { code: string, value: string }, index: number) => (
                                                <Option key={data?.code} value={data?.code}>
                                                    {data?.value}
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
                                                loading={isPatientRevenueFacilityWiseFetching}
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
                                <Hcs_patient_revenue_facility_wise_segment
                                    PatientRevenueFacilityWise={PatientRevenueFacilityWise?.data ?? []}
                                    loading={PatientRevenueFacilityWiseLoding || isPatientRevenueFacilityWiseFetching}
                                />
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack >
        </FormProvider >
    );
};

export default React.memo(Hcs_patient_revenue_facility_wise_section);
Hcs_patient_revenue_facility_wise_section.displayName = "Hcs_patient_revenue_facility_wise_section";
