'use client'
import * as React from "react";
import { Grid, Stack } from '@mui/joy';
import { useRouter } from 'next/navigation';
import { buttonCodes } from '../../../../_Layouts/CommonSubheaderButton1';
import { FormProvider, useForm } from "react-hook-form";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { containerSpacing1CSS, headerStackFluid1CSS } from "@acutech_appearance/customStyle";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { v4 as uuidv4 } from "uuid";
import { ErrorBoundary } from "react-error-boundary";
import Sym_uom_conversion_list_segment from "./sym_uom_conversion_list_segment";
import { useQuery } from "@tanstack/react-query";
import { IUOMConversionListTabs } from "./Isym_uom_conversion_list_sec";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Loader1 from "../../../../_Layouts/Loader1";
const SYM_uom_conversion_list_section = () => {
    const router = useRouter()
    const formMethods = useForm({
        // mode: "onBlur",
        // defaultValues: defaultValue,
    });

    const {
        getValues, reset, handleSubmit, watch, setValue, control, register,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4()
    });
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "NEW") {
            router.push(
                '/SYM/sym_uom_conversion_master'
            )
        }

    };
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["uomConversionListKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_uom_conversion_list");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });
    const segmentColValues: IUOMConversionListTabs | undefined = React.useMemo(() => {
        const segmentValues: IUOMConversionListTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_uom_conversion_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_uom_conversion_list"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IUOMConversionListTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IUOMConversionListTabs;
        }

    }, [formData]);
    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }
    return (

        <FormProvider {...formMethods}>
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
                            {segmentColValues?.tab_uom_conversion_list?.tab_visibility && (
                                <Grid>
                                    <Sym_uom_conversion_list_segment
                                        tab_uom_conversion_list={segmentColValues?.tab_uom_conversion_list}></Sym_uom_conversion_list_segment>
                                </Grid>
                            )}

                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack>
        </FormProvider >





    )
}

export default React.memo(SYM_uom_conversion_list_section);