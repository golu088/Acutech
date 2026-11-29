"use client";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { Grid } from "@mui/joy";
import React from "react";
import Ems_emp_prov_mont_atten_filter_sgm, {
  IProvAttDefaultValue,
} from "./ems_emp_prov_mont_atten_filter_sgm";
import { v4 as uuidv4 } from "uuid";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Ems_emp_prov_mont_atten_sgm from "./ems_emp_prov_mont_atten_sgm";
import {
  IEmpAttendanceRecord,
  IMonthAtteFormTab,
} from "./Iems_emp_prov_mont_attendance_section";
import { GetEmployeeBiometricDataEP } from "@acutech_WEP_FORMS/EMS/ems_employee_provisional_monthly_attendanceWEB/ems_employee_provisional_monthly_attendanceWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import Loader1 from "../../../../_Layouts/Loader1";
ModuleRegistry.registerModules([AllCommunityModule]);

export const collumnNameToDate = (dateString: string) => {
  console.log("checkIsInSameDay-", dateString);

  const date = new Date(dateString?.replaceAll("_", " "));
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const parseAttendanceData = (
  data: IEmpAttendanceRecord[]
): IEmpAttendanceRecord[] =>
  data.map((row) => {
    
    const newRow: IEmpAttendanceRecord = { ...row };

    Object.entries(row).forEach(([key, val]) => {
      if (/^\d{2} \w+ \d{4}$/.test(key) && typeof val === "string") {
        try {
          const { response_value = null, duty_list = null } = JSON.parse(val);
          newRow[key] = { response_value, duty_list };
        } catch (err) {
          console.warn(`Failed to parse JSON for key: ${key}`, err);
          newRow[key] = { response_value: null, duty_list: null };
        }
      }
    });
    return newRow;
  });

const Ems_emp_prov_mont_attendance_section = () => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const [selectedFilter, setSelectedFilter] = React.useState<
    IProvAttDefaultValue
  >();

  const { data: attendanceList, isLoading: biometicIsLoading ,refetch:refetchBiometricData} = useQuery({
    queryKey: ["biometicDataList", "provisional_attendance", selectedFilter],
    refetchOnWindowFocus: false,
    enabled:  selectedFilter?.ddl_month !== undefined && selectedFilter?.ddl_year !== undefined &&
    selectedFilter?.ddl_month !== 0 && selectedFilter?.ddl_year !== 0,
    queryFn: async () => {
      const attendanceDate = `${selectedFilter?.ddl_year}-${selectedFilter?.ddl_month}-01`;
      const res = await GetEmployeeBiometricDataEP(
        attendanceDate,
        selectedFilter?.atc_employee?.employee_id ?? 0,
        selectedFilter?.ddl_status_codes?.toString(),
        true,
        1,
        5
      );
      const data = res?.data ?? [];
      const parsedData = parseAttendanceData(data);
      return parsedData;
    },
  });
  

  const onHandleFilterBnClick = React.useCallback(
    (data: IProvAttDefaultValue) => {
      setSelectedFilter(data);
    },
    []
  );

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["ems_employee_provisional_monthly_attendance"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP(
        "ems_employee_provisional_monthly_attendance"
      );

      if (res && res.data[0]) {
        let data = res?.data[0];
        return data;
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IMonthAtteFormTab | undefined = React.useMemo(() => {
    const segmentValues: IMonthAtteFormTab = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_monthly_attendance"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_monthly_attendance"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IMonthAtteFormTab),
      } as IMonthAtteFormTab;
    }
  }, [formData]);


const refreshData = React.useCallback(() => {
  setSelectedFilter((prev) => {
    if (!prev) return prev;

    return {
      ...prev,
      uuid: uuidv4(),
    };
  });
}, []);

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
    <Grid container sx={containerSpacing1CSS}>
      <Grid xs={12}>
        <Ems_emp_prov_mont_atten_filter_sgm
          isLoading={biometicIsLoading}
          onHandleFilterClick={onHandleFilterBnClick}
        ></Ems_emp_prov_mont_atten_filter_sgm>
      </Grid>

      <Grid xs={12}>
        <Ems_emp_prov_mont_atten_sgm
          segmentColValues={segmentColValues as IMonthAtteFormTab}
          attendanceList={attendanceList as IEmpAttendanceRecord[]}
          refreshData={refreshData}
          selectedFilter={selectedFilter}
          isLoading={biometicIsLoading}
        ></Ems_emp_prov_mont_atten_sgm>
      </Grid>
    </Grid>
  );
};

export default React.memo(Ems_emp_prov_mont_attendance_section);
