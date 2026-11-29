/*
 * @Author: Pradum Kumar
 * @Date: 2024-01-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-08-29 00:00:00
 */
import * as React from "react";
import { IEDishchargeTabDetails } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB";
import { Box, Button, Divider, Grid } from "@mui/joy";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import {
  IAddState,
  IAllergy,
  IComplaint,
  IDefaultValue,
  IDisease,
  IDiseases,
  IDragSeqList,
  IDragSeqProperty,
  IPastIssue,
  IPatientDiagnosis,
  IPatientMedicalHistory,
  IPreviousInvestigation,
  IPreviousSurgicalHistory,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import {
  Loader,
  isAutoCompleteInputBoxNull,
  lengthCheck,
} from "./hcs_patient_edischarge_summary_section";
import { IEDishchargeAdditionalField } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { FieldArrayWithId } from "react-hook-form";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetDiseaseListEP } from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import Emr_familyHistoryBoxNew, { IFamHisDefaultValue } from "@acutech_modules/EMR/emr_patient_medical_history/Emr_familyHistoryBoxNew";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import AddIcon from "@mui/icons-material/Add";
import { iconSize_13px } from "@acutech_appearance/iconSize";


const AutoCompleteInputBox = dynamic(
  () => import("@acutech_lib/AutoCompleteInputBox"),
  {
    loading: () => <Loader></Loader>,
    ssr: false,
  }
);

interface IProps {
  tba_complain: IEDishchargeTabDetails | undefined;
  metaDataList: [];
  additionalFieldList: FieldArrayWithId<IDefaultValue,
    "additionalFieldList",
    "id"
  >[];
  onEPrescriptionInputBoxChange: (arg0: JSON) => void;
  addState: IAddState;
  moveCard: (
    dragIndex: number,
    hoverIndex: number,
    handlerName: string
  ) => void;
  dragSeqProperty: IDragSeqProperty;
  DragSeqList: IDragSeqList[];
  handleOnSetDragSeqList: (seqList: IDragSeqList[]) => void;
  handleOnUpdateAdditionalList: (
    column_visibility: boolean,
    tab_name: string
  ) => void;
  isDisabled: boolean;
  refreshKey: string | undefined
}
interface IHistoryDetails {
  is_validated: boolean;
  data?: any[];
}

interface IHistoryRef {
  getData(): Promise<IHistoryDetails>;
  reset: () => void;
}

