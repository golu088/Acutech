'use client';
import * as React from "react";
import { Grid, Stack } from '@mui/joy';
import { useForm } from "react-hook-form";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer, { buttonCodes } from "../../../_Containers/ButtonContainer";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { v4 as uuidv4 } from "uuid";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import { ErrorBoundary } from "react-error-boundary";
import Sym_unit_of_measurement_master_navigator_segment from "./sym_unit_of_measurement_master_navigator_segment";
import Sym_unit_of_measurement_master_segment from "./sym_unit_of_measurement_master_segment";
import { IUomMastrDefault } from "./sym_unit_of_measurement_master_playground_segment";
import Sym_unit_of_measurement_list_segment from "../sym_unit_of_measurement_list/sym_unit_of_measurement_list_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IUOMMasterTabs } from "./Isym_unit_of_measurement_master_section";
import Loader1 from "../../../../_Layouts/Loader1";
import { IUOMGroupMasterTabs } from "../sym_unit_of_measurement_group_master/Isym_unit_of_measurement_group_master_section";
import { IUOMGroupListTabs } from "../sym_unit_of_measurement_group_list/Isym_unit_of_measurement_group_list_section";
import { IUOMListTabs } from "../sym_unit_of_measurement_list/Isym_unit_of_measurement_list_section";

