"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  ICasualtyFormTabDetails,
  IComplainField,
  IDischargeField,
  IDoctorField,
  IDragSeqList,
  IDragSeqProperty,
  IEprescriptionInputData,
  IPatientsField,
  ITreatmentField,
} from "./Iemr_patient_casualty_section";
import dynamic from "next/dynamic";
import {
  isAutoCompleteInputBoxNull,
  Loader,
} from "./emr_patient_casualty_section";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import ReportIcon from "@mui/icons-material/Report";
import { IDiseases } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { GetDiseaseListEP } from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetFacilitiesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_facilityWEB/hcs_facilitiesWEB";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";

const AutoCompleteInputBox = dynamic(
  () => import("@acutech_lib/AutoCompleteInputBox"),
  {
    loading: () => <Loader></Loader>,
    ssr: false,
  },
);
export interface Iid {
  casualty_patient_detail_id: number;
}
export type IComplaint = {
  complaint_details?: IMetaData[] | null | undefined;
} & IComplainField &
  Iid;
export type IDoctor = {
  doctor_notes?: IMetaData[] | null | undefined;
} & IDoctorField &
  Iid;
export type IPatient = {
  patients_details?: IMetaData[] | null | undefined;
} & IPatientsField &
  Iid;
export type ITreatment = {
  treatment_plan?: IMetaData[] | null | undefined;
} & ITreatmentField &
  Iid;
export type IDisease = {
  disease_details?: IDiseases[] | IMetaData[] | null | undefined;
} & IDischargeField &
  Iid;
interface IProps {
  patientCasualtyId: number;
  tab_casualty_complain_detail?: ICasualtyFormTabDetails | undefined;
  dragSeqProperty: IDragSeqProperty;
  DragSeqList: IDragSeqList[];
  handleOnSetDragSeqList: (seqList: IDragSeqList[]) => void;
  moveCard: (
    dragIndex: number,
    hoverIndex: number,
    handlerName: string,
  ) => void;
  metaDataList: [];
  casualData: any;
}

interface IDefaultValue {
  ddl_admission_advice_facilty_id: number | null | undefined;
  ddl_department_id: number | null | undefined;
  ddl_consultant_id: number | null | undefined;
  tgl_btn_type: string;
  tgl_btn_reg: string;
}