const Hcs_patient_edischarge_complaint_segment = (
  {
    ref,
    isDisabled,
    refreshKey,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const ITEM_TYPE_COMPLAIN: string = "EDISHCHARGE_SUMMERY_COMPLAIN";

  const {
    json_additional_1,
    json_additional_2,
    json_additional_3,
    json_additional_4,
    json_additional_5,
    json_additional_6,
    json_additional_7,
    json_additional_8,
    json_additional_9,
    json_additional_10,
  } = props?.addState;

  const {
    dragSeqProperty,
    DragSeqList,
    moveCard,
    handleOnSetDragSeqList,
    tba_complain,
    handleOnUpdateAdditionalList,
  } = props;

  const [json_chief_complaint, setJson_chief_complaint] = React.useState<IComplaint>();

  const [
    json_previous_surgical_history,
    setJson_previous_surgical_history,
  ] = React.useState<IPreviousSurgicalHistory>();

  const [
    json_previous_investigation,
    setJson_previous_investigation,
  ] = React.useState<IPreviousInvestigation>();
  const [json_past_issues, setJson_past_issues] = React.useState<IPastIssue>();
  const [
    json_patient_medical_history,
    setJson_patient_medical_history,
  ] = React.useState<IPatientMedicalHistory>();
  const [json_allergy, setjson_allergy] = React.useState<IAllergy>();

  const [json_family_history, setjson_family_history] = React.useState<any>();
  const [json_patient_diagnosis, setJson_patient_diagnosis] = React.useState<IPatientDiagnosis>();

  const historyRef = React.useRef<IHistoryRef>(null);
  const [json_patient_disease, setJson_patient_disease] = React.useState<IDisease>();


  console.log('tba_complain-lib_hospital_course', tba_complain?.columns?.lib_hospital_course?.column_rule_code);

  const {
    data: conditionAllergyList,
  } = useQuery({
    queryKey: ["vMetaDataList", "CONDITION,ALLERGY", "EDISC"],
    queryFn: async () => {
      let res = await GetMetaDataEP("CONDITION,ALLERGY", 5, 1);
      return res?.data as [];
    },
  });

  const getConditionList = React.useMemo(() => {
    return conditionAllergyList?.filter((x: IMetaData) => x?.metadata_group_code === "CONDITION")
  }, [conditionAllergyList])

  const getAllergyList = React.useMemo(() => {
    return conditionAllergyList?.filter((x: IMetaData) => x?.metadata_group_code === "ALLERGY")
  }, [conditionAllergyList])


  React.useEffect(() => {
    if (tba_complain) {
      React.startTransition(() => {
        let vDragListDefaultSeq = [];
        console.log('json_chief_complaint-', tba_complain);

        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details: tba_complain?.columns?.lib_complain?.result ?? [
            {},
          ],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_complain?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_complain?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_complain?.column_sequence_no,
          mode: tba_complain?.columns?.lib_complain?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_complain?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_complain?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_complain?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_complain
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_complain?.column_visibility,
          rule_code: tba_complain?.columns?.lib_complain?.column_rule_code,
        });

        const vDiseaseResult = tba_complain?.columns?.lib_disease?.result as IMetaData[];
        const diseaseList: IDiseases[] = vDiseaseResult && vDiseaseResult[0] && vDiseaseResult[0].metadata && vDiseaseResult[0].metadata !== '' ? JSON.parse(vDiseaseResult[0].metadata ?? "") : [];


        setJson_patient_disease({
          ...json_patient_disease,
          disease_details: diseaseList && diseaseList?.length > 0 ? diseaseList : [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_disease?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_disease?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_disease?.column_sequence_no,
          mode: tba_complain?.columns?.lib_disease?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_disease?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_disease?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_disease?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_disease
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_disease?.column_visibility,
          rule_code: tba_complain?.columns?.lib_disease?.column_rule_code,
        });


        setJson_previous_surgical_history({
          ...json_previous_surgical_history,
          previous_surgical_history: tba_complain?.columns
            ?.lib_previous_surgical_history?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_sequence_no,
          mode:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_visibility,
          rule_code: tba_complain?.columns?.lib_previous_surgical_history?.column_rule_code,
        });

        setJson_previous_investigation({
          ...json_previous_investigation,
          previous_investigation: tba_complain?.columns
            ?.lib_previous_investigation?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_sequence_no,
          mode:
            tba_complain?.columns?.lib_previous_investigation?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_previous_investigation
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_visibility,
          rule_code: tba_complain?.columns?.lib_previous_investigation?.column_rule_code,
        });

        setJson_past_issues({
          ...json_past_issues,
          past_issues: tba_complain?.columns?.lib_past_issues?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_past_issues?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_past_issues
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_past_issues?.column_sequence_no,
          mode: tba_complain?.columns?.lib_past_issues?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_past_issues?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_past_issues?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_past_issues?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_past_issues
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_past_issues?.column_visibility,
          rule_code: tba_complain?.columns?.lib_past_issues?.column_rule_code,
        });


        setjson_allergy({
          ...json_allergy,
          allergy: tba_complain?.columns?.lib_allergy?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_allergy?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_allergy
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_allergy?.column_sequence_no,
          mode: tba_complain?.columns?.lib_allergy?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_allergy?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_allergy?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_allergy?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_allergy
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_allergy?.column_visibility,
          rule_code: tba_complain?.columns?.lib_allergy?.column_rule_code,
        });

        setJson_patient_medical_history({
          ...json_patient_medical_history,
          Past_medical_history: tba_complain?.columns?.lib_past_medical_history?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_past_medical_history?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_past_medical_history
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_past_medical_history?.column_sequence_no,
          mode: tba_complain?.columns?.lib_past_medical_history?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_past_medical_history?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_past_medical_history?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_past_medical_history?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_past_medical_history
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_past_medical_history?.column_visibility,
          rule_code: tba_complain?.columns?.lib_past_medical_history?.column_rule_code,
        });

        setjson_family_history({
          ...json_family_history,
          family_history: tba_complain?.columns?.lib_family_history?.result ?? [],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_family_history?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_family_history
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_family_history?.column_sequence_no,
          mode: tba_complain?.columns?.lib_family_history?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_family_history?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_family_history?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_family_history?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_family_history
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_family_history?.column_visibility,
          rule_code: tba_complain?.columns?.lib_family_history?.column_rule_code,
        });

        setJson_patient_diagnosis({
          ...json_patient_diagnosis,
          patient_diagnosis: tba_complain?.columns?.lib_diagnosis
            ?.result ?? [{}],
          tab_name: tba_complain?.tab_name,
          internal_tab_id: tba_complain?.internal_tab_id,
          tab_internal_control_id: tba_complain?.tab_internal_control_id,
          tab_column_rule_id: tba_complain?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_complain?.columns?.lib_diagnosis
              ?.column_internal_label_id,
          column_internal_control_id:
            tba_complain?.columns?.lib_diagnosis
              ?.column_internal_control_id,
          column_sequence_no:
            tba_complain?.columns?.lib_diagnosis?.column_sequence_no,
          mode: tba_complain?.columns?.lib_diagnosis?.default_mode,
          display_name_1:
            tba_complain?.columns?.lib_diagnosis
              ?.column_display_name_1,
          display_name_2:
            tba_complain?.columns?.lib_diagnosis
              ?.column_display_name_2,
          display_name_3:
            tba_complain?.columns?.lib_diagnosis
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_complain?.columns?.lib_diagnosis
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_complain?.columns?.lib_diagnosis?.column_visibility,
          rule_code: tba_complain?.columns?.lib_diagnosis?.column_rule_code,
        });

        vDragListDefaultSeq.push({
          key: "json_chief_complaint",
          sequence: tba_complain?.columns?.lib_complain?.column_sequence_no,
        });

        vDragListDefaultSeq.push({
          key: "json_patient_disease",
          sequence:
            tba_complain?.columns?.lib_disease?.column_sequence_no,
        });

        vDragListDefaultSeq.push({
          key: "json_previous_surgical_history",
          sequence:
            tba_complain?.columns?.lib_previous_surgical_history
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_previous_investigation",
          sequence:
            tba_complain?.columns?.lib_previous_investigation
              ?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_past_issues",
          sequence:
            tba_complain?.columns?.lib_past_issues?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_allergy",
          sequence:
            tba_complain?.columns?.lib_allergy?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_patient_medical_history",
          sequence:
            tba_complain?.columns?.lib_past_medical_history?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_family_history",
          sequence:
            tba_complain?.columns?.lib_family_history?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_patient_diagnosis",
          sequence:
            tba_complain?.columns?.lib_diagnosis?.column_sequence_no,
        });

        handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [tba_complain, refreshKey]);

  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: any) => {

      console.log("json_family_history", data)
      if (data.For === "json_chief_complaint") {
        setJson_chief_complaint({
          ...json_chief_complaint,
          complaint_details: getBoxData(data),
          ...columnData(data),
        });
      } else if (data.For === "json_patient_disease") {

        setJson_patient_disease({
          ...json_patient_disease,
          disease_details: getBoxData(data),
          ...columnData(data),
        });
      }
      else if (data.For === "json_previous_surgical_history") {
        setJson_previous_surgical_history({
          ...json_previous_surgical_history,
          previous_surgical_history: getBoxData(data),
          ...columnData(data),
        });
      } else if (data.For === "json_previous_investigation") {
        setJson_previous_investigation({
          ...json_previous_investigation,
          previous_investigation: getBoxData(data),
          ...columnData(data),
        });
      } else if (data.For === "json_past_issues") {
        setJson_past_issues({
          ...json_past_issues,
          past_issues: getBoxData(data),
          ...columnData(data),
        });

      }
      else if (data.For === "json_allergy") {
        const vdata = getBoxData(data)
        console.log("vdata", vdata)
        setjson_allergy({
          ...json_allergy,

          allergy: getBoxData(data),
          ...columnData(data),
        });

      }
      else if (data.For === "json_patient_medical_history") {
        const vdata = getBoxData(data)
        console.log("vdata", vdata)
        setJson_patient_medical_history({
          ...json_patient_medical_history,

          Past_medical_history: getBoxData(data),
          ...columnData(data),
        });

      }


      else if (data.For === "json_patient_diagnosis") {
        setJson_patient_diagnosis({
          ...json_patient_diagnosis,
          patient_diagnosis: getBoxData(data),
          ...columnData(data),
        });
      }
    },
    [
      json_chief_complaint,
      json_previous_surgical_history,
      json_previous_investigation,
      json_past_issues,
      json_patient_diagnosis,
      json_patient_disease,
      json_allergy,
      json_patient_medical_history
    ]
  );

  console.log("json_patient_medical_history1213", tba_complain?.columns?.lib_family_history?.result?.[0]?.metadata)


  React.useImperativeHandle(
    ref,
    () => ({

      getComplaintData: async () => {

        const hisData = await historyRef.current?.getData();
        const data = (hisData?.is_validated ? hisData?.data : []) as IHistoryDetails[];

        setjson_family_history((prev: any) => ({
          ...prev,
          family_history: Array.isArray(data) ? data : [],
        }));

        const isValid = validateInputBox();

        console.log('validateInputBox-', isValid, '--', json_additional_2?.additional_2);


        if (!isValid) return undefined;

        const finalData = await getData(data);

        console.log('finalData--', finalData);

        return finalData;
      },

      clearAll: () => {
        clearAll();
      },
    }),
    [
      json_chief_complaint,
      json_previous_surgical_history,
      json_previous_investigation,
      json_past_issues,
      json_patient_diagnosis,
      tba_complain,
      json_additional_1,
      json_additional_2,
      json_additional_3,
      json_additional_4,
      json_additional_5,
      json_additional_6,
      json_additional_7,
      json_additional_8,
      json_additional_9,
      json_additional_10,
      DragSeqList,
      json_patient_disease,
      json_allergy,
      json_patient_medical_history,
      json_family_history,
    ]
  );


  const getData = async (famHisData: IHistoryDetails[]) => {


    return {
      json_chief_complaint: JSON.stringify([
        {
          ...json_chief_complaint,
          column_sequence_no:
            dragSeqProperty?.json_chief_complaint ??
            json_chief_complaint?.column_sequence_no,
        },
      ]),
      //added by vishal 
      json_patient_disease: JSON.stringify([
        {
          ...json_patient_disease,
          column_sequence_no: dragSeqProperty?.json_patient_disease ?? json_patient_disease?.column_sequence_no,
        },
      ]),
      json_previous_surgical_history: JSON.stringify([
        {
          ...json_previous_surgical_history,
          column_sequence_no:
            dragSeqProperty?.json_previous_surgical_history ??
            json_previous_surgical_history?.column_sequence_no,
        },
      ]),
      json_previous_investigation: JSON.stringify([
        {
          ...json_previous_investigation,
          column_sequence_no:
            dragSeqProperty?.json_previous_investigation ??
            tba_complain?.columns?.lib_previous_investigation
              ?.column_sequence_no,
        },
      ]),
      json_past_issues: JSON.stringify([
        {
          ...json_past_issues,
          column_sequence_no:
            dragSeqProperty?.json_past_issues ??
            tba_complain?.columns?.lib_past_issues?.column_sequence_no,
        },
      ]),

      json_allergy: JSON.stringify([
        {
          ...json_allergy,
          column_sequence_no:
            dragSeqProperty?.json_allergy ??
            tba_complain?.columns?.lib_allergy?.column_sequence_no,
        },
      ]),
      json_patient_medical_history: JSON.stringify([
        {
          ...json_patient_medical_history,
          column_sequence_no:
            dragSeqProperty?.json_patient_medical_history ??
            tba_complain?.columns?.lib_past_medical_history?.column_sequence_no,
        },
      ]),
      json_family_history: JSON.stringify([
        {
          ...json_family_history,
          column_sequence_no:
            dragSeqProperty?.json_family_history ??
            tba_complain?.columns?.lib_past_medical_history?.column_sequence_no,
          family_history: famHisData
        },
      ]),
      json_patient_diagnosis: JSON.stringify([
        {
          ...json_patient_diagnosis,
          column_sequence_no:
            dragSeqProperty?.json_patient_diagnosis ??
            tba_complain?.columns?.lib_diagnosis?.column_sequence_no,
        },
      ]),

    };

  };

  const validateInputBox = () => {
    let isValid: boolean = true;

    if (
      tba_complain?.columns?.lib_complain?.column_visibility &&
      tba_complain?.columns?.lib_complain?.column_not_null &&
      isAutoCompleteInputBoxNull(json_chief_complaint?.complaint_details)
    ) {
      showInfoToast(
        tba_complain?.columns?.lib_complain?.column_display_name_1
      );
      isValid = false;
      return isValid;
    }



    if (
      !lengthCheck(
        json_chief_complaint?.display_name_1 ?? "",
        json_chief_complaint?.complaint_details,
        tba_complain?.columns?.lib_complain?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      tba_complain?.columns?.lib_previous_surgical_history
        ?.column_visibility &&
      tba_complain?.columns?.lib_previous_surgical_history?.column_not_null &&
      isAutoCompleteInputBoxNull(
        json_previous_surgical_history?.previous_surgical_history
      )
    ) {
      showInfoToast(
        tba_complain?.columns?.lib_previous_surgical_history
          ?.column_display_name_1
      );
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_previous_surgical_history?.display_name_1 ?? "",
        json_previous_surgical_history?.previous_surgical_history,
        tba_complain?.columns?.lib_previous_surgical_history
          ?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      tba_complain?.columns?.lib_previous_investigation?.column_visibility &&
      tba_complain?.columns?.lib_previous_investigation?.column_not_null &&
      isAutoCompleteInputBoxNull(
        json_previous_investigation?.previous_investigation
      )
    ) {
      showInfoToast(
        tba_complain?.columns?.lib_previous_investigation
          ?.column_display_name_1
      );
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_previous_investigation?.display_name_1 ?? "",
        json_previous_investigation?.previous_investigation,
        tba_complain?.columns?.lib_previous_investigation
          ?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      tba_complain?.columns?.lib_past_issues?.column_visibility &&
      tba_complain?.columns?.lib_past_issues?.column_not_null &&
      isAutoCompleteInputBoxNull(json_past_issues?.past_issues)
    ) {
      showInfoToast(
        tba_complain?.columns?.lib_past_issues?.column_display_name_1
      );
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_past_issues?.display_name_1 ?? "",
        json_past_issues?.past_issues,
        tba_complain?.columns?.lib_past_issues?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_allergy?.display_name_1 ?? "",
        json_allergy?.allergy,
        tba_complain?.columns?.lib_allergy?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_patient_medical_history?.display_name_1 ?? "",
        json_patient_medical_history?.Past_medical_history,
        tba_complain?.columns?.lib_past_medical_history?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_family_history?.display_name_1 ?? "",
        json_family_history?.family_history,
        tba_complain?.columns?.lib_family_history?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }


    if (
      tba_complain?.columns?.lib_diagnosis?.column_visibility &&
      tba_complain?.columns?.lib_diagnosis?.column_not_null &&
      isAutoCompleteInputBoxNull(json_patient_diagnosis?.patient_diagnosis)
    ) {
      showInfoToast(
        tba_complain?.columns?.lib_diagnosis?.column_display_name_1
      );
      isValid = false;
      return isValid;
    }

    if (
      !lengthCheck(
        json_patient_diagnosis?.display_name_1 ?? "",
        json_patient_diagnosis?.patient_diagnosis,
        tba_complain?.columns?.lib_diagnosis?.column_length_max_size
      )
    ) {
      isValid = false;
      return isValid;
    }

    const additional2 = props?.additionalFieldList?.find((x: any) => x.add_internal_control_id === "lib_additional_2");


    if (
      additional2?.add_column_visibility &&
      additional2?.add_column_not_null &&
      isAutoCompleteInputBoxNull(json_additional_2?.additional_2)
    ) {
      showInfoToast(additional2?.add_display_name_1);
      isValid = false;
    }

    return isValid;
  };

  const showInfoToast = (label: string | null | undefined) => {
    toast.warning(`Please fill ${label ?? ""} Box.`);
  };

  const clearAll = () => {
    setJson_chief_complaint({
      ...json_chief_complaint,
      complaint_details: [{}],
    });

    setJson_previous_surgical_history({
      ...json_previous_surgical_history,
      previous_surgical_history: [{}],
    });

    setJson_previous_investigation({
      ...json_previous_investigation,
      previous_investigation: [{}],
    });

    setJson_past_issues({
      ...json_past_issues,
      past_issues: [{}],
    });
    setjson_allergy({
      ...json_allergy,
      allergy: [{}],
    });
    setJson_patient_medical_history({
      ...json_patient_medical_history,
      Past_medical_history: [{}],
    });
    setjson_family_history({
      ...json_family_history,
      family_history: [],
    });

    setJson_patient_diagnosis({
      ...json_patient_diagnosis,
      patient_diagnosis: [{}],
    });

    setJson_patient_disease({
      ...json_patient_disease,
      disease_details: [{}],
    });
  };

  const getBoxData = (data: any) => {
    return data?.value?.length > 0 ? data?.value : [{}];
  };

  const columnData = (data: any) => {
    return {
      mode: data?.mode,
      display_name_1: data?.labelName,
      display_name_2: "",
      display_name_3: "",
    };
  };

  //added by vishal on 01 aug 24
  const { data: diseaseList } = useQuery({
    queryKey: ["EprescDiseaseListKey"],
    queryFn: async () => {
      return await GetDiseaseListEP("", true, 5, 1);
    },
  });
  console.log("json_family_history225", json_family_history)
  console.log("json_allergy", json_past_issues, json_allergy, tba_complain)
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

  const getDefaultFamHis = React.useMemo(() => {



    const first_family = json_family_history?.family_history && json_family_history?.family_history[0] ? json_family_history?.family_history?.[0]?.metadata : [];
    const data = ((first_family && typeof first_family === 'string' && first_family !== "") ? JSON.parse(first_family) : []) as IFamHisDefaultValue[];

    const finalData = data.map((item) => {
      const relation =
        item.atc_relation && typeof item.atc_relation === "string"
          ? JSON.parse(item.atc_relation)
          : item.atc_relation;

      const familyHistory =
        item.atc_family_history && typeof item.atc_family_history === "string"
          ? JSON.parse(item.atc_family_history)
          : item.atc_family_history;

      return {
        ...item,
        atc_relation: relation,
        atc_family_history: familyHistory,
      };
    })
    return finalData;
  }, [json_family_history?.family_history])


  return (
    <LayoutSet2
      title={tba_complain?.tab_display_name_1}
      expanded={true}
      unmountOnExit={false}
    >
      <Grid container sx={containerSpacing1CSS}>

        {tba_complain?.columns?.lib_diagnosis?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_patient_diagnosis ??
                tba_complain?.columns?.lib_diagnosis
                  ?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={ITEM_TYPE_COMPLAIN}
              handlerName={"json_patient_diagnosis"}
              index={Number(
                dragSeqProperty?.json_patient_diagnosis ??
                tba_complain?.columns?.lib_diagnosis
                  ?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_patient_diagnosis"}
                toolbarHide={isDisabled}
                label={
                  tba_complain?.columns?.lib_diagnosis
                    ?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_diagnosis
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[
                  tba_complain?.columns?.lib_diagnosis
                    ?.default_mode as "AUTOCOMPLETE"
                  ]
                }
                toggleDisabled={
                  (json_patient_diagnosis?.hcs_edischarge_summary_detail_id ??
                    0) > 0 &&
                  !isAutoCompleteInputBoxNull(
                    json_patient_diagnosis?.patient_diagnosis
                  )
                }
                For={"json_patient_diagnosis"}
                selectedValue={json_patient_diagnosis?.patient_diagnosis as []}
                onBlur={onEPrescriptionInputBoxChange}
                list={props?.metaDataList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_complain?.columns?.lib_complain?.column_visibility && (
          <Grid
            xs={12}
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
                tba_complain?.columns?.lib_complain?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_chief_complaint"}
                label={
                  tba_complain?.columns?.lib_complain?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_complain
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[json_chief_complaint?.mode as "AUTOCOMPLETE"]
                }
                For={"json_chief_complaint"}
                onBlur={onEPrescriptionInputBoxChange}
                selectedValue={json_chief_complaint?.complaint_details as []}
                toggleDisabled={
                  (json_chief_complaint?.hcs_edischarge_summary_detail_id ??
                    0) > 0 &&
                  !isAutoCompleteInputBoxNull(
                    json_chief_complaint?.complaint_details
                  )
                }
                list={getConditionList as []}
                toolbarHide={isDisabled}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}
        {/* todo */}
        {tba_complain?.columns?.lib_disease?.column_visibility && (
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
                tba_complain?.columns?.lib_disease?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_patient_disease"}
                toolbarHide={isDisabled}
                label={
                  tba_complain?.columns?.lib_disease?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_disease
                    ?.column_default_value
                }
                For={"json_patient_disease"}
                onBlur={onEPrescriptionInputBoxChange}
                selectedValue={json_patient_disease?.disease_details as []}
                toggleDisabled={
                  (json_patient_disease?.hcs_edischarge_summary_detail_id ??
                    0) > 0 &&
                  !isAutoCompleteInputBoxNull(
                    (json_patient_disease?.disease_details as unknown) as IMetaData[]
                  )
                }
                keyValue={{
                  key: "disease_id",
                  value: "disease_name",
                }}
                list={GetDiseaseList as []}
                toggleHide={true}
                selectedMode={IUserInputMethod.AUTOCOMPLETE}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}
        {tba_complain?.columns?.lib_previous_surgical_history
          ?.column_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  dragSeqProperty?.json_previous_surgical_history ??
                  json_previous_surgical_history?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                itemType={ITEM_TYPE_COMPLAIN}
                handlerName={"json_previous_surgical_history"}
                index={Number(
                  dragSeqProperty?.json_previous_surgical_history ??
                  tba_complain?.columns?.lib_previous_surgical_history
                    ?.column_sequence_no
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_previous_surgical_history"}
                  toolbarHide={isDisabled}
                  label={
                    tba_complain?.columns?.lib_previous_surgical_history
                      ?.column_display_name_1
                  }
                  defaultSpokenLanguage={
                    tba_complain?.columns?.lib_previous_surgical_history
                      ?.column_default_value
                  }
                  selectedMode={
                    IUserInputMethod[
                    json_previous_surgical_history?.mode as "AUTOCOMPLETE"
                    ]
                  }
                  selectedValue={
                    json_previous_surgical_history?.previous_surgical_history as [

                    ]
                  }
                  For={"json_previous_surgical_history"}
                  onBlur={onEPrescriptionInputBoxChange}
                  toggleDisabled={
                    (json_previous_surgical_history?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_previous_surgical_history?.previous_surgical_history
                    )
                  }
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}

        {tba_complain?.columns?.lib_previous_investigation
          ?.column_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  dragSeqProperty?.json_previous_investigation ??
                  tba_complain?.columns?.lib_previous_investigation
                    ?.column_sequence_no,
              }}
            >
              <DraggableWrapper
                itemType={ITEM_TYPE_COMPLAIN}
                handlerName={"json_previous_investigation"}
                index={Number(
                  dragSeqProperty?.json_previous_investigation ??
                  tba_complain?.columns?.lib_previous_investigation
                    ?.column_sequence_no
                )}
                moveCard={moveCard}
              >
                <AutoCompleteInputBox
                  key={"json_previous_investigation"}
                  toolbarHide={isDisabled}
                  label={
                    tba_complain?.columns?.lib_previous_investigation
                      ?.column_display_name_1
                  }
                  defaultSpokenLanguage={
                    tba_complain?.columns?.lib_previous_investigation
                      ?.column_default_value
                  }
                  selectedMode={
                    IUserInputMethod[
                    tba_complain?.columns?.lib_previous_investigation
                      ?.default_mode as "AUTOCOMPLETE"
                    ]
                  }
                  toggleDisabled={
                    (json_previous_investigation?.hcs_edischarge_summary_detail_id ??
                      0) > 0 &&
                    !isAutoCompleteInputBoxNull(
                      json_previous_investigation?.previous_investigation
                    )
                  }
                  For={"json_previous_investigation"}
                  onBlur={onEPrescriptionInputBoxChange}
                  selectedValue={
                    json_previous_investigation?.previous_investigation as []
                  }
                  list={props?.metaDataList as []}
                ></AutoCompleteInputBox>
              </DraggableWrapper>
            </Grid>
          )}

        {tba_complain?.columns?.lib_past_issues?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_past_issues ??
                tba_complain?.columns?.lib_past_issues?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={ITEM_TYPE_COMPLAIN}
              handlerName={"json_past_issues"}
              index={Number(
                dragSeqProperty?.json_past_issues ??
                tba_complain?.columns?.lib_past_issues?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_past_issues"}
                toolbarHide={isDisabled}
                label={
                  tba_complain?.columns?.lib_past_issues?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_past_issues
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[
                  tba_complain?.columns?.lib_past_issues
                    ?.default_mode as "AUTOCOMPLETE"
                  ]
                }
                For={"json_past_issues"}
                selectedValue={json_past_issues?.past_issues as []}
                onBlur={onEPrescriptionInputBoxChange}
                toggleDisabled={
                  (json_past_issues?.hcs_edischarge_summary_detail_id ?? 0) >
                  0 &&
                  !isAutoCompleteInputBoxNull(json_past_issues?.past_issues)
                }
                list={props?.metaDataList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_complain?.columns?.lib_allergy?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_allergy ??
                tba_complain?.columns?.lib_allergy?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={ITEM_TYPE_COMPLAIN}
              handlerName={"json_allergy"}
              index={Number(
                dragSeqProperty?.json_allergy ??
                tba_complain?.columns?.lib_allergy?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_allergy"}
                toolbarHide={isDisabled}
                label={
                  tba_complain?.columns?.lib_allergy?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_allergy
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod.AUTOCOMPLETE
                }
                For={"json_allergy"}
                selectedValue={json_allergy?.allergy as []}
                onBlur={onEPrescriptionInputBoxChange}
                toggleHide={true}
                toggleDisabled={
                  (json_allergy?.hcs_edischarge_summary_detail_id ?? 0) >
                  0 &&
                  !isAutoCompleteInputBoxNull(json_allergy?.allergy)
                }
                list={getAllergyList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}


        {tba_complain?.columns?.lib_past_medical_history?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_patient_medical_history ??
                tba_complain?.columns?.lib_past_medical_history?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={ITEM_TYPE_COMPLAIN}
              handlerName={"json_patient_medical_history"}
              index={Number(
                dragSeqProperty?.json_patient_medical_history ??
                tba_complain?.columns?.lib_past_medical_history?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_patient_medical_history"}
                toolbarHide={isDisabled}
                label={
                  tba_complain?.columns?.lib_past_medical_history?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_complain?.columns?.lib_past_medical_history
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[
                  tba_complain?.columns?.lib_past_medical_history
                    ?.default_mode as "AUTOCOMPLETE"
                  ]
                }
                For={"json_patient_medical_history"}
                selectedValue={json_patient_medical_history?.Past_medical_history as []}
                onBlur={onEPrescriptionInputBoxChange}

                toggleDisabled={
                  (json_patient_medical_history?.hcs_edischarge_summary_detail_id ?? 0) >
                  0 &&
                  !isAutoCompleteInputBoxNull(json_patient_medical_history?.Past_medical_history)
                }
                list={getConditionList as []}


              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_complain?.columns?.lib_family_history?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_family_history ??
                tba_complain?.columns?.lib_family_history?.column_sequence_no,
            }}

          >
            <DraggableWrapper
              itemType={ITEM_TYPE_COMPLAIN}
              handlerName={"json_family_history"}
              index={Number(
                dragSeqProperty?.json_family_history ??
                tba_complain?.columns?.lib_family_history?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <Emr_familyHistoryBoxNew ref={historyRef} json_family_history={getDefaultFamHis} disabled={isDisabled}
              ></Emr_familyHistoryBoxNew>
            </DraggableWrapper>
          </Grid>
        )}


        {props?.additionalFieldList
          ?.filter(
            (x: any) =>
              x.add_column_visibility &&
              x.add_tab_name === tba_complain?.tab_name
          )
          .map(function (
            item: IEDishchargeAdditionalField | any,
            index: number
          ) {
            const vFor = item.add_internal_control_id?.replace("lib", "json");

            const vForDetails = item.add_internal_control_id?.replace(
              "lib_",
              ""
            );
            const selectedValue = eval(vFor)?.[vForDetails];

            return (
              <Grid
                key={item.id}
                xs={12}
                sx={{
                  order:
                    dragSeqProperty[(vFor as unknown) as "json_additional_1"] ??
                    item.add_sequence_no,
                }}
              >
                <DraggableWrapper
                  itemType={ITEM_TYPE_COMPLAIN}
                  handlerName={vFor}
                  index={Number(
                    dragSeqProperty[(vFor as unknown) as "json_additional_1"] ??
                    item.add_sequence_no
                  )}
                  moveCard={moveCard}
                >
                  <AutoCompleteInputBox
                    key={item.add_column_rule_id}
                    toolbarHide={isDisabled}
                    label={item.add_display_name_1}
                    selectedMode={
                      IUserInputMethod[item.add_default_mode as "AUTOCOMPLETE"]
                    }
                    defaultSpokenLanguage={
                      item?.add_column_default_value
                    }
                    selectedValue={selectedValue}
                    isEditableLabel={true}
                    For={vFor}
                    toggleDisabled={
                      (item?.add_hcs_edischarge_summary_detail_id ?? 0) > 0 &&
                      !isAutoCompleteInputBoxNull(selectedValue)
                    }
                    onBlur={props?.onEPrescriptionInputBoxChange}
                    fieldItem={item}
                    list={getConditionList as []}
                  ></AutoCompleteInputBox>
                </DraggableWrapper>
              </Grid>
            );
          })}

        {!isDisabled && (
          <Grid
            xs={12}
            sm={12}
            sx={{
              order: "998",
              display: "flex",
              flexDirection: "row",
              justifyContent: "right",
            }}
          >
            <Box
              sx={{
                width: "100%",
                alignSelf: "center",
              }}
            >
              <Divider
                sx={{
                  width: "100%",
                  marginLeft: "2px",
                }}
              ></Divider>
            </Box>

            <Button
              variant="plain"
              sx={{
                backgroundColor: "inherit",
                color: "#008080",
                minWidth: "110px",
                padding: "0px",
              }}
              startDecorator={<AddIcon sx={{ ...iconSize_13px }} />}
              onClick={() => {
                handleOnUpdateAdditionalList(
                  true,
                  tba_complain?.tab_name as string
                );
              }}
            >
              Add Field
            </Button>
          </Grid>
        )}
      </Grid>
    </LayoutSet2>
  );
};

export default React.memo(Hcs_patient_edischarge_complaint_segment);
Hcs_patient_edischarge_complaint_segment.displayName =
  "hcs_patient_edischarge_complain_segmant";