"use client";
import { Grid } from "@mui/joy";
import * as React from "react";
import Emr_patient_research_entry_filter from "./emr_patient_research_entry_filter";
import { v4 as uuidv4 } from "uuid";
import {
  AllCommunityModule,
  ClientSideRowModelModule,
  ModuleRegistry,
} from "ag-grid-community";
import {
  IGetPatientSearchForResearchEP,
  IInsertUpdateResearchEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_researchWEB/Iemr_patient_researchWEB";
import { useQuery } from "@tanstack/react-query";
import {
  IGetPatientCountForResearchEP,
  IReFormTab,
  IReSearchFilterDefaultValue,
} from "./Iemr_patient_research_entry";
import {
  GetPatientCountForResearchEP,
  GetPatientSearchForResearchEP,
  InsertUpdateResearchEP,
} from "@acutech_WEP_FORMS/EMR/emr_patient_researchWEB/emr_patient_researchWEB";
import Emr_patient_research_entry_ag_grid from "./emr_patient_research_entry_ag_grid";
import { toast } from "react-toastify";
import { format } from "date-fns";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Loader1 from "../../../../_Layouts/Loader1";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

ModuleRegistry.registerModules([AllCommunityModule, ClientSideRowModelModule]);

interface IRRref {
  getData: () => Promise<IGetPatientSearchForResearchEP[]>;
  getEntryDate: () => Promise<Date>;
}
interface IProps {
  userPermission: IPermissionData | undefined;
}

const Emr_patient_research_entry_section = (props: IProps) => {
  const dataRef = React.useRef<IRRref>(null);
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const [filterData, setFilterData] = React.useState<
    IReSearchFilterDefaultValue | undefined
  >();

  const [segmentProps, setSegmentProps] = React.useState({
    isSaving: false,
    seelctedCount: 0,
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isdetailsFetching,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["emr_patient_research_entry"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("emr_patient_research_entry");

      if (res && res.data[0]) {
        let data = res?.data[0];
        return data;
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IReFormTab | undefined = React.useMemo(() => {
    const segmentValues: IReFormTab = {};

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
        ...(segmentValues as IReFormTab),
      } as IReFormTab;
    }
  }, [formData]);

  const onHandleFilterBn = (filterData: IReSearchFilterDefaultValue) => {
    setFilterData(filterData);
  };
  const userPermission = props?.userPermission;
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.add_allowed ?? false,
      update_allowed: userPermission?.update_allowed ?? false,
      delete_allowed: userPermission?.delete_allowed ?? false,
      print_allowed_allowed: userPermission?.print_allowed ?? false,
    };
  }, [userPermission]);

  const {
    isLoading: isResearchListLoading,
    data: researchList,
    refetch: reasearchListRefresh,
  } = useQuery<IGetPatientSearchForResearchEP[]>({
    queryKey: ["GetPatientSearchForResearchEP", "REASEARCH", filterData],
    enabled:
      filterData?.tbl_btn_date_range !== undefined &&
      filterData?.tbl_btn_date_range !== null &&
      filterData?.tbl_btn_date_range !== "",
    queryFn: async () => {
      const dtFormat = "yyyy-MM-dd";
      const jsonFilter = JSON.stringify({
        from_date: format(filterData?.dt_from_date as Date, dtFormat),
        to_date: format(filterData?.dt_to_date as Date, dtFormat),
        entry_date: format(filterData?.dt_entry_date as Date, dtFormat),
      });

      const res = await GetPatientSearchForResearchEP(
        filterData?.tbl_btn_date_range ?? "",
        filterData?.txt_search_key ?? "",
        filterData?.tbl_btn_date_range ?? "",
        jsonFilter,
        true,
        5,
        1,
      );
      return res?.data ?? [];
    },
  });

  const { data: countDetails, refetch: countListRefresh } = useQuery<
    IGetPatientCountForResearchEP
  >({
    queryKey: ["GetPatientCountForResearchEP", "REASEARCH", filterData],
    enabled:
      filterData?.tbl_btn_date_range !== undefined &&
      filterData?.tbl_btn_date_range !== null &&
      filterData?.tbl_btn_date_range !== "",
    queryFn: async () => {
      const dtFormat = "yyyy-MM-dd";
      const jsonFilter = JSON.stringify({
        from_date: format(filterData?.dt_entry_date as Date, dtFormat),
        to_date: format(filterData?.dt_entry_date as Date, dtFormat),
      });

      const res = await GetPatientCountForResearchEP(
        filterData?.tbl_btn_date_range ?? "",
        filterData?.txt_search_key ?? "",
        "CUSTOM",
        jsonFilter,
        true,
        5,
        1,
      );
      return res?.data ?? null;
    },
  });

  const onHandleSubmit = React.useCallback(async () => {
    try {
      const selectedRows:
        | IGetPatientSearchForResearchEP[]
        | undefined = await dataRef.current?.getData();

      if (!selectedRows || selectedRows?.length < 1) {
        toast.warn("Nothing to save. Please select at-least 1 row");
        return;
      }
      const errors = validatePatients(selectedRows);

      if (errors[0] && errors.length > 0) {
        toast.error(errors[0]);
        return;
      }

      setSegmentProps((prev) => ({ ...prev, isSaving: true }));

      const data = selectedRows?.map((row: IGetPatientSearchForResearchEP) => ({
        ref_billing_header_id: row.ref_billing_header_id,
        patient_id: row.patient_id,
        doctor_id: row?.doctor_id,
        department_id: row?.last_department_id,
        entry_date: format(filterData?.dt_entry_date as Date, "yyyy-MM-dd"),
      }));

      console.log('getSelectedRow:', selectedRows);

      const req: IInsertUpdateResearchEP = {
        research_json: JSON.stringify(data),
        status: false,
        user_id: 0,
        session_id: "",
        language_id: 0,
        location_id: 0,
        installation_id: 1,
        org_id: 5,
        json_filter: "",
      };
      const res = await InsertUpdateResearchEP(req);
      const action = res?.action;

      if (action === "success") {
        onHandleRefresh();
      }
      toast[action as "success"](res?.title);
      console.log("InsertUpdateResearchEP-", res);
    } catch (e) {
      toast.error("Something went wrong.");
    } finally {
      setSegmentProps((prev) => ({ ...prev, isSaving: false }));
    }
  }, [filterData]);

  console.log("filterData--", filterData);

  const validatePatients = (
    patients: IGetPatientSearchForResearchEP[],
  ): string[] => {
    const errors: string[] = [];

    patients.forEach((patient, index) => {
      if (patient.last_department_id == null) {
        const msg = `Please select department for "${patient?.patient_name}( ${patient?.ssn} )"`;
        errors.push(msg);
      }
    });

    return errors;
  };

  const onHandleRefresh = () => {
    const data = {
      ...filterData,
      uid: uuidv4(),
    } as IReSearchFilterDefaultValue;
    setFilterData(data);
  };

  const onHandleSelectedCount = React.useCallback((selectedCount: number) => {
    setSegmentProps((prev) => ({ ...prev, seelctedCount: selectedCount }));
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
    <Grid container spacing={1}>
      {segmentColValues?.tab_filter?.tab_visibility && (
        <Grid xs={12}>
          <Emr_patient_research_entry_filter
            onHandleFilterBn={onHandleFilterBn}
            isLoading={isResearchListLoading ?? false}
            isSaving={segmentProps?.isSaving}
            onHandleSubmit={onHandleSubmit}
            countDetails={countDetails as IGetPatientCountForResearchEP}
            columns={segmentColValues?.tab_filter?.columns}
            selectedCount={segmentProps?.seelctedCount}
            totalRows={(researchList ?? []).length ?? 0}
          />
        </Grid>
      )}

      {segmentColValues?.tab_table?.tab_visibility && (
        <Grid xs={12}>
          <Emr_patient_research_entry_ag_grid
            researchList={researchList}
            isLoading={isResearchListLoading ?? false}
            ref={dataRef}
            columns={segmentColValues?.tab_table?.columns}
            onHandleSelectedCount={onHandleSelectedCount}
            pEntryDate={filterData?.dt_entry_date}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default React.memo(Emr_patient_research_entry_section);
Emr_patient_research_entry_section.displayName =
  "Emr_patient_research_entry_section";