"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import {
  IInstructionform,
  INumericDetails,
  INumericGroup,
  ITestTypeCommonData,
} from "./Idms_components_master";
import { v4 as uuidv4 } from "uuid";
import { Grid, Option, Stack } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { useComponentMasterSection } from "./dms_component_master_store";
import ClickAwayListener from "react-click-away-listener";
import { isParseISODate } from "@acutech_utils/appConstants";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
type AdditionalFieldType =
  | "CAPTIO"
  | "GENDER"
  | "AGEFROM"
  | "AGETO"
  | "AGEFROMSTREAM"
  | "AGETOSTREAM"
  | "LOWVALUE"
  | "HIGHVALUE"
  | "REPORTING"
  | "RANGELEBEL"
  | "STATUS"
  | "ACTIVEFROM"
  | "ACTIVETO"
  | "HIGHVALUEEND"
  | "HIGHVALUESTART"
  | "LOWVALUEEND"
  | "LOWVALUESTART"
  | "RANGELEBELALIGNMENT";
interface IProps {
  numericSubmit: boolean;
  instructionRef?: React.RefObject<IInstructionform>;
  tabIndex: number;
  handleOnTab?: (
    event: React.SyntheticEvent | null,
    newIndex: number
  ) => Promise<false | undefined>;
  getData: (value: INumericGroup, indexTab: number, type: string) => void;
  commonData: ITestTypeCommonData;
  numCopyData: {
    LowValue: string;
    HighValue: string;
    ReportingUOM: string;
    RangeLabel: string;
    Status: boolean;
  };
}