interface IUOMRef {
    getData: () => IUomMastrDefault
    clearAll: () => boolean
}
const SYM_unit_of_measurement_master_section = () => {
    const uomRef = React.useRef<IUOMRef>(null)
    const formMethods = useForm({
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const [segmentProperties, setSegmentProperty] = React.useState({
        isDisable: false,
        isLoading: false,
        isSaving: false,
        isUpdate: false
    });



    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4()
    });
    const handleOnSave = async () => {
        await uomRef?.current?.getData()
        console.log("uomRef", uomRef?.current?.getData());

    }
    const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {

        if (flag === "SAVE") {
            handleOnSave();
        } else if (flag === "NEW") {
            window.history.replaceState(null, '', window.location.pathname);
            await uomRef?.current?.clearAll()
        }

    };

    const onHandleItemClick = React.useCallback((pDiseaseID: number, index: number | null) => {
        // setDiseaseId(pDiseaseID);
        // setSelectNav(index)
    }, []);
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["uomMasterKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_uom_master");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });
    const segmentColValues: IUOMMasterTabs | undefined = React.useMemo(() => {
        const segmentValues: IUOMMasterTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_uom_master"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_uom_master"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IUOMMasterTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IUOMMasterTabs;
        }

    }, [formData]);


    // uom group tab
    const {
        isLoading: isFormLoadingUomGroup,
        error: formErrorUomGroup,
        data: formDataUomGroup,
        isFetching: isFormFetchingUomGroup,
        isError: isFormErrorUomGroup,
        isRefetching: isFormRefetchingUomGroup,
    } = useQuery({
        queryKey: ["uomGroupMasterKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_uom_group_master");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });
    const segmentColValuesUOMGroup: IUOMGroupMasterTabs | undefined = React.useMemo(() => {
        const segmentValues: IUOMGroupMasterTabs = {};

        if (!isFormErrorUomGroup && (formDataUomGroup)) {

            for (const [key, value] of Object.entries(formDataUomGroup)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_uom_group_master"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_uom_group_master"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IUOMGroupMasterTabs,
                column_form_rule_id: formDataUomGroup?.column_form_rule_id as Number,
                form_name: formDataUomGroup?.form_name as string,
                display_name: formDataUomGroup?.display_name as string
            } as IUOMGroupMasterTabs;
        }

    }, [formDataUomGroup]);


    //uom list
    const {
        isLoading: isFormLoadingUomList,
        error: formErrorUomList,
        data: formDataUomList,
        isFetching: isFormFetchingUomList,
        isError: isFormErrorUomList,
        isRefetching: isFormRefetchingUomList,
    } = useQuery({
        queryKey: ["uomListKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_uom_list");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });
    const segmentColValuesUOMList: IUOMListTabs | undefined = React.useMemo(() => {
        const segmentValues: IUOMListTabs = {};

        if (!isFormErrorUomList && (formDataUomList)) {

            for (const [key, value] of Object.entries(formDataUomList)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_uom_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_uom_list"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IUOMListTabs,
                column_form_rule_id: formDataUomList?.column_form_rule_id as Number,
                form_name: formDataUomList?.form_name as string,
                display_name: formDataUomList?.display_name as string
            } as IUOMListTabs;
        }

    }, [formDataUomList]);
    // uom group list
    const {
        isLoading: isFormLoadingUomGroupList,
        error: formErrorUomGroupList,
        data: formDataUomGroupList,
        isFetching: isFormFetchingUomGroupList,
        isError: isFormErrorUomGroupList,
        isRefetching: isFormRefetchingUomGroupList,
    } = useQuery({
        queryKey: ["uomGroupListKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_uom_group_list");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });
    const segmentColValuesUOMGroupList: IUOMGroupListTabs | undefined = React.useMemo(() => {
        const segmentValues: IUOMGroupListTabs = {};

        if (!isFormErrorUomGroupList && (formDataUomGroupList)) {

            for (const [key, value] of Object.entries(formDataUomGroupList)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_uom_group_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_uom_group_list"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IUOMGroupListTabs,
                column_form_rule_id: formDataUomGroupList?.column_form_rule_id as Number,
                form_name: formDataUomGroupList?.form_name as string,
                display_name: formDataUomGroupList?.display_name as string
            } as IUOMGroupListTabs;
        }

    }, [formDataUomGroupList]);


    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }
    return (

        <Stack sx={{ flexDirection: "row", gap: '12px' }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Stack sx={{ flexDirection: "column", gap: '12px' }}>
                    <ActionContainer renderFilters={undefined} renderMain={undefined}>
                        <Stack about="actionstack" sx={headerStackFluid1CSS}>
                            <ButtonContainer
                                P_ButtonSet={{
                                    isNewVisible: true, isSaveVisible: true,
                                    isSaveandNewVisible: true,
                                }}
                                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                            >

                            </ButtonContainer>
                        </Stack>


                    </ActionContainer>
                    <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                        {segmentColValues?.tab_uom_master?.tab_visibility && (
                            <Grid sm={12} xs={12} md={12}>
                                <Sym_unit_of_measurement_master_segment ref={uomRef}
                                    tab_uom_master={segmentColValues?.tab_uom_master}
                                    tab_uom_group_master={segmentColValuesUOMGroup?.tab_uom_group_master}
                                    tab_uom_group_list={segmentColValuesUOMGroupList?.tab_uom_group_list}
                                />
                            </Grid>
                        )}
                        {/* {segmentColValues?.tab_uom_master_playground?.tab_visibility && (
                            <Grid sm={12} xs={12} md={12}>
                                <Sym_unit_of_measurement_master_playground_segment
                                    tab_uom_master_playground={segmentColValues?.tab_uom_master_playground} />
                            </Grid>
                        )} */}
                        {segmentColValuesUOMList?.tab_uom_list?.tab_visibility && (
                            <Grid sm={12} md={12} xs={12}>
                                <Sym_unit_of_measurement_list_segment
                                    tab_uom_list={segmentColValuesUOMList?.tab_uom_list}></Sym_unit_of_measurement_list_segment>
                            </Grid>
                        )}

                    </Grid>

                </Stack>
            </ErrorBoundary>
            <NavigatorContainer>
                <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                    <Sym_unit_of_measurement_master_navigator_segment />
                </ErrorBoundary>
            </NavigatorContainer>
        </Stack>

    );
};

export default React.memo(SYM_unit_of_measurement_master_section);
SYM_unit_of_measurement_master_section.displayName = "SYM_unit_of_measurement_master_section"
