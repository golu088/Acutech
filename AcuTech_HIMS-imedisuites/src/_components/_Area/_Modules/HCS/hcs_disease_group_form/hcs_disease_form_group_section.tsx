'use client'
import * as React from "react";
import { IGroupDiseaseFormTabs } from './Ihcs_disease_form_group_section';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { useQuery } from '@tanstack/react-query';
import { Grid } from '@mui/joy';
import Hcs_disease_form_group_segment from './hcs_disease_form_group_segment';
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
export default function Hcs_disease_form_group_section() {
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isdetailsFetching,
        isError: isFormError,
        refetch,
    } = useQuery({
        queryKey: ["DiseaseGroupFormKey"],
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

    if (isFormError) {
        throw new CustomPageLoadError("SERVER_ERROR", "E0001", "DiseaseGroupForm", "Hcs_disease_form_group_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    }
    const segmentColValues: IGroupDiseaseFormTabs | undefined = React.useMemo(() => {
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

    return (
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Grid container spacing={1}>
                {segmentColValues?.tab_disease_group?.tab_visibility && (
                    <Grid sm={12} xs={12} md={12}>
                        <Hcs_disease_form_group_segment tab_disease_group={segmentColValues?.tab_disease_group}></Hcs_disease_form_group_segment>
                    </Grid>

                )}
            </Grid>
        </ErrorBoundary>
    )
}
