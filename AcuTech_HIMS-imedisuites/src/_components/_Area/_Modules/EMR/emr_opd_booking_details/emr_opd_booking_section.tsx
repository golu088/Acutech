"use client";
import * as React from "react";
import Emr_opd_booking_details_sgm from "./emr_opd_booking_details_sgm";
import { IEmrOpdBookFormTab } from "./iemr_opd_booking_details";
import Loader1 from "../../../../_Layouts/Loader1";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { GetUserPermissionEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  userPermission: IPermissionData | undefined;
}
const Emr_opd_booking_section = (props: IProps) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["emr_opd_booking_section"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_opd_booking_details");

      if (res && res.data[0]) {
        let data = res?.data[0];
        return data;
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IEmrOpdBookFormTab | undefined = React.useMemo(() => {
    const segmentValues: IEmrOpdBookFormTab = {};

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
        ...(segmentValues as IEmrOpdBookFormTab),
      } as IEmrOpdBookFormTab;
    }
  }, [formData]);


  const {
    data: userPermissionAdmBill,
    isLoading: isPermissionLoading,
    isError,
  } = useQuery<IPermissionData[] | undefined>({
    queryKey: ["HELPDESK_ADM_BILL_REDIRECT"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUserPermissionEP(
        "BMS/bms_billing;EMR/emr_opd_advance_booking",
        true,
        5,
        1,
        ""
      );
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


  const advBookingPermission = React.useMemo(
    () =>
      userPermissionAdmBill?.find(
        (x) => x.web_page_url === "EMR/emr_opd_advance_booking"
      ),
    [userPermissionAdmBill]
  );

  if (
    isAuthLoading === true ||
    (isFormLoading === true && isFormError === false)
  ) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}
      ></Loader1>
    );
  }

  return (
    <Emr_opd_booking_details_sgm
      segmentColValues={segmentColValues}
      billingPermission={billingPermission}
      advBookingPermission={advBookingPermission}
    ></Emr_opd_booking_details_sgm>
  );
};

export default React.memo(Emr_opd_booking_section);
Emr_opd_booking_section.displayName = "Emr_opd_booking_section";
