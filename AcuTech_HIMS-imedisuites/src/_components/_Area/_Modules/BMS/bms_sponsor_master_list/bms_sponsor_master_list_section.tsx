"use client";
import * as React from "react";
import BMS_sponsor_master_list_segment from "./bms_sponsor_master_list_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { ISponsorListTabs } from "./Ibms_sponsor_master_list_section";
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/joy";
import ReplayIcon from "@mui/icons-material/Replay";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import ActionContainer from "../../../_Containers/ActionContainer";
import {
    containerSpacing1CSS, headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import { GetSponsorListEP } from "@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { ErrorBoundary } from "react-error-boundary";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";

interface IinitValues {
    from_date: Date | null;
    to_date: Date | null;
    txt_search_key: string;
    swt_status: boolean;
}
const initValues: IinitValues = {
    from_date: null,
    to_date: null,
    txt_search_key: "",
    swt_status: true,
};

const BMS_sponsor_master_list_section = () => {
    const [sectionProperty, setSectionProperties] = React.useState({
        // isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
    });
    const router = useRouter();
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
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isError: isFormError,
        refetch,
    } = useQuery({
        queryKey: ["supplier_list"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            let formName = "bms_sponsor_master_list";

            const res = await GetUserFormRuleEP(formName);

            if (res.data[0]) {
                return res.data[0];
            }
            return {};
        },
    });
    // console.log("formData", formData);
    if (isFormError) {
        throw new CustomPageLoadError("SERVER_ERROR", "E0001", "SponsorMasterListDataQuery", "bms_sponsor_master_list_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    }
    const segmentColValues: ISponsorListTabs | undefined = React.useMemo(() => {
        const segmentValues: ISponsorListTabs = {
            tab_sponsor_list: undefined,
        };
        if (!isFormError && formData) {
            for (const [key, value] of Object.entries(formData)) {
                if (Array.isArray(value)) {
                    for (const f_tabs of value) {
                        segmentValues[
                            (f_tabs.tab_internal_control_id as unknown) as "tab_sponsor_list"
                        ] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {
                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }

                                segmentValues[
                                    (f_tabs.tab_internal_control_id as unknown) as "tab_sponsor_list"
                                ]!.columns = Object.fromEntries(ccl);
                            }
                        }
                    }
                }
            }

            return {
                ...(segmentValues as ISponsorListTabs),
                ...(segmentValues as ISponsorListTabs),
                column_form_rule_id: formData?.column_form_rule_id,
                form_name: formData?.form_name,
                display_name: formData?.display_name,
            } as ISponsorListTabs;
        }
    }, [formData]);
    console.log("formData", formData);

    const {
        data: sponsorlist,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: sponsorRefetch,
    } = useQuery({
        queryKey: ["SponsorListKey"],
        queryFn: async () => {
            debugger;
            const vValues = getValues();
            return await GetSponsorListEP(
                vValues.from_date?.toISOString() ?? "",
                vValues.to_date?.toISOString() ?? "",
                vValues.txt_search_key,
                vValues.swt_status,
                5,
                1
            );
        },
    });
    const NewClick = async () => {
        router.push(`/BMS/bms_sponsor_master_details`);
    };
    const handleOnNewClick = async (flag: string, value: string) => {
        if (flag === "NEW") {
            NewClick();
        }
    };
    const handleOnSearchClick = () => {
        sponsorRefetch();
    };
    const handleOnClearClick = () => {
        reset(initValues);
        sponsorRefetch();
    };
    if (isFormLoading === true && isFormError === false) {
        return (
            <Loader1
                msg={isFormLoading === true ? "Loading..." : "Checking.."}
            ></Loader1>
        );
    }
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                {isListError ? (
                    <Button
                        sx={{ alignSelf: "center", my: 1, mx: 1 }}
                        startDecorator={<ReplayIcon></ReplayIcon>}
                        variant="soft"
                        loading={isListLoading || isListFetching || isListRefetching}
                        color="warning"
                        onClick={() => {
                            setSectionProperties((prev) => ({
                                ...prev,
                                sectionKey: uuidv4(),
                            }));
                        }}
                    >
                        Reload
                    </Button>
                ) : (
                    <Stack sx={{ flexDirection: "row", gap: "12px", width: '100%' }}>
                        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                            <Stack sx={{ flexDirection: "column", gap: "12px", width: '100%' }}>
                                <ActionContainer
                                    renderFilters={undefined}
                                    renderMain={
                                        <Grid container xs={12} spacing={1}>
                                            <Grid xs={12} sm={3} md={2} lg={1.5}>
                                                <Stack
                                                    direction={"column"}
                                                    sx={{
                                                        display: "flex",
                                                    }}
                                                >
                                                    <FormLabelAT>Status</FormLabelAT>
                                                    <SwitchRF
                                                        sx={{ display: "flex", alignSelf: "start" }}
                                                        size="sm"
                                                        name="swt_status"
                                                        startDecorator={"Inactive"}
                                                        endDecorator={"Active"}
                                                    />
                                                </Stack>
                                            </Grid>
                                            <Grid xs={12} sm={3} md={2} lg={2}>
                                                <DatePickerRF
                                                    label="From "
                                                    name="from_date"
                                                    format="dd/MM/yyyy"
                                                    inputFormat="yyyy/dd/MM"
                                                    formControlSx={{ width: "100%" }}
                                                />
                                            </Grid>
                                            <Grid xs={12} sm={3} md={2}>
                                                <DatePickerRF
                                                    label="To"
                                                    name="to_date"
                                                    format="dd/MM/yyyy"
                                                    inputFormat="yyyy/dd/MM"
                                                    formControlSx={{ width: "100%" }}
                                                />
                                            </Grid>
                                            <Grid xs={12} sm={9} md={3}>
                                                <InputRF
                                                    // fullWidth
                                                    name="txt_search_key"
                                                    label="Search"
                                                    type="text"
                                                    autoComplete="off"
                                                ></InputRF>
                                            </Grid>
                                            <Grid xs={12} sm={3} md={2}>
                                                <Stack
                                                    marginTop={2}
                                                    spacing={2}
                                                    direction="row"
                                                    height={"28px"}
                                                >
                                                    <Button
                                                        sx={{ padding: "5px 10px" }}
                                                        size="sm"
                                                        title="Search"
                                                        loading={isListFetching}
                                                        variant="soft"
                                                        color="warning"
                                                        startDecorator={<SearchIcon />}
                                                        onClick={handleOnSearchClick}
                                                    >
                                                        Search
                                                    </Button>
                                                    <IconButton
                                                        sx={{ padding: "5px 10px" }}
                                                        variant="soft"
                                                        color="danger"
                                                        title="Clear"
                                                        onClick={handleOnClearClick}
                                                        size="sm"
                                                    >
                                                        <ClearAllIcon></ClearAllIcon>
                                                    </IconButton>
                                                </Stack>
                                            </Grid>
                                        </Grid>
                                    }
                                >
                                    <Stack about="actionstack" sx={headerStackFluid1CSS}>
                                        <ButtonContainer
                                            P_ButtonSet={{ isNewVisible: true }}
                                            handleOnSubheaderButtonClick={handleOnNewClick}
                                        ></ButtonContainer>
                                    </Stack>
                                </ActionContainer>
                                {!isListLoading && (isListError || !sponsorlist?.data) ? (
                                    <Box display={"flex"} justifyContent={"center"}>
                                        <Typography
                                            sx={{
                                                fontWeight: "bold",
                                                fontSize: "15px",
                                            }}
                                        >
                                            {sponsorlist?.action !== "success" && !sponsorlist?.data
                                                ? "Data Not Found"
                                                : "Something wrong happened"}
                                        </Typography>
                                    </Box>
                                ) : (
                                    <Grid
                                        key={sectionProperty.sectionKey}
                                        container
                                        sx={{ ...containerSpacing1CSS }}
                                    >
                                        {/* <ErrorBoundary fallback={<div>Something went wrong...!</div>}> */}
                                        {segmentColValues?.tab_sponsor_list?.tab_visibility && (
                                            <Grid sm={12} xs={12} md={12}>
                                                <BMS_sponsor_master_list_segment
                                                    sponsorlist={sponsorlist?.data}
                                                    isLoading={isListLoading}
                                                    tab_sponsor_list={segmentColValues?.tab_sponsor_list}
                                                ></BMS_sponsor_master_list_segment>
                                            </Grid>
                                        )}
                                        {/* </ErrorBoundary> */}
                                    </Grid>
                                )}
                            </Stack>
                        </ErrorBoundary>
                    </Stack>
                )}
            </FormProvider>
        </React.Fragment>
    );
};
export default React.memo(BMS_sponsor_master_list_section);
BMS_sponsor_master_list_section.displayName = "BMS_sponsor_master_list_section";