const initValues: INumericDetails = {
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_caption: "",
  txt_age_to: "",
  txt_age_from: "",
  ddl_gender_codes: [],
  txt_low_value: "",
  txt_high_value: "",
  ddl_reporting_uom: "",
  txt_range_label: "reference range",
  ddl_range_label_alignment: "Right",
  swt_status: false,
  dt_active_from: new Date(),
  dt_active_to: new Date(),
  ddl_high_value_start_option: "Start",
  ddl_high_value_end_option: "Start",
  ddl_low_value_start_option: "Start",
  ddl_low_value_end_option: "Start",
  reference_id: uuidv4(),
};
const Dms_numeric_details = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const commonData = props.commonData;
  const numCopyData = props.numCopyData;
  const componentMasterStore = useComponentMasterSection();
  const getNumericDetailsDataListByIndex = React.useMemo(
    () => componentMasterStore?.getNumericDetailsDataList()[props?.tabIndex],
    [componentMasterStore?.getNumericDetailsDataList]
  );

  console.log(
    "getNumericDetailsDataListByIndex..",
    componentMasterStore?.getNumericDetailsDataList()
  );

  const formMethods = useForm<INumericDetails>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const { data: ageList } = useQuery({
    queryKey: ["ageKey"],
    queryFn: async () => {
      return await GetUomEP("AGE_STREAM");
    },
  });
  const {
    isLoading: isGenderLoading,
    error: GenderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("gender", true, 5, 1);
    },
  });
  const { data: getLowValueOperator } = useQuery({
    queryKey: ["lowValueOpratorKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("DMS_LOW_VALUE_OPERATOR", true, 5, 1);
    },
  });
  const { data: getHeighValueOperator } = useQuery({
    queryKey: ["heighValueOperatorKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("DMS_HIGH_VALUE_OPERATOR", true, 5, 1);
    },
  });
  const { data: getRangeLabel } = useQuery({
    queryKey: ["rangeLabelKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("DMS_RANGE_LABEL", true, 5, 1);
    },
  });
  console.log("getRangeLabel", getRangeLabel);

  const { data: reportingUOM } = useQuery({
    queryKey: ["reportingUOMKey"],
    queryFn: async () => {
      return await GetUomEP("Diagnostics Test");
    },
  });

  React.useEffect(() => {
    if (commonData) {
      setValue("txt_caption", props?.commonData?.caption);
      setValue("ddl_gender_codes", commonData?.ddl_gender);
      setValue("txt_age_from", commonData?.txt_age_from);
      setValue("ddl_age_from_stream", commonData?.ddl_age_from_stream);
      setValue("txt_age_to", commonData?.txt_age_to);
      setValue("ddl_age_to_stream", commonData?.ddl_age_to_stream);
      clearErrors();
    } else if (numCopyData) {
      setValue("txt_low_value", numCopyData?.LowValue);
      setValue("txt_high_value", numCopyData?.HighValue);
      setValue("ddl_reporting_uom", numCopyData?.ReportingUOM);
      setValue("txt_range_label", numCopyData?.RangeLabel);
      setValue("swt_status", numCopyData?.Status);
      clearErrors();
    }
  }, [commonData, numCopyData]);

  const lowValueOptions = [
    { value: "1", label: "Start" },
    { value: "2", label: "Both" },
    { value: "3", label: "End" },
  ];
  const rangeLevelAlignOptiopns = [
    { value: "1", label: "Right" },
    { value: "2", label: "Left" },
  ];

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["NumericDetailsFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("numeric_details");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IComponentDetailsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IComponentDetailsFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_numeric_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_numeric_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IComponentDetailsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IComponentDetailsFormTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_numeric_details?.columns;
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "CAPTIO": {
          return columns?.txt_caption?.column_visibility &&
            columns?.txt_caption?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_caption
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_caption?.column_display_name_1,
                  columns?.txt_caption?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "GENDER": {
          return columns?.ddl_gender_codes?.column_visibility &&
            columns?.ddl_gender_codes?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gender_codes
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gender_codes?.column_display_name_1,
                  columns?.ddl_gender_codes?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGEFROMSTREAM": {
          return columns?.ddl_age_to_stream?.column_visibility &&
            columns?.ddl_age_to_stream?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_to_stream
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_age_to_stream?.column_display_name_1,
                  columns?.ddl_age_to_stream?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGEFROM": {
          return columns?.txt_age_from?.column_visibility &&
            columns?.txt_age_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_from
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_age_from?.column_display_name_1,
                  columns?.txt_age_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGETO": {
          return columns?.txt_age_to?.column_visibility &&
            columns?.txt_age_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_age_to?.column_display_name_1,
                  columns?.txt_age_to?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGETOSTREAM": {
          return columns?.txt_age_to?.column_visibility &&
            columns?.txt_age_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_age_to?.column_display_name_1,
                  columns?.txt_age_to?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LOWVALUE": {
          return columns?.txt_low_value?.column_visibility &&
            columns?.txt_low_value?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_low_value
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_low_value?.column_display_name_1,
                  columns?.txt_low_value?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LOWVALUESTART": {
          return columns?.ddl_low_value_start_option?.column_visibility &&
            columns?.ddl_low_value_start_option?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_low_value_start_option
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_low_value_start_option?.column_display_name_1,
                  columns?.ddl_low_value_start_option?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LOWVALUEEND": {
          return columns?.ddl_low_value_end_option?.column_visibility &&
            columns?.ddl_low_value_end_option?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_low_value_end_option
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_low_value_end_option?.column_display_name_1,
                  columns?.ddl_low_value_end_option?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "HIGHVALUE": {
          return columns?.txt_high_value?.column_visibility &&
            columns?.txt_high_value?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_high_value
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_high_value?.column_display_name_1,
                  columns?.txt_high_value?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "HIGHVALUESTART": {
          return columns?.ddl_high_value_start_option?.column_visibility &&
            columns?.ddl_high_value_start_option?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_high_value_start_option
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_high_value_start_option?.column_display_name_1,
                  columns?.ddl_high_value_start_option?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "HIGHVALUEEND": {
          return columns?.ddl_high_value_end_option?.column_visibility &&
            columns?.ddl_high_value_end_option?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_high_value_end_option
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_high_value_end_option?.column_display_name_1,
                  columns?.ddl_high_value_end_option?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "REPORTING": {
          return columns?.ddl_reporting_uom?.column_visibility &&
            columns?.ddl_reporting_uom?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_reporting_uom
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_reporting_uom?.column_display_name_1,
                  columns?.ddl_reporting_uom?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "RANGELEBEL": {
          return columns?.txt_range_label?.column_visibility &&
            columns?.txt_range_label?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_range_label
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_range_label?.column_display_name_1,
                  columns?.txt_range_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "RANGELEBELALIGNMENT": {
          return columns?.ddl_range_label_alignment?.column_visibility &&
            columns?.ddl_range_label_alignment?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_range_label_alignment
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_range_label_alignment?.column_display_name_1,
                  columns?.ddl_range_label_alignment?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.swt_status?.column_visibility &&
            columns?.swt_status?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_status?.column_display_name_1,
                  columns?.swt_status?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ACTIVEFROM": {
          return columns?.dt_active_from?.column_visibility &&
            columns?.dt_active_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_active_from
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_active_from?.column_display_name_1,
                  columns?.dt_active_from?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "ACTIVETO": {
          return columns?.dt_active_to?.column_visibility &&
            columns?.dt_active_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_active_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_active_to?.column_display_name_1,
                  columns?.dt_active_to?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  const ageValidation = () => {
    let vv = true;
    const ageTo = getValues("txt_age_to");
    let ageToStream = getValues("ddl_age_to_stream");
    const ageFrom = getValues("txt_age_from");
    let ageFromStream = getValues("ddl_age_from_stream");
    if (ageToStream === "Day(s)") {
      ageToStream = "1";
    } else if (ageToStream === "Month(s)") {
      ageToStream = "30";
    } else if (ageToStream === "Year(s)") {
      ageToStream = "365";
    }
    if (ageFromStream === "Day(s)") {
      ageFromStream = "1";
    } else if (ageFromStream === "Month(s)") {
      ageFromStream = "30";
    } else if (ageFromStream === "Year(s)") {
      ageFromStream = "365";
    }
    // if (Number(ageTo) === 0 || Number(ageFrom) === 0) {
    //   vv;
    //   toast.error("invalid number in Age From/Age To");
    //   setFocus("txt_age_from");
    //   return false;
    // } else
    if (
      Number(ageFromStream) <= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
        Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else if (
      Number(ageFromStream) >= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
        Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else if (
      Number(ageFromStream) === Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >=
        Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else {
      vv;
      toast.error("Age From can't be greater then Age to");
      setFocus("txt_age_from");
      return false;
    }
  };
  const convertToYears = (age: number, stream: string) => {
    if (stream === "Year(s)") return age;
    if (stream === "Month(s)") return age / 12;
    if (stream === "Days(s)") return age / 365;
    return 0;
  };

  const getNumericDetails = React.useMemo(
    () => componentMasterStore?.getNumericDetailsDataList(),
    [componentMasterStore?.getNumericDetailsDataList]
  );
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params;
      let isValidated = true;
      const newGenders = getValues("ddl_gender_codes");
      const newAgeFrom = parseInt(getValues("txt_age_from") ?? null);
      const newAgeTo = parseInt(getValues("txt_age_to") ?? null);
      const newAgeFromStream = getValues("ddl_age_from_stream");
      const newAgeToStream = getValues("ddl_age_to_stream");
      const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
      const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
      await handleSubmit(
        (param: INumericDetails) => {
          const valid = ageValidation();
          if (valid === false) {
            isValidated = false;
            return false;
          }
          const prevData = getNumericDetails?.toSpliced(
            Number(props?.tabIndex),
            1
          );
          const isOverlapping = prevData.some((data) => {
            const existingGender = data.ddl_gender_codes;
            const existingAgeFrom = parseInt(data.txt_age_from ?? "");
            const existingAgeTo = parseInt(data.txt_age_to ?? "");
            const existingAgeFromStream = data.ddl_age_from_stream ?? "";
            const existingAgeToStream = data.ddl_age_to_stream ?? "";

            const existingAgeFromInYears = convertToYears(
              existingAgeFrom,
              existingAgeFromStream
            );
            const existingAgeToInYears = convertToYears(
              existingAgeTo,
              existingAgeToStream
            );

            return (
              newGenders.some((gender) => existingGender === gender) &&
              newAgeFromInYears <= existingAgeToInYears &&
              newAgeToInYears >= existingAgeFromInYears
            );
          });
          if (isOverlapping) {
            isValidated = false;
            toast.error("Same Gender and Age Group Existing!");
            setFocus("ddl_gender_codes");

            return;
          }
          isValidated = true;
          params = param;
        },
        (param: FieldErrors<INumericDetails>) => {
          isValidated = false;
          params = param;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as INumericDetails;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            INumericDetails
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated };
    },
  }));

  if (isFormLoading === false) {
  }

  React.useEffect(() => {
    if (props?.numericSubmit === true) {
      setFocus("txt_caption");
    }
  }, [props?.numericSubmit]);
  React.useEffect(() => {
    if (getNumericDetailsDataListByIndex) {
      reset({
        ddl_age_from_stream:
          getNumericDetailsDataListByIndex?.ddl_age_from_stream,
        ddl_age_to_stream: getNumericDetailsDataListByIndex?.ddl_age_to_stream,
        txt_caption: getNumericDetailsDataListByIndex?.txt_caption,
        txt_age_to: getNumericDetailsDataListByIndex?.txt_age_to,
        txt_age_from: getNumericDetailsDataListByIndex?.txt_age_from,

        ddl_gender_codes: getNumericDetailsDataListByIndex?.ddl_gender_codes?.split(
          ","
        ),
        txt_low_value: getNumericDetailsDataListByIndex?.txt_low_value,
        txt_high_value: getNumericDetailsDataListByIndex?.txt_high_value,
        ddl_reporting_uom: getNumericDetailsDataListByIndex?.ddl_reporting_uom,
        txt_range_label: getNumericDetailsDataListByIndex?.txt_range_label,
        ddl_range_label_alignment:
          getNumericDetailsDataListByIndex?.ddl_range_label_alignment,
        swt_status: getNumericDetailsDataListByIndex?.swt_status,

        dt_active_from: isParseISODate(
          getNumericDetailsDataListByIndex?.dt_active_from
        ),
        dt_active_to: isParseISODate(
          getNumericDetailsDataListByIndex?.dt_active_to
        ),

        ddl_high_value_start_option:
          getNumericDetailsDataListByIndex?.ddl_high_value_start_option,
        ddl_high_value_end_option:
          getNumericDetailsDataListByIndex?.ddl_high_value_end_option,
        ddl_low_value_start_option:
          getNumericDetailsDataListByIndex?.ddl_low_value_start_option,
        ddl_low_value_end_option:
          getNumericDetailsDataListByIndex?.ddl_low_value_end_option,
      });
    }
  }, [props?.tabIndex, getNumericDetailsDataListByIndex?.txt_caption]);
  const onClickAway = async () => {
    console.log("clickaway", "success");

    React.startTransition(async () => {
      const vValues: INumericDetails = getValues();
      // const instData = await props.instructionRef?.current?.getData();
      const vValue = {
        reference_id: uuidv4(),
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        ddl_age_to_stream: vValues.ddl_age_to_stream,
        txt_caption: vValues.txt_caption,
        txt_age_to: vValues.txt_age_to,
        txt_age_from: vValues.txt_age_from,
        ddl_gender_codes: vValues.ddl_gender_codes.toString(),
        txt_low_value: vValues.txt_low_value,
        ddl_low_value_start_option: vValues.ddl_low_value_start_option,
        ddl_low_value_end_option: vValues.ddl_low_value_end_option,
        txt_high_value: vValues.txt_high_value,
        ddl_high_value_start_option: vValues.ddl_high_value_start_option,
        ddl_high_value_end_option: vValues.ddl_high_value_end_option,
        ddl_reporting_uom: vValues.ddl_reporting_uom,
        txt_range_label: vValues.txt_range_label,
        ddl_range_label_alignment: vValues.ddl_range_label_alignment,
        swt_status: vValues.swt_status,
        dt_active_from: vValues.dt_active_from,
        dt_active_to: vValues.dt_active_to,
      };
      componentMasterStore.updateNumericDetailsList(
        Number(props?.tabIndex),
        vValue
      );
    });
  };

  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        {segmentColValues?.tab_numeric_details?.tab_visibility && (
          <Grid container sx={containerSpacing2CSS}>
            {columns?.txt_caption?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{ order: columns?.txt_caption?.column_sequence_no }}
              >
                <InputRF
                  name="txt_caption"
                  label={columns?.txt_caption?.column_display_name_1}
                  // onChange={() => handleOnChange()}
                  rules={fieldValidations("CAPTIO")}
                  isRequired={columns?.txt_caption?.column_not_null}
                  title={`${columns?.txt_caption?.column_tool_tip}`}
                ></InputRF>
              </Grid>
            )}
            {columns?.ddl_gender_codes?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={6}
                lg={4}
                sx={{ order: columns?.ddl_gender_codes?.column_sequence_no }}
              >
                <SelectRF
                  rules={fieldValidations("GENDER")}
                  // onChange={() => handleOnChange()}
                  isRequired={columns?.ddl_gender_codes?.column_not_null}
                  name={"ddl_gender_codes"}
                  label={columns?.ddl_gender_codes?.column_display_name_1}
                  variant="outlined"
                  alignSelf="center"
                  placeholder={"Gender"}
                  title={`${columns?.ddl_gender_codes?.column_tool_tip}`}
                  multiple
                >
                  {!isGenderLoading && genderList?.data
                    ? genderList?.data.map(
                        (data: {
                          description: string;
                          code: string;
                          quick_code_value_id: number | null;
                        }) => (
                          <Option
                            key={data.quick_code_value_id}
                            value={data?.code}
                          >
                            {data?.description}
                          </Option>
                        )
                      )
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_age_from?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={6}
                lg={4}
                sx={{ order: columns?.txt_age_from?.column_sequence_no }}
              >
                <InputRF
                  // onChange={() => handleOnChange()}
                  name={"txt_age_from"}
                  rules={fieldValidations("AGEFROM")}
                  isRequired={columns?.txt_age_from?.column_not_null}
                  label={columns?.txt_age_from?.column_display_name_1}
                  placeholder={
                    columns?.txt_age_from?.column_place_holder !== null
                      ? columns?.txt_age_from.column_place_holder
                      : ""
                  }
                  title={`${columns?.txt_age_from?.column_tool_tip}`}
                  type="number"
                  endDecorator={
                    <SelectRF
                      name={"ddl_age_from_stream"}
                      variant="outlined"
                      alignSelf="center"
                      title={`${columns?.ddl_age_from_stream?.column_tool_tip}`}
                      rules={fieldValidations("AGEFROMSTREAM")}
                      isRequired={columns?.ddl_age_from_stream?.column_not_null}
                      // onChange={() => handleOnChange()}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | string | null | undefined;
                          uom_display_name: string | undefined;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {ageitem.uom_display_name}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_age_to?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={6}
                lg={4}
                sx={{ order: columns?.txt_age_to?.column_sequence_no }}
              >
                <InputRF
                  // onChange={() => handleOnChange()}
                  rules={fieldValidations("AGETO")}
                  isRequired={columns?.txt_age_to?.column_not_null}
                  name={"txt_age_to"}
                  label={columns?.txt_age_to?.column_display_name_1}
                  placeholder={
                    columns?.txt_age_to?.column_place_holder !== null
                      ? columns?.txt_age_to.column_place_holder
                      : ""
                  }
                  title={"Age To"}
                  type="number"
                  endDecorator={
                    <SelectRF
                      name={"ddl_age_to_stream"}
                      variant="outlined"
                      alignSelf="center"
                      title={"Age To Stream"}
                      rules={fieldValidations("AGETOSTREAM")}
                      isRequired={columns?.ddl_age_to_stream?.column_not_null}
                      // onChange={() => handleOnChange()}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | string | null | undefined;
                          uom_display_name: string | undefined;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {ageitem.uom_display_name}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_low_value?.column_visibility && (
              <Grid
                xs={12}
                sm={5}
                md={5}
                sx={{ order: columns?.txt_low_value?.column_sequence_no }}
              >
                <InputRF
                  // onChange={() => handleOnChange()}
                  rules={fieldValidations("LOWVALUE")}
                  isRequired={columns?.txt_low_value?.column_not_null}
                  name={"txt_low_value"}
                  label={columns?.txt_low_value?.column_display_name_1}
                  placeholder={
                    columns?.txt_low_value?.column_place_holder !== null
                      ? columns?.txt_low_value.column_place_holder
                      : ""
                  }
                  title={"Low Value"}
                  startDecorator={
                    <SelectRF
                      sx={inputStartDecorator1CSS}
                      rules={fieldValidations("LOWVALUESTART")}
                      isRequired={
                        columns?.ddl_low_value_start_option?.column_not_null
                      }
                      // onChange={() => handleOnChange()}
                      name={"ddl_low_value_start_option"}
                      variant="outlined"
                      alignSelf="center"
                      title={"High Value"}
                    >
                      {getLowValueOperator?.data?.map(
                        (x: {
                          value: string | null;
                          description: string | null;
                        }) => (
                          <Option key={x.value} value={x.value}>
                            {x?.description}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                  endDecorator={
                    <SelectRF
                      rules={fieldValidations("LOWVALUEEND")}
                      isRequired={
                        columns?.ddl_low_value_end_option?.column_not_null
                      }
                      // onChange={() => handleOnChange()}
                      name={"ddl_low_value_end_option"}
                      variant="outlined"
                      alignSelf="center"
                      title={"Low Value"}
                    >
                      {getLowValueOperator?.data?.map(
                        (x: {
                          value: string | null;
                          description: string | null;
                        }) => (
                          <Option key={x.value} value={x.value}>
                            {x?.description}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_high_value?.column_visibility && (
              <Grid
                xs={12}
                sm={5}
                md={5}
                sx={{ order: columns?.txt_high_value?.column_sequence_no }}
              >
                <InputRF
                  name={"txt_high_value"}
                  // onChange={() => handleOnChange()}
                  rules={fieldValidations("HIGHVALUE")}
                  isRequired={columns?.txt_high_value?.column_not_null}
                  label={columns?.txt_high_value?.column_display_name_1}
                  placeholder={
                    columns?.txt_high_value?.column_place_holder !== null
                      ? columns?.txt_high_value.column_place_holder
                      : ""
                  }
                  title={"High Value"}
                  startDecorator={
                    <SelectRF
                      sx={inputStartDecorator1CSS}
                      rules={fieldValidations("HIGHVALUESTART")}
                      isRequired={
                        columns?.ddl_high_value_start_option?.column_not_null
                      }
                      // onChange={() => handleOnChange()}
                      name={"ddl_high_value_start_option"}
                      variant="outlined"
                      alignSelf="center"
                      title={"High Value"}
                    >
                      {getHeighValueOperator?.data?.map(
                        (x: {
                          value: string | null;
                          description: string | null;
                        }) => (
                          <Option key={x?.value} value={x?.value}>
                            {x?.description}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                  endDecorator={
                    <SelectRF
                      rules={fieldValidations("HIGHVALUEEND")}
                      isRequired={
                        columns?.ddl_high_value_end_option?.column_not_null
                      }
                      // onChange={() => handleOnChange()}
                      name={"ddl_high_value_end_option"}
                      variant="outlined"
                      alignSelf="center"
                      title={"High Value"}
                    >
                      {getHeighValueOperator?.data?.map(
                        (x: {
                          value: string | null;
                          description: string | null;
                        }) => (
                          <Option key={x?.value} value={x?.value}>
                            {x?.description}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.ddl_reporting_uom?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.ddl_reporting_uom?.column_sequence_no }}
              >
                <SelectRF
                  name={"ddl_reporting_uom"}
                  rules={fieldValidations("REPORTING")}
                  isRequired={columns?.ddl_reporting_uom?.column_not_null}
                  title={"Reporting UOM"}
                  label={columns?.ddl_reporting_uom?.column_display_name_1}
                  placeholder={
                    columns?.ddl_reporting_uom?.column_place_holder !== null
                      ? columns?.ddl_reporting_uom.column_place_holder
                      : ""
                  }
                >
                  {reportingUOM?.data?.map(
                    (item: { uom_id: number; uom_display_name: string }) => (
                      <Option key={item?.uom_id} value={item?.uom_id}>
                        {item?.uom_display_name}
                      </Option>
                    )
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_range_label?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={4}
                sx={{ order: columns?.txt_range_label?.column_sequence_no }}
              >
                <InputRF
                  name={"txt_range_label"}
                  rules={fieldValidations("RANGELEBEL")}
                  isRequired={columns?.txt_high_value?.column_not_null}
                  label={columns?.txt_range_label?.column_display_name_1}
                  title={"Range Lebel"}
                  endDecorator={
                    <SelectRF
                      rules={fieldValidations("RANGELEBELALIGNMENT")}
                      isRequired={
                        columns?.ddl_range_label_alignment?.column_not_null
                      }
                      name={"ddl_range_label_alignment"}
                      variant="outlined"
                      alignSelf="center"
                      title={"Range Label Alignment"}
                    >
                      {getRangeLabel?.data?.map(
                        (x: {
                          value: string | undefined;
                          quick_code_value_id: number | null;
                        }) => (
                          <Option key={x?.quick_code_value_id} value={x?.value}>
                            {x?.value}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  }
                ></InputRF>
              </Grid>
            )}

            {columns?.dt_active_from?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{ order: columns?.dt_active_from?.column_sequence_no }}
              >
                <DateTimePickerRF
                  name={"dt_active_from"}
                  title={"Active From"}
                  // rules={fieldValidations("ACTIVEFROM")}
                  // isRequired={columns?.dt_active_from?.column_not_null}
                  label={columns?.dt_active_from?.column_display_name_1}
                  placeholder={"Active From"}
                ></DateTimePickerRF>
              </Grid>
            )}

            {columns?.dt_active_to?.column_visibility && (
              <Grid
                xs={12}
                sm={3}
                md={3}
                sx={{ order: columns?.dt_active_to?.column_sequence_no }}
              >
                <DateTimePickerRF
                  name={"dt_active_to"}
                  title={"Active To"}
                  rules={fieldValidations("ACTIVETO")}
                  isRequired={columns?.dt_active_to?.column_not_null}
                  label={columns?.dt_active_to?.column_display_name_1}
                  placeholder={"Active To"}
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.swt_status?.column_visibility && (
              <Grid
                xs={12}
                sm={2}
                md={2}
                sx={{ order: columns?.swt_status?.column_sequence_no }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {columns?.swt_status.column_display_name_1}
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_status"
                    startDecorator={columns?.swt_status.column_display_name_2}
                    endDecorator={columns?.swt_status.column_display_name_3}
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
          </Grid>
        )}
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_numeric_details);
Dms_numeric_details.displayName = "Dms_numeric_details";