const defaultValue: IDefaultValue = {
  ddl_admission_advice_facilty_id: null,
  ddl_department_id: null,
  ddl_consultant_id: null,
  tgl_btn_type: "",
  tgl_btn_reg: "",
};
const Emr_patient_casualty_complain_detail_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [json_chief_complaint, setJson_chief_complaint] =
    React.useState<IComplaint>();
  const [json_doctor_notes, setJson_doctor_notes] = React.useState<IDoctor>();
  const [json_patients_details, setJson_patients_details] =
    React.useState<IPatient>();
  const [json_treatment_plan, setJson_treatment_plan] =
    React.useState<ITreatment>();
  const [json_patient_disease, setJson_patient_disease] =
    React.useState<IDisease>();
  const ITEM_TYPE_COMPLAIN: string = "EDISHCHARGE_SUMMERY_COMPLAIN";
  // const tab_casualty_complain_detail = props?.tab_casualty_complain_detail;
  // const columns = props?.tab_casualty_complain_detail?.columns;
  // const dragSeqProperty=props?.dragSeqProperty;
  console.log(
    "Notes--",
    json_chief_complaint,
    json_doctor_notes,
    json_patients_details,
    json_treatment_plan,
    json_patient_disease,
  );
  const {
    data: facilitiesData,
    refetch: refetchFacilitiesData,
    isFetching: isFacilitiesDataFetching,
    isLoading: isFacilitiesDataLoading,
  } = useQuery({
    queryKey: ["FacilitiesDataKey"],
    queryFn: async () => {
      return await GetFacilitiesEP(true);
    },
  });
  const {
    dragSeqProperty,
    tab_casualty_complain_detail,
    moveCard,
    DragSeqList,
    handleOnSetDragSeqList,
  } = props;
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const PatientArrival = [
    { id: 1, value: "opd", label: "OPD" },
    { id: 2, value: "refer", label: "REFER" },
    { id: 3, value: "self", label: "SELF" },
  ];
  const AddmissionAdvice = [
    { id: 1, value: "patient denied", label: "Patient Denied" },
    { id: 2, value: "ready for addmission", label: "Ready For Addmission" },
  ];
  const { data: diseaseList } = useQuery({
    queryKey: ["EprescDiseaseListKey"],
    queryFn: async () => {
      return await GetDiseaseListEP("", true, 5, 1);
    },
  });

  const { data: departmentList } = useQuery({
    queryKey: ["camplainListKey"],
    queryFn: async () => {
      return await GetDepartmentsEP(0, 1, true, 5, 1, "");
    },
  });

  const GetDiseaseList = React.useMemo(() => {
    const vData = diseaseList?.data;

    if (vData) {
      const vDiseaseList = vData?.map((x: IDiseases) => ({
        ...x,
        patient_disease_id: 0,
      }));

      return vDiseaseList;
    } else {
      return [];
    }
  }, [diseaseList?.data]);
  React.useEffect(() => {
    if (tab_casualty_complain_detail) {
      React.startTransition(() => {
        let vDragListDefaultSeq = [];

        setJson_chief_complaint({
          ...json_chief_complaint,
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          complaint_details: tab_casualty_complain_detail?.columns
            ?.txt_chef_complain?.result ?? [{}],
          tab_name: tab_casualty_complain_detail?.tab_name,
          internal_tab_id: tab_casualty_complain_detail?.internal_tab_id,
          tab_internal_control_id:
            tab_casualty_complain_detail?.tab_internal_control_id,
          tab_column_rule_id: tab_casualty_complain_detail?.tab_column_rule_id,
          column_rule_id:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_rule_id,
          column_internal_label_id:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_internal_control_id,
          column_sequence_no:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_sequence_no,
          mode: tab_casualty_complain_detail?.columns?.txt_chef_complain
            ?.default_mode,
          display_name_1:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_display_name_1,
          display_name_2:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_display_name_2,
          display_name_3:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_visibility,
        });

        const vDiseaseResult = tab_casualty_complain_detail?.columns
          ?.txt_chef_complain?.result as IMetaData[];

        console.log("vDiseaseResult-", vDiseaseResult);

        const diseaseList: IDiseases[] =
          vDiseaseResult &&
          vDiseaseResult[0] &&
          vDiseaseResult[0].metadata &&
          vDiseaseResult[0].metadata !== ""
            ? JSON.parse(vDiseaseResult[0].metadata ?? "")
            : [];

        setJson_doctor_notes({
          ...json_doctor_notes,
          //   doctor_notes: diseaseList,
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          tab_name: tab_casualty_complain_detail?.tab_name,
          internal_tab_id: tab_casualty_complain_detail?.internal_tab_id,
          tab_internal_control_id:
            tab_casualty_complain_detail?.tab_internal_control_id,
          tab_column_rule_id: tab_casualty_complain_detail?.tab_column_rule_id,
          column_rule_id:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_rule_id,
          column_internal_label_id:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_internal_control_id,
          column_sequence_no:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_sequence_no,
          mode: tab_casualty_complain_detail?.columns?.txt_doctor_notes
            ?.default_mode,
          display_name_1:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_display_name_1,
          display_name_2:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_display_name_2,
          display_name_3:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_visibility,
        });
        setJson_patients_details({
          ...json_patients_details,
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          patients_details: tab_casualty_complain_detail?.columns
            ?.txt_patients_condition?.result ?? [{}],
          tab_name: tab_casualty_complain_detail?.tab_name,
          internal_tab_id: tab_casualty_complain_detail?.internal_tab_id,
          tab_internal_control_id:
            tab_casualty_complain_detail?.tab_internal_control_id,
          tab_column_rule_id: tab_casualty_complain_detail?.tab_column_rule_id,
          column_rule_id:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_rule_id,
          column_internal_label_id:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_internal_control_id,
          column_sequence_no:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_sequence_no,
          mode: tab_casualty_complain_detail?.columns?.txt_patients_condition
            ?.default_mode,
          display_name_1:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_display_name_1,
          display_name_2:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_display_name_2,
          display_name_3:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_visibility,
        });

        setJson_treatment_plan({
          ...json_treatment_plan,
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          treatment_plan: tab_casualty_complain_detail?.columns
            ?.txt_treatment_plan?.result ?? [{}],
          tab_name: tab_casualty_complain_detail?.tab_name,
          internal_tab_id: tab_casualty_complain_detail?.internal_tab_id,
          tab_internal_control_id:
            tab_casualty_complain_detail?.tab_internal_control_id,
          tab_column_rule_id: tab_casualty_complain_detail?.tab_column_rule_id,
          column_rule_id:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_rule_id,
          column_internal_label_id:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_internal_control_id,
          column_sequence_no:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_sequence_no,
          mode: tab_casualty_complain_detail?.columns?.txt_treatment_plan
            ?.default_mode,
          display_name_1:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_display_name_1,
          display_name_2:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_display_name_2,
          display_name_3:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_visibility,
        });
        setJson_patient_disease({
          ...json_patient_disease,
          disease_details: diseaseList,
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          tab_name: tab_casualty_complain_detail?.tab_name,
          internal_tab_id: tab_casualty_complain_detail?.internal_tab_id,
          tab_internal_control_id:
            tab_casualty_complain_detail?.tab_internal_control_id,
          tab_column_rule_id: tab_casualty_complain_detail?.tab_column_rule_id,
          column_rule_id:
            tab_casualty_complain_detail?.columns?.txt_disease?.column_rule_id,
          column_internal_label_id:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_internal_label_id,
          column_internal_control_id:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_internal_control_id,
          column_sequence_no:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_sequence_no,
          mode: tab_casualty_complain_detail?.columns?.txt_disease
            ?.default_mode,
          display_name_1:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_display_name_1,
          display_name_2:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_display_name_2,
          display_name_3:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_visibility,
        });

        vDragListDefaultSeq.push({
          key: "json_chief_complaint",
          sequence:
            tab_casualty_complain_detail?.columns?.txt_chef_complain
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_doctor_notes",
          sequence:
            tab_casualty_complain_detail?.columns?.txt_doctor_notes
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_patients_details",
          sequence:
            tab_casualty_complain_detail?.columns?.txt_patients_condition
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_treatment_plan",
          sequence:
            tab_casualty_complain_detail?.columns?.txt_treatment_plan
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_patient_disease",
          sequence:
            tab_casualty_complain_detail?.columns?.txt_disease
              ?.column_sequence_no,
        });
        handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [tab_casualty_complain_detail]);
  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: IEprescriptionInputData) => {
      console.log("data---", data);
      if (data.For === "json_chief_complaint") {
        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details: getBoxData(data),
          ...columnData(data),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
        });
      } else if (data.For === "json_doctor_notes") {
        setJson_doctor_notes({
          ...json_doctor_notes,
          doctor_notes: getBoxData(data),
          ...columnData(data),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
        });
      } else if (data.For === "json_patients_details") {
        setJson_patients_details({
          ...json_patients_details,
          patients_details: getBoxData(data),
          ...columnData(data),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
        });
      } else if (data.For === "json_treatment_plan") {
        setJson_treatment_plan({
          ...json_treatment_plan,
          treatment_plan: getBoxData(data),
          ...columnData(data),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
        });
        ``;
      } else if (data.For === "json_patient_disease") {
        setJson_patient_disease({
          ...json_patient_disease,
          disease_details: getBoxData(data),
          ...columnData(data),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
        });
      }
    },
    [
      json_chief_complaint,
      json_doctor_notes,
      json_patients_details,
      json_treatment_plan,
      json_patient_disease,
    ],
  );
  const deptwatch = watch("ddl_department_id");
  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "emr_patient_casualty", deptwatch],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        Number(deptwatch ?? 0),
        "",
        "",
        true,
        5,
        1,
      );
    },
  });
  React.useEffect(() => {
    if (props?.casualData) {
      reset({
        ddl_department_id: props?.casualData[0].department_id ?? 0,
        ddl_consultant_id: props?.casualData[0].attended_doctor_id ?? 0,
        tgl_btn_reg: "",
        ddl_admission_advice_facilty_id: 0,
        tgl_btn_type: "",
      });
      setJson_patient_disease(props?.casualData?.json_patient_disease);
    }
  }, [props?.casualData]);
  // const getBoxData = (data: IEprescriptionInputData) => {
  //     return data?.value?.length > 0 ? data?.value : [{}];
  // };
  const getBoxData = (data: IEprescriptionInputData) => {
    const value = data?.value ?? [];
    return value.length > 0 ? value : [{}];
  };

  const columnData = (data: IEprescriptionInputData) => {
    return {
      mode: data?.mode,
      display_name_1: data?.labelName,
      display_name_2: "",
      display_name_3: "",
    };
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      debugger;
      let isValidated = true;
      let params: IDefaultValue = defaultValue;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          isValidated = false;
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IDefaultValue>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { isValidated, params };
    },
    getNotes: async () => {
      return {
        json_patient_disease,
        json_treatment_plan,
        json_patients_details,
        json_doctor_notes,
        json_chief_complaint,
      };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  console.log("props==", props?.casualData);
  return (
    // <React.Fragment>
    <FormProvider {...formMethods}>
      <LayoutSet1
        widgetIcon={<ReportIcon sx={{ color: "#007475" }}></ReportIcon>}
        title={tab_casualty_complain_detail?.tab_display_name_1}
      >
        {/* <Grid container spacing={1}> */}
        <Grid container spacing={0.5} xs={12}>
          {tab_casualty_complain_detail?.columns?.txt_chef_complain
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order:
                  dragSeqProperty?.json_chief_complaint ??
                  json_chief_complaint?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                handlerName={"json_chief_complaint"}
                itemType={ITEM_TYPE_COMPLAIN}
                index={Number(
                  dragSeqProperty?.json_chief_complaint ??
                    tab_casualty_complain_detail?.columns?.txt_chef_complain
                      ?.column_sequence_no,
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_chief_complaint"}
                  label={
                    tab_casualty_complain_detail?.columns?.txt_chef_complain
                      ?.column_display_name_1
                  }
                  selectedMode={
                    IUserInputMethod[
                      json_chief_complaint?.mode as "AUTOCOMPLETE"
                    ]
                  }
                  For={"json_chief_complaint"}
                  onBlur={onEPrescriptionInputBoxChange}
                  selectedValue={json_chief_complaint?.complaint_details as []}
                  toggleDisabled={
                    (json_chief_complaint?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_chief_complaint?.complaint_details,
                    )
                  }
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.txt_doctor_notes
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order:
                  dragSeqProperty?.json_doctor_notes ??
                  json_doctor_notes?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                itemType={ITEM_TYPE_COMPLAIN}
                handlerName={"json_doctor_notes"}
                index={Number(
                  dragSeqProperty?.json_doctor_notes ??
                    tab_casualty_complain_detail?.columns?.txt_doctor_notes
                      ?.column_sequence_no,
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_doctor_notes"}
                  label={
                    tab_casualty_complain_detail?.columns?.txt_doctor_notes
                      ?.column_display_name_1
                  }
                  selectedMode={IUserInputMethod.TRIBUTE}
                  toggleHide={true}
                  toggleDisabled={
                    (json_doctor_notes?.hcs_edischarge_summary_detail_id ?? 0) >
                      0 &&
                    !isAutoCompleteInputBoxNull(json_doctor_notes?.doctor_notes)
                  }
                  For={"json_doctor_notes"}
                  onBlur={onEPrescriptionInputBoxChange}
                  selectedValue={json_doctor_notes?.doctor_notes as []}
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.txt_patients_condition
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order:
                  dragSeqProperty?.json_patients_details ??
                  json_patients_details?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                itemType={ITEM_TYPE_COMPLAIN}
                handlerName={"json_patients_details"}
                index={Number(
                  dragSeqProperty?.json_patients_details ??
                    tab_casualty_complain_detail?.columns
                      ?.txt_patients_condition?.column_sequence_no,
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_patients_details"}
                  label={
                    tab_casualty_complain_detail?.columns
                      ?.txt_patients_condition?.column_display_name_1
                  }
                  selectedMode={IUserInputMethod.TRIBUTE}
                  toggleHide={true}
                  toggleDisabled={
                    (json_patients_details?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_patients_details?.patients_details,
                    )
                  }
                  For={"json_patients_details"}
                  selectedValue={json_patients_details?.patients_details as []}
                  onBlur={onEPrescriptionInputBoxChange}
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.txt_treatment_plan
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order:
                  dragSeqProperty?.json_treatment_plan ??
                  json_treatment_plan?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                handlerName={"json_treatment_plan"}
                itemType={ITEM_TYPE_COMPLAIN}
                index={Number(
                  dragSeqProperty?.json_treatment_plan ??
                    tab_casualty_complain_detail?.columns?.txt_chef_complain
                      ?.column_sequence_no,
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_treatment_plan"}
                  label={
                    tab_casualty_complain_detail?.columns?.txt_treatment_plan
                      ?.column_display_name_1
                  }
                  selectedMode={
                    IUserInputMethod[
                      json_treatment_plan?.mode as "AUTOCOMPLETE"
                    ]
                  }
                  For={"json_treatment_plan"}
                  onBlur={onEPrescriptionInputBoxChange}
                  selectedValue={json_treatment_plan?.treatment_plan as []}
                  toggleDisabled={
                    (json_treatment_plan?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_treatment_plan?.treatment_plan,
                    )
                  }
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.txt_disease
            ?.column_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  dragSeqProperty?.json_patient_disease ??
                  json_patient_disease?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                handlerName={"json_patient_disease"}
                itemType={ITEM_TYPE_COMPLAIN}
                index={Number(
                  dragSeqProperty?.json_patient_disease ??
                    tab_casualty_complain_detail?.columns?.txt_disease
                      ?.column_sequence_no,
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_patient_disease"}
                  label={
                    tab_casualty_complain_detail?.columns?.txt_disease
                      ?.column_display_name_1
                  }
                  selectedMode={
                    IUserInputMethod[
                      json_patient_disease?.mode as "AUTOCOMPLETE"
                    ]
                  }
                  For={"json_patient_disease"}
                  onBlur={onEPrescriptionInputBoxChange}
                  selectedValue={json_patient_disease?.disease_details as []}
                  toggleDisabled={
                    (json_patient_disease?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_patient_disease?.disease_details as unknown as IMetaData[],
                    )
                  }
                  keyValue={{
                    key: "disease_id",
                    value: "disease_name",
                  }}
                  list={GetDiseaseList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}
        </Grid>
        <Grid container spacing={0.5}>
          <Grid xs={12} sm={12} md={12}>
            {/* <Stack spacing={1} direction={'column'}> */}
            <Divider sx={{ "--Divider-childPosition": `0%` }}>
              <Chip
                variant="soft"
                sx={{
                  paddingLeft: "12px",
                  paddingRight: "12px",
                  marginTop: "5px",
                }}
                color="primary"
                size="sm"
              >
                Admission Advice
              </Chip>
            </Divider>
            {/* </Stack> */}
          </Grid>
          {tab_casualty_complain_detail?.columns
            ?.ddl_admission_advice_facilty_id?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order:
                  tab_casualty_complain_detail?.columns
                    ?.ddl_admission_advice_facilty_id?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_admission_advice_facilty_id"
                label={
                  tab_casualty_complain_detail?.columns
                    ?.ddl_admission_advice_facilty_id?.column_display_name_1
                }
                title={
                  tab_casualty_complain_detail?.columns
                    ?.ddl_admission_advice_facilty_id?.column_tool_tip ?? ""
                }
              >
                {facilitiesData?.data?.map(
                  (
                    item: { facility_code: string; facility_name: string },
                    index: number,
                  ) => (
                    <Option key={item.facility_code} value={item.facility_code}>
                      {item.facility_name}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.ddl_department_id
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order:
                  tab_casualty_complain_detail?.columns?.ddl_department_id
                    ?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_department_id"
                label={
                  tab_casualty_complain_detail?.columns?.ddl_department_id
                    ?.column_display_name_1
                }
                title={
                  tab_casualty_complain_detail?.columns?.ddl_department_id
                    ?.column_tool_tip ?? ""
                }
              >
                {departmentList?.data?.map((x: IDepartment, index: number) => (
                  <Option key={index} value={x?.department_id}>
                    {x.department_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.ddl_consultant_id
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order:
                  tab_casualty_complain_detail?.columns?.ddl_consultant_id
                    ?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_consultant_id"
                label={
                  tab_casualty_complain_detail?.columns?.ddl_consultant_id
                    ?.column_display_name_1
                }
                title={
                  tab_casualty_complain_detail?.columns?.ddl_consultant_id
                    ?.column_tool_tip ?? ""
                }
              >
                {employeeList?.data &&
                  employeeList?.data?.map((dep: IEmployees1) => (
                    <Option key={dep.employee_id} value={dep.employee_id}>
                      {dep.employee_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.tgl_btn_patient_arrival
            ?.column_visibility && (
            <Grid
              xs={6}
              sm={3}
              md={4}
              sx={{
                order:
                  tab_casualty_complain_detail?.columns?.tgl_btn_patient_arrival
                    ?.column_sequence_no,
              }}
            >
              <ToggleButtonGroupRF
                name="tgl_btn_reg"
                title={
                  tab_casualty_complain_detail?.columns?.tgl_btn_patient_arrival
                    ?.column_tool_tip ?? "Patient Arrival"
                }
                label={
                  tab_casualty_complain_detail?.columns?.tgl_btn_patient_arrival
                    ?.column_display_name_1
                }
                variant={"soft"}
                color="primary"
              >
                {PatientArrival?.map((data, index) => (
                  <Button key={index} value={data?.value}>
                    {data?.label}
                  </Button>
                ))}
              </ToggleButtonGroupRF>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.tgl_btn_type
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={4}
              sx={{
                order:
                  tab_casualty_complain_detail?.columns?.tgl_btn_type
                    ?.column_sequence_no,
              }}
            >
              <ToggleButtonGroupRF
                name={"tgl_btn_type"}
                title={
                  tab_casualty_complain_detail?.columns?.tgl_btn_type
                    ?.column_tool_tip ?? "Addmission Advice"
                }
                label={
                  tab_casualty_complain_detail?.columns?.tgl_btn_type
                    ?.column_display_name_1
                }
                variant={"soft"}
                color="primary"
              >
                {AddmissionAdvice?.map((data, index) => (
                  <Button key={index} value={data?.value}>
                    {data?.label}
                  </Button>
                ))}
              </ToggleButtonGroupRF>
            </Grid>
          )}
          {tab_casualty_complain_detail?.columns?.lbl_status
            ?.column_visibility && (
            // <Grid xs={12} sm={4} md={4}
            //     sx={{
            //         display: 'flex',
            //         justifyContent: 'center',
            //         order: tab_casualty_complain_detail?.columns?.lbl_status?.column_sequence_no
            //     }}>
            //     <Typography sx={{
            //         textAlign: 'center',

            //     }} startDecorator={<FormLabelAT sx={{
            //         fontSize: '12px',
            //         fontWeight: 'bold'
            //     }}>{tab_casualty_complain_detail?.columns?.lbl_status?.column_display_name_1}</FormLabelAT>}
            //         endDecorator={
            //             <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.1 }}>
            //                 <Chip
            //                     variant="soft"
            //                     color="success"
            //                     size="sm"
            //                     sx={{ "--Chip-radius": "6px" }}
            //                 >
            //                     Admitted
            //                 </Chip>
            //                 <Box sx={{ marginLeft: "5px", display: 'flex', alignItems: 'center' }}>
            //                     <FormLabelAT>Admission No.:-</FormLabelAT>
            //                     <FormLabelAT>123</FormLabelAT>
            //                 </Box>
            //                 <Box sx={{ marginLeft: "5px", display: 'flex', alignItems: 'center' }}>
            //                     <FormLabelAT>Add.Date:-</FormLabelAT>
            //                     <FormLabelAT>24-Aug-24</FormLabelAT>
            //                 </Box>
            //             </Box>
            //         }
            //     ></Typography>
            // </Grid>
            <Grid
              xs={12}
              sm={4}
              md={4}
              sx={{
                display: "flex",
                justifyContent: "center",
                order:
                  tab_casualty_complain_detail?.columns?.lbl_status
                    ?.column_sequence_no,
              }}
            >
              {props?.casualData && (
                <Stack
                  sx={{ textAlign: "center" }}
                  direction={"row"}
                  alignItems="center"
                >
                  <Box
                    sx={{
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    {
                      tab_casualty_complain_detail?.columns?.lbl_status
                        ?.column_display_name_1
                    }
                  </Box>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 0.1 }}
                  >
                    <Chip
                      variant="soft"
                      color="success"
                      size="sm"
                      sx={{ "--Chip-radius": "6px" }}
                    >
                      {props?.casualData?.[0]?.ref_status}
                    </Chip>
                    <Box
                      sx={{
                        marginLeft: "5px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <FormLabelAT>Admission No.:-</FormLabelAT>
                      <FormLabelAT>
                        {props?.casualData?.[0]?.ref_admission_number}
                      </FormLabelAT>
                    </Box>
                    <Box
                      sx={{
                        marginLeft: "5px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <FormLabelAT>Add.Date:-</FormLabelAT>
                      <FormLabelAT>
                        {isParseDateFormatter(
                          new Date(props?.casualData?.[0]?.ref_admission_date),
                          GlobalDateTimeFormat(),
                        )}
                      </FormLabelAT>
                    </Box>
                  </Box>
                </Stack>
              )}
            </Grid>
          )}
        </Grid>
        {/* </Grid> */}
      </LayoutSet1>
    </FormProvider>
    // </React.Fragment >
  );
};
export default React.memo(Emr_patient_casualty_complain_detail_segment);
Emr_patient_casualty_complain_detail_segment.displayName =
  "Emr_patient_casualty_complain_detail_segment";
