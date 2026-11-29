'use client'
import * as React from "react";
import { Button, Grid, Stack } from '@mui/joy';
import Hcs_disease_list_segment from './hcs_disease_list_segment';
import { useQuery } from '@tanstack/react-query';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { IDiseaseListTabs } from './Ihcs_disease_list_section';
import { useRouter } from 'next/navigation';
import { buttonCodes } from '../../../../_Layouts/CommonSubheaderButton1';
import Loader1 from '../../../../_Layouts/Loader1';
import { FormProvider, useForm } from "react-hook-form";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from '@mui/icons-material/Replay';
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
const HCS_disease_list_section = () => {
    const router = useRouter()
    const formMethods = useForm({
        // mode: "onBlur",
        // defaultValues: defaultValue,
    });

    const {
        getValues, reset, handleSubmit, watch, setValue, control, register,
        formState: { isValid: fromIsValid },
    } = formMethods;


    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isRefetching: isFormRefetching,
        refetch: formref,
        isError: isFormError,
    } = useQuery({
        queryKey: ["disease_list"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let formName = "hcs_disease_list";

            const res = await GetUserFormRuleEP(formName);

            if (res.data[0]) {
                return res.data[0]
            }
            return {};
        },

    });
    console.log("formData", formData)
    if (isFormError) {
        throw new CustomPageLoadError("SERVER_ERROR", "E0001", "disease_list", "HCS_disease_list_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    }
    const segmentColValues: IDiseaseListTabs | undefined = React.useMemo(() => {
        const segmentValues: IDiseaseListTabs = {
            tab_disease_list: undefined
        };
        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {


                        segmentValues[f_tabs.tab_internal_control_id as unknown as 'tab_disease_list'] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }

                                segmentValues[f_tabs.tab_internal_control_id as unknown as 'tab_disease_list']!.columns = Object.fromEntries(ccl);
                            }

                        }

                    }
                }

            }

            return {
                ...segmentValues as IDiseaseListTabs,
                ...segmentValues as IDiseaseListTabs, column_form_rule_id: formData?.column_form_rule_id, form_name: formData?.form_name
                , display_name: formData?.display_name
            } as IDiseaseListTabs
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
                '/HCS/hcs_disease_form'
            )
        }

    };
    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }
    return (

        // <Grid container >
        //     <Grid xs={12}>
        //         <CommonSubheaderButton1 P_label='Disease List ' P_ButtonSet={{ isNewVisible: true, isAuditVisible: false, isPrintVisible: false, isSaveandNewVisible: false, isSaveandOPDVisible: false, isSaveandPrintVisible: false, isSaveVisible: false, isSearchIconVisible: false, isWhoVisible: false }}
        //             handleOnSubheaderButtonClick={handleOnclick}
        //         >
        //         </CommonSubheaderButton1>
        //     </Grid>
        //     {segmentColValues?.tab_disease_list?.tab_visibility && (
        //         <Grid>
        //             <Hcs_disease_list_segment tab_disease_list={segmentColValues?.tab_disease_list}></Hcs_disease_list_segment>
        //         </Grid>
        //     )}
        // </Grid>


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
                                {segmentColValues?.tab_disease_list?.tab_visibility && (
                                    <Grid>
                                        <Hcs_disease_list_segment tab_disease_list={segmentColValues?.tab_disease_list}></Hcs_disease_list_segment>
                                    </Grid>
                                )}
                            </Grid>
                        </Stack>
                    </ErrorBoundary>
                </Stack>)}
        </FormProvider >





    )
}

export default React.memo(HCS_disease_list_section);