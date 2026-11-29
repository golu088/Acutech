'use client'
import * as React from "react";
import { Button, Grid, Stack } from '@mui/joy';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { useQuery } from '@tanstack/react-query';
import Hcs_disease_group_list_segment from './hcs_disease_group_list_segment';
import { useRouter } from 'next/navigation';
import { buttonCodes } from '../../../../_Layouts/CommonSubheaderButton1';
import { IGroupDiseaseFormTabs } from '../hcs_disease_group_form/Ihcs_disease_form_group_section';
import { IDiseaseGroupListTabs } from './Ihcs_disease_group_list_section';
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from '@mui/icons-material/Replay';
import { FormProvider, useForm } from "react-hook-form";
import Loader1 from "../../../../_Layouts/Loader1";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
const HCS_disease_group_list_section = () => {
    const router = useRouter()
    const formMethods = useForm({
        // mode: "onBlur",
        // defaultValues: defaultValue,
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
        isLoading: isListLoading,
        error: listError,
        data: groupListData,
        refetch: formref,
        isError: isListError,
    } = useQuery({
        queryKey: ["disease_group_list"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let formName = "hcs_disease_group_list";

            const res = await GetUserFormRuleEP(formName);

            if (res.data[0]) {
                return res.data[0]
            }
            return {};
        },

    });
    console.log("formData", groupListData)
    if (isListError) {
        throw new CustomPageLoadError("SERVER_ERROR", "E0001", "disease_group_list", "HCS_disease_group_list_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    }
    const segmentColValues: IDiseaseGroupListTabs | undefined = React.useMemo(() => {
        const segmentValues: IDiseaseGroupListTabs = {};
        if (!isListError && (groupListData)) {

            for (const [key, value] of Object.entries(groupListData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {


                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_disease_group_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }

                                segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_disease_group_list"]!.columns = Object.fromEntries(ccl);
                            }

                        }

                    }
                }

            }

            return {
                ...segmentValues as IDiseaseGroupListTabs,
                ...segmentValues, column_form_rule_id: groupListData?.column_form_rule_id, form_name: groupListData?.form_name
                , display_name: groupListData?.display_name
            } as IDiseaseGroupListTabs
        }


    }, [groupListData]);

    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isRefetching: isFormRefetching,
        isError: isFormError,
        refetch,
    } = useQuery({
        queryKey: ["DiseaseFormKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("hcs_disease_group");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });

    console.log('formData', formData);
    const segmentColValuesGroup: IGroupDiseaseFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IGroupDiseaseFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_disease_group"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_disease_group"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IGroupDiseaseFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IGroupDiseaseFormTabs;
        }

    }, [formData]);

    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4()
    });
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "NEW") {
            router.push(
                '/HCS/hcs_disease_group'
            )
        }

    };
    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }

    return (

        <FormProvider {...formMethods}>
            {isFormError ? (
                <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
                    setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
                }}>Reload</Button>
            ) : (
                <Stack sx={{ flexDirection: "row", gap: '12px' }}>
                    <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                        <Stack sx={{ flexDirection: "column", gap: '12px' }}>
                            <ActionContainer renderFilters={undefined} renderMain={undefined}>
                                {/* <Divider></Divider> */}

                                <Stack about="actionstack" sx={headerStackFluid1CSS}>

                                    <ButtonContainer P_ButtonSet={{ isNewVisible: true }}
                                        handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                                    >
                                    </ButtonContainer>
                                </Stack>

                            </ActionContainer>
                            <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                                {segmentColValues?.tab_disease_group_list?.tab_visibility && (
                                    <Grid>
                                        <Hcs_disease_group_list_segment tab_disease_group_list={segmentColValues?.tab_disease_group_list} tab_disease_group={segmentColValuesGroup?.tab_disease_group}></Hcs_disease_group_list_segment>
                                    </Grid>
                                )}
                            </Grid>
                        </Stack>
                    </ErrorBoundary>
                </Stack>)}
        </FormProvider >

    )
}

export default React.memo(HCS_disease_group_list_section);