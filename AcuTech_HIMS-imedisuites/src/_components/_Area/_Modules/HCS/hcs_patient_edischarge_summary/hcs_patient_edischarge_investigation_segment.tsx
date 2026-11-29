/*
 * @Author: Pradum Kumar
 * @Date: 2024-01-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-08-29 00:00:00
 */
import { IEDishchargeTabDetails } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB";
import {
  IAddState,
  IDefaultValue,
  IDoctorNotes,
  IDragSeqList,
  IDragSeqProperty,
  IMedicineRef,
  IMedicineRow,
  IPathologyDetails,
  IPatientCondition,
  IRadiologyDetails,
  IHospitalCourse,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  Stack,
  Tooltip,
} from "@mui/joy";
import * as React from "react";
import { FieldArrayWithId } from "react-hook-form";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { isEmpty } from "lodash";
import { v4 as uuidv4 } from "uuid";
import { IMedication } from "@acutech_WEP/IGlobal/IMedication";
import { GetRadiologyNumericResultsEP } from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { format, parseISO } from "date-fns";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import {
  IPathologyNumericResults,
  TestResultDetail,
} from "@acutech_WEP_FORMS/DMS/dms_pathology_resultsWEB/Idms_pathology_resultsWEB";
import {
  Loader,
  getBoxData,
  isAutoCompleteInputBoxNull,
  lengthCheck,
} from "./hcs_patient_edischarge_summary_section";
import { toast } from "react-toastify";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import EPrescriptionMedicineBox from "./EPrescriptionMedicineBox";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import { IEDishchargeAdditionalField } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import dynamic from "next/dynamic";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { GetPathologyNumericResultsEP } from "@acutech_WEP_FORMS/DMS/dms_pathology_resultsWEB/dms_pathology_resultsWEB";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { IRadiologyResult } from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/Idms_radiology_resultsWEB";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { ClassicEditor } from "ckeditor5";


const AutoCompleteInputBox = dynamic(
  () => import("@acutech_lib/AutoCompleteInputBox"),
  {
    loading: () => <Loader></Loader>,
    ssr: false,
  }
);

interface IProps {
  tba_investigation: IEDishchargeTabDetails | undefined;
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
  patientEncounterId: number;
  handleOnUpdateAdditionalList: (
    column_visibility: boolean,
    tab_name: string
  ) => void;
  isDisabled: boolean;
  refreshKey: string | undefined
}

function createData<IMedicineRow>(
  medicine:
    | {
      medicine_id: number;
      item_id: number;
      medicine_type_id: number;
      medicine_name: string;
      medicine_types: null;
      primary_uom_id: number;
      secondary_uom_id: number;
    }
    | {},

  drug_route_id: number | string | null,
  drugRouteLabel: number | string | null,
  dose_qty: number | null | undefined,
  dose_qty_unit: number | null | undefined,
  doseUnitLabel: string | null | undefined,
  doseFrequencyLabel: number | string | null,
  dose_frequency_code: string | number | undefined | null,
  dose_duration: number | null,
  dose_duration_unit: number | null,
  doseDurationUnitLabel: string | null,
  doseSummary: string,
  remarks: string | null,
  lastUpdate: number | null,
  medicineItemUOMList: [],
  patient_medication_id?: number | null | string,
  dose_duration_unit_label?: string | null
) {
  return {
    medicine,
    drug_route_id,
    drugRouteLabel,
    dose_qty,
    dose_qty_unit,
    doseUnitLabel,
    dose_frequency_code,
    doseFrequencyLabel,
    dose_duration,
    dose_duration_unit,
    doseDurationUnitLabel,
    doseSummary,
    remarks,
    lastUpdate,
    medicineItemUOMList,
    patient_medication_id,
    dose_duration_unit_label,
  };
}

