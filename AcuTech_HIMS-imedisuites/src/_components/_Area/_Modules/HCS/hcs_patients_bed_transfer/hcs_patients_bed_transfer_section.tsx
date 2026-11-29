"use client";
import { containerSpacing1CSS, headerBoxFluid1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { Box, Button, Grid, IconButton, Option, Stack } from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import Hcs_patients_bed_transfer_details_segment from "./hcs_patients_bed_transfer_details_segment";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IBedTransferFormTabs } from "./Ihcs_patients_bed_transfer_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from '@mui/icons-material/Replay';
import Loader1 from "../../../../_Layouts/Loader1";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import { GetTransferBedListEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB";
import Loader2 from "../../../../_Layouts/Loader2";
import { iconSize_15px } from "@acutech_appearance/iconSize";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {

}
interface IdefaultValue {
    txt_search: string;
    ddl_nursing_station_id: number;
    ddl_facility_type_id: number;
}
const initValues: IdefaultValue = {
    txt_search: "",
    ddl_nursing_station_id: 0,
    ddl_facility_type_id: 0
}
const Hcs_patients_bed_transfer_section = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const [sectionProperty, setSectionProperties] = React.useState({
        isSearchLoading: false,
        isClearLoading: false,
        sectionKey: uuidv4(),
    });
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const {
        data: facilitiesData,
        refetch: refetchFacilitiesData,
        isFetching: isFacilitiesDataFetching,
        isLoading: isFacilitiesDataLoading,
    } = useQuery({
        queryKey: ["FacilityKey"],
        queryFn: async () => {
            const jsonFilter = { "Flag": 'ASSISIGNABLE_PATIENT_FACILITY', }
            return await GetFacilitiesEP(true, JSON.stringify(jsonFilter));
        },
    });
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["hcs_patients_bed_transfer"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("hcs_patients_bed_transfer");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });
    const { data: ListDetails, isLoading: islistLoading, refetch: islistReftch, isFetching: islistFetching } = useQuery({
        queryKey: ["bed_list"],
        queryFn: async () => {
            const vValues = getValues();

            return await GetTransferBedListEP(vValues?.ddl_facility_type_id ?? 0, vValues?.txt_search, '', true, 5, 1, '');
        },
    });
    const handleOnSearchClick = (async () => {
        try {
            setSectionProperties(prev => ({ ...prev, isSearchLoading: true }))
            await islistReftch()
        } finally {
            setSectionProperties(prev => ({ ...prev, isSearchLoading: false }))
        }
    })

    const handleOnClearClick = (async () => {
        try {
            setSectionProperties(prev => ({ ...prev, isClearLoading: true }))
            reset({ ...initValues })
            await islistReftch();
        } finally {
            setSectionProperties(prev => ({ ...prev, isClearLoading: false }))
        }

    })

    const segmentColValues: IBedTransferFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBedTransferFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_action_container_details"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_action_container_details"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }

            return {
                ...segmentValues as IBedTransferFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IBedTransferFormTabs;
        }

    }, [formData]);

    if (isAuthLoading === true || (isFormLoading === true && isFormError === false)) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}></Loader1>
    }

    return (
        <React.Fragment>
            {isFormError ? (
                <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
                    setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
                }}>Reload</Button>
            ) : (
                <FormProvider {...formMethods}>
                    <Stack sx={{ flexDirection: "row", gap: "12px" }}>
                        <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
                            <ActionContainer renderFilters={undefined} renderMain={undefined}>
                                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                                    <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                                        <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }} xs={12} md={12} lg={12}>
                                            {segmentColValues?.tab_action_container_details?.columns?.ddl_facility_type_id?.column_visibility && (
                                                <Grid xs={12} sm={3} md={3} lg={3}>
                                                    <SelectRF name="ddl_facility_type_id"
                                                        label={segmentColValues?.tab_action_container_details?.columns?.ddl_facility_type_id?.column_display_name_1}>
                                                        <Option value={''}>--Select--</Option>
                                                        {facilitiesData?.data?.map(
                                                            (item: { facility_code: string, facility_name: string }, index: number) => (
                                                                <Option key={item.facility_code} value={item.facility_code}>
                                                                    {item.facility_name}
                                                                </Option>
                                                            )
                                                        )}
                                                    </SelectRF>
                                                </Grid>
                                            )}
                                            {segmentColValues?.tab_action_container_details?.columns?.ddl_nursing_station_id?.column_visibility && (
                                                <Grid xs={12} sm={3} md={3} lg={3}>
                                                    <SelectRF name="ddl_nursing_station_id"
                                                        label={segmentColValues?.tab_action_container_details?.columns?.ddl_nursing_station_id?.column_display_name_1}>

                                                    </SelectRF>
                                                </Grid>
                                            )}
                                            {segmentColValues?.tab_action_container_details?.columns?.txt_search?.column_visibility && (
                                                <Grid xs={8} sm={3} md={3} lg={3}>
                                                    <InputRF
                                                        name="txt_search"
                                                        title={"Search"}
                                                        label={segmentColValues?.tab_action_container_details?.columns?.txt_search?.column_display_name_1}
                                                        autoComplete="off" >
                                                    </InputRF>
                                                </Grid>
                                            )}

                                            <Grid xs={4} sm={2} md={2} lg={3}  >
                                                <Box
                                                    sx={{
                                                        alignSelf: "self-end",
                                                        display: "flex",
                                                        marginTop: "12px"

                                                    }}
                                                    gap={0.5}

                                                >
                                                    {segmentColValues?.tab_action_container_details?.columns?.btn_search?.column_visibility && (
                                                        <Button
                                                            // sx={{ padding: "5px 10px", height: "26px" }}
                                                            size="sm"
                                                            title="Search"
                                                            loading={sectionProperty?.isSearchLoading}
                                                            // variant="soft"
                                                            // color="warning"
                                                            startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}
                                                            onClick={handleOnSearchClick}
                                                        >
                                                            {segmentColValues?.tab_action_container_details?.columns?.btn_search?.column_display_name_1}
                                                        </Button>
                                                    )}

                                                    {segmentColValues?.tab_action_container_details?.columns?.btn_clear?.column_visibility && (
                                                        <IconButton
                                                            // sx={{ padding: "5px 10px", height: "28px" }}
                                                            variant="soft"
                                                            color="danger"
                                                            title="Clear"
                                                            loading={sectionProperty?.isClearLoading}
                                                            onClick={handleOnClearClick}
                                                            size="sm"
                                                        >
                                                            <ClearAllIcon></ClearAllIcon>
                                                        </IconButton>)}
                                                </Box>

                                            </Grid>

                                        </Grid>
                                    </Box>
                                    {/* <ButtonContainer
                                        P_ButtonSet={{
                                            isNewVisible: false,
                                            isSaveVisible: true,
                                            isSaveandNewVisible: false
                                        }}>

                                    </ButtonContainer> */}
                                </Stack>
                            </ActionContainer>
                            <Box>
                                <Loader2
                                    sx={{ display: Boolean(islistLoading || islistFetching) ? 'flex' : 'none' }}
                                    msg={`Loading  data ..`}>
                                </Loader2>
                                <Grid container sx={{ ...containerSpacing1CSS, visibility: Boolean(islistLoading || islistFetching) ? 'hidden' : 'visible' }}
                                >
                                    <Grid xs={12}>
                                        <Hcs_patients_bed_transfer_details_segment
                                            tab_transfer_bed_details={segmentColValues?.tab_transfer_bed_details}
                                            ListDetails={ListDetails?.data ?? []}
                                            handleOnSearchClick={handleOnSearchClick}
                                        />

                                    </Grid>

                                </Grid>
                            </Box>

                        </Stack>
                    </Stack>
                </FormProvider>)}
        </React.Fragment>

    )
}
export default React.memo(Hcs_patients_bed_transfer_section)
Hcs_patients_bed_transfer_section.displayName = 'Hcs_patients_bed_transfer_section'