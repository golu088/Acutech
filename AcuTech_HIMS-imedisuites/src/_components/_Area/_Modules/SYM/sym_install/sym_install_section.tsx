"use client";
import * as React from "react";
import { Stack } from "@mui/joy";
import Sym_setupsteppar_segment from "@acutech_modules/SYM/sym_install/sym_setupsteppar_segment";
import Sym_install_company_setup_segment, { ISymInstallationRef } from "@acutech_modules/SYM/sym_install/sym_install_company_setup_segment";
import Sym_install_org_setup_segment, { ISymorgRef } from "@acutech_modules/SYM/sym_install/sym_install_org_setup_segment";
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
    ISymInstallationColumns,
    ISymInstallationDetails,
    ISymInstallationFormTabs,
    ISymInstallationTabDetails,
} from "./Isym_install_form";


const Sym_install_section = () => {
    const [activeStep, setActiveStep] = React.useState(0);
    const [installationData, setInstallationData] = React.useState<ISymInstallationDetails>();
    const [orgData, setOrgData] = React.useState<any>();
    const installationRef = React.useRef<ISymInstallationRef>(null);
    const orgRef = React.useRef<ISymorgRef>(null);

    const handleNextStep = () => {
        setActiveStep((step) => Math.min(step + 1, 2));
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
        queryKey: ["sym_install"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_install");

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
            if (isFormError || !formData || Object.keys(formData).length === 0) {
                return undefined;
            }

            const segmentValues: ISymInstallationFormTabs = {};

            for (const value of Object.values(formData)) {
                if (!Array.isArray(value)) continue;

                for (const rawTab of value) {
                    const tab = rawTab as FormRuleTab;
                    const tabId = tab.tab_internal_control_id;

                    if (!tabId) continue;

                    const tabKey =
                        tabId.toLowerCase() as keyof ISymInstallationFormTabs;

                    const columnMap = new Map<string, ISegmentColumnValue>();

                    for (const tabValue of Object.values(tab)) {
                        if (!Array.isArray(tabValue)) continue;

                        for (const rawColumn of tabValue) {
                            const column = rawColumn as ISegmentColumnValue;
                            const columnId = column.column_internal_control_id;

                            if (columnId) {
                                columnMap.set(columnId, column);
                            }
                        }
                    }

                    segmentValues[tabKey] = {
                        ...tab,
                        columns: Object.fromEntries(columnMap) as ISymInstallationColumns,
                    } as ISymInstallationTabDetails;
                }
            }

            return segmentValues;
        }, [formData, isFormError]);

    const handleInstallationSave = async () => {
        const result = await installationRef.current?.getData();
        if (!result?.isValidated) return;

        setInstallationData(result.params);
        console.log("Installation Data:", result.params);
        setActiveStep(1);
    };

    const handleorgSave = async () => {
        const result = await orgRef.current?.getData();
        if (!result?.isValidated) return;

        setInstallationData(result.params);
        console.log("Organization Data:", result.params);
        setActiveStep(2);
    };

    return (
        <React.Fragment>
            <Stack sx={{ flexDirection: "row", gap: "12px" }}>
                <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1, minWidth: 0 }}>
                    <Sym_install_header_customization_toolbar_segment />
                    <Sym_setupsteppar_segment
                        activeStep={activeStep} />

                    {activeStep === 0 && (
                        <Sym_install_company_setup_segment
                            tab_installation={segmentColValues?.tab_installation}
                            onNext={handleInstallationSave}
                            segmentRef={installationRef}
                        />
                    )}
                    {activeStep === 1 && (
                        <Sym_install_org_setup_segment
                            tab_organization={segmentColValues?.tab_organization}
                            segmentRef={orgRef}
                            onNext={handleorgSave}

                        />
                    )}
                    {activeStep === 2 && (
                        <Sym_install_location_setup_segment
                            tab_location={segmentColValues?.tab_location}
                            onNext={handleNextStep}
                        />
                    )}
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