const Hcs_patient_edischarge_investigation_segment = ({
  ref,
  isDisabled,
  refreshKey,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const EDISHCHARGE_SUMMERY_ADVICE: string = "EDISHCHARGE_SUMMERY_ADVICE";

  const {
    dragSeqProperty,
    DragSeqList,
    moveCard,
    handleOnSetDragSeqList,
    tba_investigation,
    patientEncounterId,
    metaDataList,
    handleOnUpdateAdditionalList,
  } = props;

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

  const [json_hospital_course, setJson_hospital_course] = React.useState<IHospitalCourse>();
  const [json_patient_condition, setJson_patient_condition] = React.useState<IPatientCondition>();

  const [json_patient_pathology, setJson_patient_pathology] = React.useState<IPathologyDetails>();
  const [json_patient_radiology, setJson_patient_radiology] = React.useState<IRadiologyDetails>();
  const [json_doctor_notes, setJson_doctor_notes] = React.useState<IDoctorNotes>();

  const [sectionProperties, setSectionProperty] = React.useState({
    isPathlogyEditorLoaded: false,
  });

  const medicationDefaultRow = () => {
    let obArray = [
      createData(
        {},
        null,
        "",
        null,
        null,
        "",
        "",
        null,
        null,
        null,
        "",
        "",
        "",
        +new Date(),
        [],
        uuidv4()
      ),
    ];
    obArray.push(
      createData(
        {},
        null,
        "",
        null,
        null,
        "",
        "",
        null,
        null,
        null,
        "",
        "",
        "",
        +new Date(),
        [],
        uuidv4()
      )
    );

    return obArray;
  };

  const medicineListRef = React.useRef<IMedicineRef>(null);
  const pathlogyEditorRef = React.useRef<ClassicEditor | any>(null);
  const radiologyEditorRef = React.useRef<ClassicEditor | any>(null);

  const [isPathologyLoading, setIsPathologyLoading] = React.useState(false);
  const [isRadiologyLoading, setIsRadiologyLoading] = React.useState(false);

  React.useEffect(() => {
    const result = tba_investigation?.columns?.lib_radiology?.result;
    const rData = result && result.length > 0 ? result[0].metadata : null;

    if (rData && rData !== "") {
      insertHtmlRadiology(rData);
    }
  }, [
    tba_investigation?.columns?.lib_radiology?.result?.[0]?.metadata,
    radiologyEditorRef.current,
  ]);

  React.useEffect(() => {
    const result = tba_investigation?.columns?.lib_pathology?.result;
    const metadata = result && result.length > 0 ? result[0].metadata : null;

    if (pathlogyEditorRef.current && patientEncounterId && !metadata) {
      getPathology();
    } else if (metadata) {
      insertHtmlPathology(metadata, false);
    }
  }, [
    pathlogyEditorRef.current,
    patientEncounterId,
    sectionProperties.isPathlogyEditorLoaded,
    tba_investigation?.columns?.lib_pathology?.result,
  ]);


  const getPathology = async () => {
    setIsPathologyLoading(true);
    let res = await GetPathologyNumericResultsEP(
      0,
      Number(patientEncounterId),
      format(parseISO("1990-01-01 00:00:00"), "yyyy-MM-dd HH:mm:ss"),
      format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      true,
      5,
      1
    );

    let results: IPathologyNumericResults[] = res?.data;
    let htmlContent = "";
    results?.map((result: IPathologyNumericResults) => {
      htmlContent +=
        "<span style='color: black;'> <b>" + result.billingDate + "-  </b>";
      result?.details.map((testDetails: TestResultDetail) => {
        htmlContent += testDetails.result + "; </span> ";
      });
      htmlContent += "<br/>";
    });

    insertHtmlPathology(htmlContent, false);
    setIsPathologyLoading(false);
  };

  const getRadiologytResult = async () => {
    setIsRadiologyLoading(true);
    let res = await GetRadiologyNumericResultsEP(
      0,
      Number(patientEncounterId),
      format(parseISO("1990-01-01 00:00:00"), "yyyy-MM-dd HH:mm:ss"),
      format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      true,
      5,
      1
    );

    let data: IRadiologyResult[] = res?.data;

    let radiologyHtmlContent = "";

    data?.map((results: IRadiologyResult) => {
      radiologyHtmlContent += results.result_value;
    });

    insertHtmlRadiology(radiologyHtmlContent);
    setIsRadiologyLoading(false);
  };

  const [medicineRows, setMedicineRows] = React.useState<any>(
    medicationDefaultRow() as []
  );
  React.useEffect(() => {
    if (tba_investigation) {
      React.startTransition(() => {
        const vDragListDefaultSeq = [];
        let temp_med_row: any = [];
        let medication_prescribed =
          tba_investigation?.columns?.lib_advice?.result &&
          tba_investigation?.columns?.lib_advice?.result[0] &&
          tba_investigation?.columns?.lib_advice?.result[0].metadata;

        if (
          tba_investigation?.columns?.lib_advice?.result &&
          tba_investigation?.columns?.lib_advice?.result?.length > 0 &&
          medication_prescribed &&
          medication_prescribed != ""
        ) {
          JSON.parse(medication_prescribed)?.map((med: IMedication) => {
            temp_med_row.push(
              createData(
                {
                  medicine_id: med.Medicine_id,
                  item_id: med.item_id,
                  medicine_type_id: med.Medicine_type_id,
                  medicine_name: med.medication,
                  medicine_types: null,
                  primary_uom_id: med.primary_uom_id,
                  secondary_uom_id: med.secondary_uom_id,
                },
                med.drug_route_id,
                "",
                med.dose_qty,
                med.dose_qty_unit,
                "",
                "",
                med.dose_frequency_code,
                med.dose_duration,
                med.dose_duration_unit,
                "",
                med.dose_summary,
                med.remarks,
                +new Date(),
                [],
                med.patient_medication_id
              )
            );
          });
          temp_med_row.push(
            createData(
              {},
              null,
              "",
              null,
              null,
              "",
              "",
              null,
              null,
              null,
              "",
              "",
              "",
              +new Date(),
              [],
              uuidv4()
            )
          );
          setMedicineRows([...temp_med_row]);
        }

        setJson_patient_pathology({
          ...json_patient_pathology,
          tab_name: tba_investigation?.tab_name,
          internal_tab_id: tba_investigation?.internal_tab_id,
          tab_internal_control_id: tba_investigation?.tab_internal_control_id,
          tab_column_rule_id: tba_investigation?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_investigation?.columns?.lib_pathology?.column_internal_label_id,
          column_internal_control_id:
            tba_investigation?.columns?.lib_pathology
              ?.column_internal_control_id,
          column_sequence_no:
            tba_investigation?.columns?.lib_pathology?.column_sequence_no,
          mode: tba_investigation?.columns?.lib_pathology?.default_mode,
          display_name_1:
            tba_investigation?.columns?.lib_pathology?.column_display_name_1,
          display_name_2:
            tba_investigation?.columns?.lib_pathology?.column_display_name_2,
          display_name_3:
            tba_investigation?.columns?.lib_pathology?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_investigation?.columns?.lib_pathology
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_investigation?.columns?.lib_pathology?.column_visibility,
          rule_code:
            tba_investigation?.columns?.lib_pathology?.column_rule_code,
        });

        setJson_patient_radiology({
          ...json_patient_radiology,
          tab_name: tba_investigation?.tab_name,
          internal_tab_id: tba_investigation?.internal_tab_id,
          tab_internal_control_id: tba_investigation?.tab_internal_control_id,
          tab_column_rule_id: tba_investigation?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_investigation?.columns?.lib_radiology?.column_internal_label_id,
          column_internal_control_id:
            tba_investigation?.columns?.lib_radiology
              ?.column_internal_control_id,
          column_sequence_no:
            tba_investigation?.columns?.lib_radiology?.column_sequence_no,
          mode: tba_investigation?.columns?.lib_radiology?.default_mode,
          display_name_1:
            tba_investigation?.columns?.lib_radiology?.column_display_name_1,
          display_name_2:
            tba_investigation?.columns?.lib_radiology?.column_display_name_2,
          display_name_3:
            tba_investigation?.columns?.lib_radiology?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_investigation?.columns?.lib_radiology
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_investigation?.columns?.lib_radiology?.column_visibility,
          rule_code:
            tba_investigation?.columns?.lib_radiology?.column_rule_code,
        });

        setJson_doctor_notes({
          ...json_doctor_notes,
          doctor_notes: tba_investigation?.columns?.lib_doctor_notes
            ?.result ?? [{}],
          tab_name: tba_investigation?.tab_name,
          internal_tab_id: tba_investigation?.internal_tab_id,
          tab_internal_control_id: tba_investigation?.tab_internal_control_id,
          tab_column_rule_id: tba_investigation?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_investigation?.columns?.lib_doctor_notes
              ?.column_internal_label_id,
          column_internal_control_id:
            tba_investigation?.columns?.lib_doctor_notes
              ?.column_internal_control_id,
          column_sequence_no:
            tba_investigation?.columns?.lib_doctor_notes?.column_sequence_no,
          mode: tba_investigation?.columns?.lib_doctor_notes?.default_mode,
          display_name_1:
            tba_investigation?.columns?.lib_doctor_notes?.column_display_name_1,
          display_name_2:
            tba_investigation?.columns?.lib_doctor_notes?.column_display_name_2,
          display_name_3:
            tba_investigation?.columns?.lib_doctor_notes?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_investigation?.columns?.lib_doctor_notes
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_investigation?.columns?.lib_doctor_notes?.column_visibility,
          rule_code:
            tba_investigation?.columns?.lib_doctor_notes?.column_rule_code,
        });

        setJson_hospital_course({
          ...json_hospital_course,
          hospital_course: tba_investigation?.columns?.lib_hospital_course?.result ?? [{}],
          tab_name: tba_investigation?.tab_name,
          internal_tab_id: tba_investigation?.internal_tab_id,
          tab_internal_control_id: tba_investigation?.tab_internal_control_id,
          tab_column_rule_id: tba_investigation?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id: tba_investigation?.columns?.lib_hospital_course?.column_internal_label_id,
          column_internal_control_id: tba_investigation?.columns?.lib_hospital_course?.column_internal_control_id,
          column_sequence_no: tba_investigation?.columns?.lib_hospital_course?.column_sequence_no,
          mode: tba_investigation?.columns?.lib_hospital_course?.default_mode,
          display_name_1: tba_investigation?.columns?.lib_hospital_course?.column_display_name_1,
          display_name_2: tba_investigation?.columns?.lib_hospital_course?.column_display_name_2,
          display_name_3: tba_investigation?.columns?.lib_hospital_course?.column_display_name_3,
          hcs_edischarge_summary_detail_id: tba_investigation?.columns?.lib_hospital_course?.hcs_edischarge_summary_detail_id,
          column_visibility: tba_investigation?.columns?.lib_hospital_course?.column_visibility,
          rule_code: tba_investigation?.columns?.lib_hospital_course?.column_rule_code,
        });

        setJson_patient_condition({
          ...json_patient_condition,
          patient_condition: tba_investigation?.columns?.lib_patient_condition
            ?.result ?? [{}],
          tab_name: tba_investigation?.tab_name,
          internal_tab_id: tba_investigation?.internal_tab_id,
          tab_internal_control_id: tba_investigation?.tab_internal_control_id,
          tab_column_rule_id: tba_investigation?.tab_column_rule_id,
          column_rule_id: null,
          column_internal_label_id:
            tba_investigation?.columns?.lib_patient_condition
              ?.column_internal_label_id,
          column_internal_control_id:
            tba_investigation?.columns?.lib_patient_condition
              ?.column_internal_control_id,
          column_sequence_no:
            tba_investigation?.columns?.lib_patient_condition?.column_sequence_no,
          mode: tba_investigation?.columns?.lib_patient_condition?.default_mode,
          display_name_1:
            tba_investigation?.columns?.lib_patient_condition
              ?.column_display_name_1,
          display_name_2:
            tba_investigation?.columns?.lib_patient_condition
              ?.column_display_name_2,
          display_name_3:
            tba_investigation?.columns?.lib_patient_condition
              ?.column_display_name_3,
          hcs_edischarge_summary_detail_id:
            tba_investigation?.columns?.lib_patient_condition
              ?.hcs_edischarge_summary_detail_id,
          column_visibility:
            tba_investigation?.columns?.lib_patient_condition?.column_visibility,
          rule_code: tba_investigation?.columns?.lib_patient_condition?.column_rule_code,
        });

        vDragListDefaultSeq.push({
          key: "json_hospital_course",
          sequence: tba_investigation?.columns?.lib_hospital_course?.column_sequence_no,
        });

        vDragListDefaultSeq.push({
          key: "json_pathology_result",
          sequence:
            tba_investigation?.columns?.lib_pathology?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_radiology_result",
          sequence:
            tba_investigation?.columns?.lib_radiology?.column_sequence_no,
        });
        vDragListDefaultSeq.push({
          key: "json_medication",
          sequence: tba_investigation?.columns?.lib_advice?.column_sequence_no,
        });

        vDragListDefaultSeq.push({
          key: "json_doctor_notes",
          sequence:
            tba_investigation?.columns?.lib_doctor_notes?.column_sequence_no,
        });

        vDragListDefaultSeq.push({
          key: "json_patient_condition",
          sequence:
            tba_investigation?.columns?.lib_patient_condition?.column_sequence_no,
        });

        handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [tba_investigation, refreshKey]);

  const onEPrescriptionInputBoxChange = React.useCallback(
    (data: any) => {
      if (data.For === "json_patient_condition") {
        setJson_patient_condition({
          ...json_patient_condition,
          patient_condition: getBoxData(data),
          ...columnData(data),
        });
      }
      else if (data.For === "json_doctor_notes") {
        setJson_doctor_notes({
          ...json_doctor_notes,
          doctor_notes: getBoxData(data),
          ...columnData(data),
        });
      }
      else if (data.For === "json_hospital_course") {
        setJson_hospital_course({
          ...json_hospital_course,
          hospital_course: getBoxData(data),
          ...columnData(data),
        });
      }
    },
    [
      json_patient_pathology,
      json_doctor_notes,
      json_patient_condition,
      json_patient_radiology,
      json_hospital_course,
    ]
  );

  const columnData = (data: any) => {
    return {
      mode: data?.mode,
      display_name_1: data?.labelName,
      display_name_2: "",
      display_name_3: "",
    };
  };

  const validateAutoCompleteInputBox = (
    medicineListLength: number
  ): boolean => {
    let isValid: boolean = true;

    if (
      tba_investigation?.columns?.lib_pathology?.column_visibility &&
      tba_investigation?.columns?.lib_pathology?.column_not_null &&
      pathlogyEditorRef.current?.getData() &&
      pathlogyEditorRef.current?.getData() != ""
    ) {
      showInfoToast(
        tba_investigation?.columns?.lib_pathology?.column_display_name_1
      );
      isValid = false;
    } else if (
      tba_investigation?.columns?.lib_radiology?.column_visibility &&
      tba_investigation?.columns?.lib_radiology?.column_not_null &&
      radiologyEditorRef.current?.getData() &&
      radiologyEditorRef.current?.getData() != ""
    ) {
      showInfoToast(
        tba_investigation?.columns?.lib_radiology?.column_display_name_1
      );
      isValid = false;
    } else if (
      tba_investigation?.columns?.lib_advice?.column_visibility &&
      tba_investigation?.columns?.lib_advice?.column_not_null &&
      medicineListLength > 0
    ) {
      showInfoToast(
        tba_investigation?.columns?.lib_advice?.column_display_name_1
      );
      isValid = false;
    } else if (
      tba_investigation?.columns?.lib_patient_condition?.column_visibility &&
      tba_investigation?.columns?.lib_patient_condition?.column_not_null &&
      isAutoCompleteInputBoxNull(json_patient_condition?.patient_condition)
    ) {
      showInfoToast(
        tba_investigation?.columns?.lib_patient_condition?.column_display_name_1
      );
      isValid = false;
    } else if (
      !lengthCheck(
        json_patient_condition?.display_name_1 ?? "",
        json_patient_condition?.patient_condition,
        tba_investigation?.columns?.lib_patient_condition?.column_length_max_size
      )
    ) {
      isValid = false;
    } else if (
      tba_investigation?.columns?.lib_doctor_notes?.column_visibility &&
      tba_investigation?.columns?.lib_doctor_notes?.column_not_null &&
      isAutoCompleteInputBoxNull(json_doctor_notes?.doctor_notes)
    ) {
      showInfoToast(
        tba_investigation?.columns?.lib_doctor_notes?.column_display_name_1
      );
      isValid = false;
    } else if (
      !lengthCheck(
        json_doctor_notes?.display_name_1 ?? "",
        json_doctor_notes?.doctor_notes,
        tba_investigation?.columns?.lib_doctor_notes?.column_length_max_size
      )
    ) {
      isValid = false;
    } else if (
      tba_investigation?.columns?.lib_hospital_course?.column_visibility &&
      tba_investigation?.columns?.lib_hospital_course?.column_not_null &&
      isAutoCompleteInputBoxNull(json_hospital_course?.hospital_course)
    ) {
      showInfoToast(tba_investigation?.columns?.lib_hospital_course?.column_display_name_1);
      isValid = false;
    } else if (
      !lengthCheck(
        json_hospital_course?.display_name_1 ?? "",
        json_hospital_course?.hospital_course,
        tba_investigation?.columns?.lib_hospital_course?.column_length_max_size
      )
    ) {
      isValid = false;
    }




    return isValid;
  };

  const showInfoToast = (label: string | null | undefined) => {
    toast.warning(`Please fill ${label ?? ""} Box.`);
  };

  const insertHtmlPathology = (htmlTag: string, isFocus: boolean = false) => {
    let editor = pathlogyEditorRef?.current;

    if (editor) {
      if (isFocus === true) {
        editor?.editing.view.focus();
      }
      editor?.model.change(() => {
        const htmlDP = editor.data.processor;
        const viewFragment = htmlDP.toView(htmlTag);
        const modelFragment = editor.data.toModel(viewFragment);
        editor.model.insertContent(modelFragment);
      });
    }
  };

  const insertHtmlRadiology = (htmlTag: string, isFocus: boolean = false) => {
    let editor = radiologyEditorRef?.current;

    if (editor) {
      if (isFocus) {
        editor?.editing.view.focus();
      }
      editor?.model.change(() => {
        const htmlDP = editor.data.processor;
        const viewFragment = htmlDP.toView(htmlTag);
        const modelFragment = editor.data.toModel(viewFragment);
        editor.model.insertContent(modelFragment);
      });
    }
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getAdviceData: async () => {
        return getData();
      },
      clearAll: () => {
        clearAll();
      },
    }),
    [
      json_patient_pathology,
      json_doctor_notes,
      json_patient_condition,
      json_patient_radiology,
      json_hospital_course,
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
      medicineListRef.current,
    ]
  );

  const clearAll = () => {
    pathlogyEditorRef.current?.setData("");
    radiologyEditorRef.current?.setData("");

    setJson_patient_condition({
      ...json_patient_condition,
      patient_condition: [{}],
    });

    setJson_doctor_notes({
      ...json_doctor_notes,
      doctor_notes: [{}],
    });

    setJson_hospital_course({ ...json_hospital_course, hospital_course: [{}] });

    setMedicineRows(medicationDefaultRow());
  };

  const getData = () => {
    let Tmedicine;
    let vMedicineList = medicineListRef.current?.HeaderValidationCaller("s");

    let filterData = vMedicineList?.filter(
      (x: IMedicineRow) => isEmpty(x.medicine) === false
    );
    let filterDataLength: number = Number(filterData?.length);

    if (filterDataLength > 0) {
      Tmedicine = filterData?.map((x: IMedicineRow) => ({
        ...x,
        patient_medication_id:
          typeof x.patient_medication_id === "string"
            ? 0
            : x.patient_medication_id,
      }));
    }

    let isValid = validateAutoCompleteInputBox(filterDataLength);
    if (isValid) {
      const pathology = pathlogyEditorRef.current?.getData();
      const radiology = radiologyEditorRef.current?.getData();

      return {
        json_patient_condition: JSON.stringify([
          {
            ...json_patient_condition,
            column_sequence_no:
              dragSeqProperty?.json_patient_condition ??
              tba_investigation?.columns?.lib_patient_condition?.column_sequence_no,
          },
        ]),
        json_doctor_notes: JSON.stringify([
          {
            ...json_doctor_notes,
            column_sequence_no:
              dragSeqProperty?.json_doctor_notes ??
              tba_investigation?.columns?.lib_doctor_notes?.column_sequence_no,
          },
        ]),
        json_hospital_course: JSON.stringify([
          {
            ...json_hospital_course,
            column_sequence_no:
              dragSeqProperty?.json_hospital_course ??
              tba_investigation?.columns?.lib_hospital_course?.column_sequence_no,
          },
        ]),
        json_patient_pathology: JSON.stringify([
          {
            ...json_patient_pathology,
            column_sequence_no:
              dragSeqProperty?.json_pathology_result ??
              tba_investigation?.columns?.lib_pathology?.column_sequence_no,
            rule_code:
              tba_investigation?.columns?.lib_pathology?.column_rule_code,
            pathology_details: [
              {
                metadata_id: null,
                metadata: pathology && pathology !== "" ? pathology : null,
                id: null,
              },
            ],
          },
        ]),

        json_patient_radiology: JSON.stringify([
          {
            ...json_patient_radiology,
            column_sequence_no:
              dragSeqProperty?.json_radiology_result ??
              tba_investigation?.columns?.lib_radiology?.column_sequence_no,
            rule_code:
              tba_investigation?.columns?.lib_radiology?.column_rule_code,
            radiology_details: [
              {
                metadata_id: null,
                metadata: radiology && radiology !== "" ? radiology : null,
                id: null,
              },
            ],
          },
        ]),
      };
    } else {
      return undefined;
    }
  };

  return (
    <LayoutSet2
      unmountOnExit={false}
      expanded={true}
      title={tba_investigation?.tab_display_name_1}
    >
      <Grid container sx={containerSpacing1CSS}>
        {tba_investigation?.columns?.lib_pathology?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_pathology_result ??
                tba_investigation?.columns?.lib_pathology?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={EDISHCHARGE_SUMMERY_ADVICE}
              handlerName={"json_pathology_result"}
              index={Number(
                dragSeqProperty?.json_pathology_result ??
                tba_investigation?.columns?.lib_pathology?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <Box>
                <Stack
                  direction={"row"}
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: "2px",
                  }}
                >
                  <FormLabelAT>
                    {
                      tba_investigation?.columns?.lib_pathology
                        ?.column_display_name_1
                    }
                  </FormLabelAT>

                  <Tooltip title={"Search"}>
                    <IconButton
                      variant="outlined"
                      sx={{
                        minHeight: "1.7rem",
                        width: "30px",
                      }}
                      size="sm"
                      onClick={() => {
                        getPathology();
                      }}
                    >
                      {isPathologyLoading ? (
                        <CircularProgress size="sm"></CircularProgress>
                      ) : (
                        <SearchIcon
                          sx={{ ...iconSize_15px, color: "#008080" }}
                        />
                      )}
                    </IconButton>
                  </Tooltip>
                </Stack>
                <CKEditorClientRF
                  label={""}
                  name="chk_pathology"
                  disabled={isDisabled}
                  onReady={(editor: ClassicEditor) => {
                    pathlogyEditorRef.current = editor;
                    setSectionProperty({
                      ...sectionProperties,
                      isPathlogyEditorLoaded: true,
                    });
                  }}
                  isHeaderLess={true}
                ></CKEditorClientRF>
              </Box>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_investigation?.columns?.lib_radiology?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_radiology_result ??
                tba_investigation?.columns?.lib_radiology?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={EDISHCHARGE_SUMMERY_ADVICE}
              handlerName={"json_radiology_result"}
              index={Number(
                dragSeqProperty?.json_radiology_result ??
                tba_investigation?.columns?.lib_radiology?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <Box>
                <Stack
                  direction={"row"}
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: "2px",
                  }}
                >
                  <FormLabelAT>
                    {
                      tba_investigation?.columns?.lib_radiology
                        ?.column_display_name_1
                    }
                  </FormLabelAT>

                  <Tooltip title={"Search"}>
                    <IconButton
                      variant="outlined"
                      sx={{
                        minHeight: "1.7rem",
                        width: "30px",
                      }}
                      size="sm"
                      onClick={() => {
                        getRadiologytResult();
                      }}
                    >
                      {isRadiologyLoading ? (
                        <CircularProgress size="sm"></CircularProgress>
                      ) : (
                        <SearchIcon
                          sx={{ ...iconSize_15px, color: "#008080" }}
                        />
                      )}
                    </IconButton>
                  </Tooltip>
                </Stack>
                <CKEditorClientRF
                  label={""}
                  disabled={isDisabled}
                  name="chk_radiology"
                  onReady={(editor: ClassicEditor) => {
                    radiologyEditorRef.current = editor;
                  }}
                  isHeaderLess={true}

                ></CKEditorClientRF>
              </Box>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_investigation?.columns?.lib_doctor_notes?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_doctor_notes ??
                tba_investigation?.columns?.lib_doctor_notes
                  ?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={EDISHCHARGE_SUMMERY_ADVICE}
              handlerName={"json_doctor_notes"}
              index={Number(
                dragSeqProperty?.json_doctor_notes ??
                tba_investigation?.columns?.lib_doctor_notes
                  ?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_doctor_notes"}
                toolbarHide={isDisabled}
                label={
                  tba_investigation?.columns?.lib_doctor_notes
                    ?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_investigation?.columns?.lib_doctor_notes
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[
                  tba_investigation?.columns?.lib_doctor_notes
                    ?.default_mode as "AUTOCOMPLETE"
                  ]
                }
                For={"json_doctor_notes"}
                selectedValue={json_doctor_notes?.doctor_notes as []}
                onBlur={onEPrescriptionInputBoxChange}
                toggleHide={true}
                list={metaDataList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_investigation?.columns?.lib_hospital_course?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_hospital_course ??
                tba_investigation?.columns?.lib_hospital_course?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={EDISHCHARGE_SUMMERY_ADVICE}
              handlerName={"json_hospital_course"}
              index={Number(
                dragSeqProperty?.json_hospital_course ??
                tba_investigation?.columns?.lib_hospital_course?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_hospital_course"}
                toolbarHide={isDisabled}
                label={tba_investigation?.columns?.lib_hospital_course?.column_display_name_1}
                defaultSpokenLanguage={tba_investigation?.columns?.lib_hospital_course?.column_default_value}
                selectedMode={IUserInputMethod[tba_investigation?.columns?.lib_hospital_course?.default_mode as "AUTOCOMPLETE"]}
                For={"json_hospital_course"}
                onBlur={onEPrescriptionInputBoxChange}
                selectedValue={json_hospital_course?.hospital_course as []}
                toggleDisabled={
                  (json_hospital_course?.hcs_edischarge_summary_detail_id ?? 0) > 0 &&
                  !isAutoCompleteInputBoxNull(json_hospital_course?.hospital_course)
                }
                list={metaDataList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {tba_investigation?.columns?.lib_patient_condition?.column_visibility && (
          <Grid
            xs={12}
            sx={{
              order:
                dragSeqProperty?.json_patient_condition ??
                tba_investigation?.columns?.lib_patient_condition
                  ?.column_sequence_no,
            }}
          >
            <DraggableWrapper
              itemType={EDISHCHARGE_SUMMERY_ADVICE}
              handlerName={"json_patient_condition"}
              index={Number(
                dragSeqProperty?.json_patient_condition ??
                tba_investigation?.columns?.lib_patient_condition
                  ?.column_sequence_no
              )}
              moveCard={moveCard}
            >
              <AutoCompleteInputBox
                key={"json_patient_condition"}
                toolbarHide={isDisabled}
                label={
                  tba_investigation?.columns?.lib_patient_condition
                    ?.column_display_name_1
                }
                defaultSpokenLanguage={
                  tba_investigation?.columns?.lib_patient_condition
                    ?.column_default_value
                }
                selectedMode={
                  IUserInputMethod[
                  tba_investigation?.columns?.lib_patient_condition
                    ?.default_mode as "AUTOCOMPLETE"
                  ]
                }
                toggleDisabled={
                  (json_patient_condition?.hcs_edischarge_summary_detail_id ??
                    0) > 0 &&
                  !isAutoCompleteInputBoxNull(
                    json_patient_condition?.patient_condition
                  )
                }
                For={"json_patient_condition"}
                selectedValue={json_patient_condition?.patient_condition as []}
                onBlur={onEPrescriptionInputBoxChange}
                list={metaDataList as []}
              ></AutoCompleteInputBox>
            </DraggableWrapper>
          </Grid>
        )}

        {props?.additionalFieldList
          ?.filter(
            (x: any) =>
              x.add_column_visibility &&
              x.add_tab_name === tba_investigation?.tab_name
          )
          ?.map(function (item: IEDishchargeAdditionalField | any, index) {
            const vFor = item.add_internal_control_id.replace("lib", "json");
            const vForDetails = item.add_internal_control_id.replace(
              "lib_",
              ""
            );
            const selectedValue = eval(vFor)?.[vForDetails];

            return (
              <Grid
                key={item.add_column_rule_id}
                xs={12}
                sx={{
                  order:
                    dragSeqProperty[
                    (vFor as unknown) as "json_chief_complaint"
                    ] ?? item.add_sequence_no,
                }}
              >
                <DraggableWrapper
                  itemType={EDISHCHARGE_SUMMERY_ADVICE}
                  handlerName={vFor}
                  index={Number(
                    dragSeqProperty[
                    (vFor as unknown) as "json_chief_complaint"
                    ] ?? item.add_sequence_no
                  )}
                  moveCard={moveCard}
                >
                  <AutoCompleteInputBox
                    key={item.add_column_rule_id}
                    toolbarHide={isDisabled}
                    label={item.add_display_name_1}
                    toggleDisabled={
                      (item?.add_hcs_edischarge_summary_detail_id ?? 0) > 0 &&
                      !isAutoCompleteInputBoxNull(selectedValue)
                    }
                    defaultSpokenLanguage={
                      item?.add_column_default_value
                    }
                    selectedMode={
                      IUserInputMethod[item.add_default_mode as "AUTOCOMPLETE"]
                    }
                    isEditableLabel={true}
                    selectedValue={selectedValue ?? []}
                    For={vFor}
                    onBlur={props?.onEPrescriptionInputBoxChange}
                    fieldItem={item}
                    list={metaDataList as []}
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
            <Box sx={{ width: "100%", alignSelf: "center" }}>
              <Divider sx={{ width: "100%", marginLeft: "2px" }}></Divider>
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
                  tba_investigation?.tab_name as string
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

export default React.memo(Hcs_patient_edischarge_investigation_segment);
Hcs_patient_edischarge_investigation_segment.displayName =
  "Hcs_patient_edischarge_investigation_segment";