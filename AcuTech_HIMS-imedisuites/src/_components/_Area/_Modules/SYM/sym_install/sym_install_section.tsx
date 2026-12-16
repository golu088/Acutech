"use client";
import * as React from "react";
import { Stack } from "@mui/joy";
import Sym_setupsteppar_segment from "@acutech_modules/SYM/sym_install/sym_setupsteppar_segment";
import Sym_install_company_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_company_setup_segment";
import Sym_install_org_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_org_setup_segment";
import Sym_install_location_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_location_setup_segment";
import Sym_install_navigators from "@acutech_modules/SYM/sym_install/sym_install_navigators";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import Sym_install_navigators_org from "./sym_install_navigators_org";
import { Box } from "@mui/joy";
import FirstNavigator from "./sym_install_navigators";
import SecondNavigator from "./sym_install_navigators_org";
import Sym_install_header_customization_toolbar_segment from "./sym_install_header_customization_toolbar_segment";
import type {
    ISegmentColumnValue,
    ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import type {
    ISymInstallationFormTabs,
    ISymInstallationTabDetails,
} from "./Isym_install_form";




const Sym_install_section = () => {



    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["SymInstallFormRulesKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_install_master");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });

    type FormRuleTab = ISegmentTabs & Record<string, unknown>;
    const segmentColValues: ISymInstallationFormTabs | undefined =
        React.useMemo(() => {
            if (!formData || isFormError) return undefined;

            const segmentValues: ISymInstallationFormTabs = {};
            for (const value of Object.values(formData)) {
                if (!Array.isArray(value)) continue;
                for (const rawTab of value) {
                    const tab = rawTab as FormRuleTab;
                    const tabId = tab.tab_internal_control_id;
                    if (!tabId) continue;
                    const tabKey = tabId as keyof ISymInstallationFormTabs;
                    const columns = new Map<string, ISegmentColumnValue>();
                    for (const tabValue of Object.values(tab)) {
                        if (!Array.isArray(tabValue)) continue;
                        for (const rawColumn of tabValue) {
                            const column = rawColumn as ISegmentColumnValue;
                            if (column.column_internal_control_id) {
                                columns.set(column.column_internal_control_id, column);
                            }
                        }
                    }
                    segmentValues[tabKey] = {
                        ...tab,
                        columns: Object.fromEntries(columns),
                    } as ISymInstallationTabDetails;
                }
            }
            return segmentValues;
        }, [formData, isFormError]);

    return (
        <React.Fragment>
            <Stack sx={{ flexDirection: "row", gap: "12px" }}>
                <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1, minWidth: 0 }}>
                    <Sym_install_header_customization_toolbar_segment />
                    <Sym_setupsteppar_segment />
                    <Sym_install_company_setup_segment />
                    <Sym_install_org_setup_segment />
                    <Sym_install_location_setup_segment />
                </Stack>
                <NavigatorContainer>

                    <Box
                        sx={{
                            height: "calc(100vh - var(--Header-height) - 12px)",
                            minHeight: 0,
                            display: "grid",
                            gridTemplateRows: "repeat(2, minmax(0, 1fr))",
                            gap: 1,
                        }}
                    >
                        <NavigatorContainer
                            height="100%"
                            formControlSx={{ width: "100%", maxWidth: "none" }}
                        >
                            <FirstNavigator />
                        </NavigatorContainer>

                        <NavigatorContainer
                            height="100%"
                            formControlSx={{ width: "100%", maxWidth: "none" }}
                        >
                            <SecondNavigator />
                        </NavigatorContainer>
                    </Box>
                </NavigatorContainer>

            </Stack>
        </React.Fragment>
    );
};
export default Sym_install_section;
