"use client";
import * as React from "react";
import Tabs from "@mui/joy/Tabs";
import TabList from "@mui/joy/TabList";
import Tab, { tabClasses } from "@mui/joy/Tab";
import TabPanel from "@mui/joy/TabPanel";
import Hcs_user_help_desk_ipd_sgm from "./hcs_user_help_desk_ipd_sgm";
import Hcs_user_help_desk_opd_sgm from "./hcs_user_help_desk_opd_sgm";
import { IHcsUserHelpDeskFormTab } from "./Ihcs_user_help_desk";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Loader1 from "../../../../_Layouts/Loader1";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
import { Box } from "@mui/joy";
ModuleRegistry.registerModules([AllCommunityModule]);



const Hcs_user_help_desk_tabs_sgm = () => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const [tabValue, setTabValue] = React.useState<string>("OPD");
  const hasSetDefaultTabRef = React.useRef(false);

  const {
    data: userPermissionAdmBill,
    isLoading: isPermissionLoading,
    isError,
  } = useQuery<IPermissionData[] | undefined>({
    queryKey: ["HELPDESK_ADM_BILL_REDIRECT"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUserPermissionEP(
        "BMS/bms_billing;HCS/hcs_patient_admission;EMR/emr_opd_advance_booking",
        true,
        5,
        1,
        ""
      );
      if (res?.data) {
        if (!Array.isArray(res?.data)) {
          return [res?.data]
        }
      }

      return res?.data;
    },
  });

  const billingPermission = React.useMemo(
    () =>
      userPermissionAdmBill?.find(
        (x) => x.web_page_url === "BMS/bms_billing"
      ),
    [userPermissionAdmBill]
  );

  console.log('userPermissionAdmBill--', billingPermission, 'ppp', userPermissionAdmBill);


  const admissionPermission = React.useMemo(
    () =>
      userPermissionAdmBill?.find(
        (x) => x.web_page_url === "HCS/hcs_patient_admission"
      ),
    [userPermissionAdmBill]
  );

  const advBookingPermission = React.useMemo(
    () =>
      userPermissionAdmBill?.find(
        (x) => x.web_page_url === "EMR/emr_opd_advance_booking"
      ),
    [userPermissionAdmBill]
  );

  console.log('userPermissionAdmBill-', userPermissionAdmBill);


  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["hcs_user_help_desk_section"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_user_help_desk");

      if (res && res.data[0]) {
        let data = res?.data[0];
        return data;
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IHcsUserHelpDeskFormTab
    | undefined = React.useMemo(() => {
      const segmentValues: IHcsUserHelpDeskFormTab = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_filter"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_filter"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IHcsUserHelpDeskFormTab),
        } as IHcsUserHelpDeskFormTab;
      }
    }, [formData]);

  const columns = segmentColValues?.tab_bill_type_tabs?.columns;

  React.useEffect(() => {
    const defaultVal = segmentColValues?.tab_bill_type_tabs
      ?.tab_column_default_value as string | undefined;

    if (defaultVal && hasSetDefaultTabRef.current === false) {
      setTabValue(defaultVal);
      hasSetDefaultTabRef.current = true;
    }
  }, [segmentColValues?.tab_bill_type_tabs?.tab_column_default_value]);

  if (isAuthLoading === true || (isFormLoading === true && isFormError === false)) {
    return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}></Loader1>
  }

  return (
    <Tabs
      variant="outlined"
      aria-label="Pricing plan"
      value={tabValue}
      onChange={(event, newValue) => {
        if (newValue) {
          setTabValue(newValue as string);
        }
      }}
      sx={{ borderRadius: "lg", boxShadow: "sm", overflow: "auto", height: "calc(100vh - 52px)", padding: '4px' }}
    >
      <TabList
        disableUnderline
        tabFlex={1}
        sx={{
          [`& .${tabClasses.root}`]: {
            fontSize: "sm",
            fontWeight: "lg",
            [`&[aria-selected="true"]`]: {
              color: "white",
              bgcolor: 'var(--Main-Header-Background)',
              borderRadius: "7px"
            },
            [`&.${tabClasses.focusVisible}`]: {
              outlineOffset: "-4px",
            },
          },
        }}
      >
        {columns?.tab_ipd?.column_visibility && (
          <Tab
            disableIndicator
            variant="soft"
            sx={{ flexGrow: 1, order: columns?.tab_ipd?.column_sequence_no, }}
            value={"IPD"}
          >
            IPD
          </Tab>
        )}

        {columns?.tab_opd?.column_visibility && (
          <Tab
            disableIndicator
            variant="soft"
            sx={{ flexGrow: 1, order: columns?.tab_opd?.column_sequence_no }}
            value={"OPD"}
          >
            OPD Consulations
          </Tab>
        )}
      </TabList>

      {columns?.tab_ipd?.column_visibility && (
        <Box
          sx={{
            display: tabValue === "IPD" ? "block" : "none",
          }}
        >
          <Hcs_user_help_desk_ipd_sgm
            tab_details={segmentColValues}
            billingPermission={billingPermission}
            admissionPermission={admissionPermission}
          />
        </Box>
      )}

      {columns?.tab_opd?.column_visibility && (
        <Box
          sx={{
            display: tabValue === "OPD" ? "block" : "none",
          }}
        >
          <Hcs_user_help_desk_opd_sgm
            tab_details={segmentColValues}
            billingPermission={billingPermission}
            admissionPermission={admissionPermission}
            advBookingPermission={advBookingPermission}
          />
        </Box>
      )}
    </Tabs >
  );
};

export default React.memo(Hcs_user_help_desk_tabs_sgm);
Hcs_user_help_desk_tabs_sgm.displayName = "Hcs_user_help_desk_tabs_sgm";
