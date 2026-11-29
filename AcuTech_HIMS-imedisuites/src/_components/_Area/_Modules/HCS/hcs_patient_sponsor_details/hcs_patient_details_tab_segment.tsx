"use client"
import { Grid, Tab, TabList, TabPanel, Tabs, tabClasses } from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import Hcs_patient_plan_details_segment from "./hcs_patient_plan_details_segment";
import Hcs_patient_details_authorization_details_segment from "./hcs_patient_details_authorization_details_segment";
import Hcs_patient_details_receipt_details_segment from "./hcs_patient_details_receipt_details_segment";
import Hcs_patient_details_return_details_segment from "./hcs_patient_details_return_details_segment";
import { IAuthorizationDetail, IEncounterDetail, IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import { ImmutableObject } from "@hookstate/core";

export type IPatientPlanDetailsRef = {
    getData(): JSON;
    crearAll(): boolean;
}
export type IPatientAuthorizationDetailsRef = {
    getData(): JSON;
    crearAll(): boolean;
}
interface IStoreLocationTab {
    customer_name: string;
}
const tabSx = {
    // overflowX: "auto",
    // overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "thin",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
};
export interface IProps {
    tab_patient_plan_details?: IPatientDetailsTabDetails | undefined;
    tab_patient_authorization_details?: IPatientDetailsTabDetails | undefined;
    tab_sponsor_authorization_popup?: IPatientDetailsTabDetails | undefined;
    tab_receipt_details?: IPatientDetailsTabDetails | undefined;
    tab_return_details?: IPatientDetailsTabDetails | undefined;
    segmentProperties1: {
        patient_id: number;
        patient_encounter_id: number;
    };
    data?: string;
    planDetail?: IEncounterDetail[]
    billing_header_id?: number;
    type?: string
    isLoading?: boolean
    patient_encounter_id?: number
}
export interface IPlan {
    tab_index?: number;
    plan_reference_id?: string
    tpa_reference_id?: string
    customer_name?: string
    json_authorization_details?: IAuthorizationDetail[]
}
const HCS_patient_details_tab_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const Sectionstore = useStoreSection();
    const segmentProperties1 = props?.segmentProperties1
    const tab_patient_plan_details = props?.tab_patient_plan_details;
    const tab_patient_authorization_details = props?.tab_patient_authorization_details;
    const tab_sponsor_authorization_popup = props?.tab_sponsor_authorization_popup;
    const tab_receipt_details = props?.tab_receipt_details;
    const tab_return_details = props?.tab_return_details;
    const PatientPlanDetailsRef = React.useRef<IPatientPlanDetailsRef>(null);
    const PatientAuthorizationDetailsRef = React.useRef<IPatientAuthorizationDetailsRef>(null);
    const storeLocationTabList = React.useMemo(
        () => (Sectionstore.getjson_sponsor_detail_list() ?? []).filter((x) => x != null),
        [Sectionstore.getjson_sponsor_detail_list()]
    );
    const data = props?.data;

    const billing_header_id = props?.billing_header_id
    const { planDetail } = props;
    const [selectedPlanTabProperty, setPlanTabProperty] = React.useState({
        tab_index: 0,
    });
    // const mPlan = React.useMemo(() => {
    //     if (storeLocationTabList && storeLocationTabList.length > 0) {
    //         return storeLocationTabList[selectedPlanTabProperty.tab_index]
    //     } else {
    //         return null
    //     }
    // }, [selectedPlanTabProperty.tab_index, storeLocationTabList]) as unknown as IPlan
    // console.log("storeLocationTabList", storeLocationTabList, mPlan);
    React.useEffect(() => {
        if (storeLocationTabList.length === 0) {
            setPlanTabProperty({ tab_index: 0 });
        } else if (selectedPlanTabProperty.tab_index >= storeLocationTabList.length) {
            setPlanTabProperty({ tab_index: 0 });
        }
    }, [storeLocationTabList.length]);

    const mPlan = React.useMemo(() => {
        if (storeLocationTabList && storeLocationTabList.length > 0) {
            return storeLocationTabList[selectedPlanTabProperty.tab_index] ?? storeLocationTabList[0] ?? null;
        }
        return null;
    }, [selectedPlanTabProperty.tab_index, storeLocationTabList]) as unknown as IPlan;
    const formMethods = useForm({
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;
    // React.useEffect(() => {
    //     if (PlanDetail && PlanDetail.length > 0) {
    //         const vDefaultIndex = PlanDetail.findIndex((x) => 0);
    //         const vDefaultLocTab = PlanDetail.find((x) => 0);
    //         if (vDefaultIndex >= 0) {
    //             setPlanTabProperty({
    //                 tab_index: Number(vDefaultIndex),
    //             });
    //         } else {
    //             setPlanTabProperty({
    //                 tab_index: 0,
    //             });
    //         }
    //     }
    // }, [PlanDetail]);

    // React.useEffect(() => {
    //     if (planDetail && planDetail.length > 0) {  // ✅
    //         const vDefaultIndex = planDetail.findIndex((x) => 0);
    //         if (vDefaultIndex >= 0) {
    //             setPlanTabProperty({ tab_index: Number(vDefaultIndex) });
    //         } else {
    //             setPlanTabProperty({ tab_index: 0 });
    //         }
    //     }
    // }, [planDetail]);  // ✅
    const handleOnPlanTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
        React.startTransition(async () => {
            if (newValue !== null && typeof newValue === 'number') {
                await setPlanTabProperty({
                    tab_index: newValue,
                });
            }
        })
    }, [])
    return (
        <FormProvider {...formMethods}>
            <Grid xs={12}>
                {storeLocationTabList && storeLocationTabList.length > 0 ?

                    <Tabs
                        onChange={handleOnPlanTabChange}
                        value={selectedPlanTabProperty.tab_index}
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

                            {/* <Tabs
                                variant="outlined"
                                onChange={handleOnPlanTabChange}
                                value={selectedPlanTabProperty.tab_index}
                                aria-label="Pricing plan"
                                sx={{
                                    borderRadius: 'lg',
                                    boxShadow: 'sm',
                                    overflow: 'auto',
                                }} >
                                <TabList
                                    disableUnderline
                                    tabFlex={1}
                                    sx={{
                                        [`& .${tabClasses.root}`]: {
                                            fontSize: 'sm',
                                            fontWeight: 'lg',
                                            [`&[aria-selected="true"]`]: {
                                                color: 'primary.500',
                                                bgcolor: 'background.surface',
                                            },
                                            [`&.${tabClasses.focusVisible}`]: {
                                                outlineOffset: '-4px',
                                            },
                                        },
                                    }}
                                > */}
                            {storeLocationTabList?.map((x, index: number) =>
                                <Tab disableIndicator variant="soft" key={index} sx={{ flexGrow: 1 }}>
                                    {(x as unknown as { customer_name?: string })?.customer_name ?? ""}
                                </Tab>)}
                        </TabList>

                        {storeLocationTabList?.map((x, index: number) => {

                            const insuranceName = (x as unknown as { customer_name?: string })?.customer_name ?? "";

                            const updatedData =
                                props?.type === "TPA" && insuranceName
                                    ? `${data ?? ""} | ${insuranceName}`
                                    : data;
                            console.log("props", props?.type, insuranceName, updatedData)
                            return (
                                <TabPanel value={index} key={index} >
                                    <Grid container sx={containerSpacing2CSS}>
                                        {(props?.type !== "Cash" && tab_patient_plan_details?.tab_visibility) && (
                                            <Grid xs={12} sm={12} md={12} sx={{ m: 0 }}>
                                                <Hcs_patient_plan_details_segment
                                                    mPlan={mPlan}
                                                    isLoading={props?.isLoading}
                                                    pIndex={Number(index)}
                                                    tab_patient_plan_details={tab_patient_plan_details}
                                                    ref={PatientPlanDetailsRef}
                                                    patient_encounter_id={props?.patient_encounter_id}
                                                ></Hcs_patient_plan_details_segment>
                                            </Grid>
                                        )}
                                        {tab_patient_plan_details?.tab_visibility && (
                                            <Grid xs={12} sm={12} md={12} sx={{ m: 0 }}>
                                                <Hcs_patient_details_authorization_details_segment
                                                    type={props?.type}
                                                    planDetail={planDetail}
                                                    cindex={selectedPlanTabProperty.tab_index}
                                                    data={updatedData}
                                                    mPlan={mPlan}
                                                    segmentProperties1={segmentProperties1}
                                                    pIndex={Number(index)}
                                                    tab_patient_authorization_details={tab_patient_authorization_details}
                                                    tab_sponsor_authorization_popup={tab_sponsor_authorization_popup}
                                                    ref={PatientAuthorizationDetailsRef}
                                                    patient_encounter_id={props?.patient_encounter_id}
                                                ></Hcs_patient_details_authorization_details_segment>
                                            </Grid>
                                        )}
                                    </Grid>
                                    <Grid container sx={containerSpacing2CSS}>
                                        {tab_receipt_details?.tab_visibility && (
                                            <Grid xs={12} sm={6} md={6}>
                                                <Hcs_patient_details_receipt_details_segment
                                                    billing_header_id={billing_header_id}
                                                    tab_receipt_details={tab_receipt_details}
                                                    patient_encounter_id={props?.patient_encounter_id}
                                                ></Hcs_patient_details_receipt_details_segment>
                                            </Grid>
                                        )}
                                        {tab_return_details?.tab_visibility && (
                                            <Grid xs={12} sm={6} md={6}>
                                                <Hcs_patient_details_return_details_segment
                                                    billing_header_id={billing_header_id}
                                                    tab_return_details={tab_return_details}
                                                    patient_encounter_id={props?.patient_encounter_id}
                                                ></Hcs_patient_details_return_details_segment>
                                            </Grid>
                                        )}
                                    </Grid>

                                </TabPanel>
                            )
                        }


                        )}
                    </Tabs>
                    : ""}
            </Grid>
        </FormProvider>
    )
}
export default React.memo(HCS_patient_details_tab_segment);
HCS_patient_details_tab_segment.displayName = "HCS_patient_details_tab_segment";


