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
import Sym_unit_of_measurement_list_segment from "./sym_unit_of_measurement_list_segment";
import { IUOMListTabs } from "./Isym_unit_of_measurement_list_section";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
const SYM_unit_of_measurement_list_section = () => {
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
                '/SYM/sym_unit_of_measurement_master'
            )
        }

    };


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
                            <Grid>
                                <Sym_unit_of_measurement_list_segment
                                    tab_uom_list={segmentColValuesUOMList?.tab_uom_list}></Sym_unit_of_measurement_list_segment>
                            </Grid>
                        </Grid>
                    </Stack>
                </ErrorBoundary>
            </Stack>
        </FormProvider >





    )
}

export default React.memo(SYM_unit_of_measurement_list_section);