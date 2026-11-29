"use client";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { Grid, Option, Stack } from "@mui/joy";
import ClickAwayListener from "react-click-away-listener";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IGenderListType,
  IGridField,
  ITabularGridRef,
  ITabularsFormTabs,
} from "./IDms_tabular_test_type_seg";
import * as allVs from "@acutech_utils/validationSchema";
import Dms_component_tabular_grid_test_type_seg from "./dms_component_tabular_grid_test_type_seg";
import { useComponentMasterSection } from "./dms_component_master_store";
import { v4 as uuidv4 } from "uuid";
import { IFontStyle } from "./IDms_test_type_echo";
export interface IFormdefaultValue {
  txt_caption: string;

  txt_tabular_code: string;
  txt_set_of: string;
  txt_table_caption: string;
  txt_no_of_rows: string;
  txt_no_of_columns: string;
  ddl_gender_codes: string[];
  txt_age_from: string | null;
  ddl_age_from_stream: string;
  txt_age_to: string | null;
  ddl_age_to_stream: string;

  swt_status: boolean | undefined;
  tabular_header_id: number | null;
}
export interface Itype {
  test_component_code: string;
  item_id: number | null | undefined;
  test_component_id: number | null | undefined;
  test_component_print_name: string;
}

interface IProps {
  tabIndex: number;
  test_component_id?: number | null;
  fontList: IFontStyle;
}
type AdditionalFieldType =
  | "CAPTION"
  | "CODE"
  | "SET_OF"
  | "TABLE_CAPTION"
  | "NO_OF_ROWS"
  | "NO_OF_COLUMNS"
  | "GENDER"
  | "AGE_FROM"
  | "AGE_FROM_STREAM"
  | "AGE_TO"
  | "AGE_TO_STREAM"
  | "COMMENT"
  | "TEST_COMPONENTS"
  | "STATUS";
const Dms_component_tabular_test_type_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const componentMasterStore = useComponentMasterSection();
  const getTabularDataListByIndex = React.useMemo(
    () => componentMasterStore?.getTabularTypeDataList()[props?.tabIndex],
    [
      componentMasterStore?.getTabularTypeDataList,
      props?.tabIndex,
      props?.test_component_id,
    ]
  );
  console.log("getTabularDataListByIndex==121", getTabularDataListByIndex);

  const initValues: IFormdefaultValue = {
    txt_caption: "",
    txt_tabular_code: "",
    txt_set_of: "",
    txt_no_of_rows: "",
    txt_no_of_columns: "",
    ddl_gender_codes: [],
    txt_age_from: "",
    ddl_age_from_stream: "Year(s)",
    txt_age_to: "",
    ddl_age_to_stream: "Year(s)",

    swt_status: true,
    txt_table_caption: "",
    tabular_header_id: null,
  };
  const formMethods = useForm<IFormdefaultValue>({
    defaultValues: initValues,
  });

  const {
    getValues,
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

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

  const { data: ageList } = useQuery({
    queryKey: ["ageKey"],
    queryFn: async () => {
      return await GetUomEP("AGE_STREAM");
    },
  });

  const {
    isLoading: isSetOfLoading,
    error: setOfError,
    data: setOfList,
    isFetching: issetOfFetching,
  } = useQuery({
    queryKey: ["setOfKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("TABULAR_SET_OF_ROW_COLUMN", true, 5, 1);
    },
  });
  const {
    data: formData,
    isError: isFormError,
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
  } = useQuery({
    queryKey: ["ComponentTabularFormDataKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_component_tabular_test_type");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues:
    | ITabularsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: ITabularsFormTabs = {};
    if (!isFormError && formData) {
      for (const [, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_tabular_test_type"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              let ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_tabular_test_type"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as ITabularsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as ITabularsFormTabs;
    }
  }, [formData]);
  const columns = segmentColValues?.tab_tabular_test_type?.columns;
  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "CAPTION": {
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
        case "CODE": {
          return columns?.txt_tabular_code?.column_visibility &&
            columns?.txt_tabular_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_tabular_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_tabular_code?.column_display_name_1,
                  columns?.txt_tabular_code?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SET_OF": {
          return columns?.txt_set_of?.column_visibility &&
            columns?.txt_set_of?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_set_of
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_set_of?.column_display_name_1,
                  columns?.txt_set_of?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TABLE_CAPTION": {
          return columns?.txt_table_caption?.column_visibility &&
            columns?.txt_table_caption?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_table_caption
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_table_caption?.column_display_name_1,
                  columns?.txt_table_caption?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "NO_OF_ROWS": {
          return columns?.txt_no_of_rows?.column_visibility &&
            columns?.txt_no_of_rows?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_no_of_rows
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_no_of_rows?.column_display_name_1,
                  columns?.txt_no_of_rows?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "NO_OF_COLUMNS": {
          return columns?.txt_no_of_columns?.column_visibility &&
            columns?.txt_no_of_columns?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_no_of_columns
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_no_of_columns?.column_display_name_1,
                  columns?.txt_no_of_columns?.column_not_null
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
        case "AGE_FROM": {
          return columns?.txt_age_from?.column_visibility &&
            columns?.txt_age_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_age_from
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_age_from?.column_display_name_1,
                  columns?.txt_age_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_FROM_STREAM": {
          return columns?.ddl_age_from_stream?.column_visibility &&
            columns?.ddl_age_from_stream?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_from_stream
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_from_stream?.column_display_name_1,
                  columns?.ddl_age_from_stream?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_TO": {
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
        case "AGE_TO_STREAM": {
          return columns?.ddl_age_to_stream?.column_visibility &&
            columns?.ddl_age_to_stream?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_to_stream
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_to_stream?.column_display_name_1,
                  columns?.ddl_age_to_stream?.column_not_null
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
        default:
          defaultReturn;
      }
    },
    [columns]
  );
  const rowWatch = watch("txt_no_of_rows");
  const colWatch = watch("txt_no_of_columns");
  const tabularRef = React.useRef<ITabularGridRef>(null);
  React.useEffect(() => {
    if (getTabularDataListByIndex) {
      reset({
        txt_caption: getTabularDataListByIndex.txt_caption,
        txt_tabular_code: getTabularDataListByIndex.txt_tabular_code,
        txt_set_of: getTabularDataListByIndex?.txt_set_of?.toString() ?? "",
        txt_no_of_rows: getTabularDataListByIndex.txt_no_of_rows,
        txt_no_of_columns: getTabularDataListByIndex.txt_no_of_columns,
        ddl_gender_codes: getTabularDataListByIndex.ddl_gender_codes?.split(
          ","
        ),
        txt_age_from: getTabularDataListByIndex.txt_age_from,
        ddl_age_from_stream: getTabularDataListByIndex.ddl_age_from_stream,
        txt_age_to: getTabularDataListByIndex.txt_age_to,
        ddl_age_to_stream: getTabularDataListByIndex.ddl_age_to_stream,

        swt_status: getTabularDataListByIndex.swt_status,
        txt_table_caption: getTabularDataListByIndex.txt_table_caption,
        tabular_header_id:
          getTabularDataListByIndex?.tabular_header_id ?? null,
      });
    }
  }, [
    props?.tabIndex,
    getTabularDataListByIndex?.txt_caption,
    props?.test_component_id,
  ]);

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
    console.log(
      "ttt",
      ageTo,
      Number(ageToStream),
      ageFrom,
      Number(ageFromStream),
      Number(ageTo) * Number(ageToStream) >
        Number(ageFrom) * Number(ageFromStream)
    );
    if (Number(ageTo) === 0) {
      vv;
      toast.error("invalid number in Age To");
      setFocus("txt_age_to");
      return false;
    } else if (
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
  const getTabularDataList = React.useMemo(
    () => componentMasterStore?.getTabularTypeDataList(),
    [componentMasterStore?.getTabularTypeDataList]
  );
  const convertToYears = (age: number, stream: string) => {
    if (stream === "Year(s)") return age;
    if (stream === "Month(s)") return age / 12;
    if (stream === "Days(s)") return age / 365;
    return 0;
  };
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params;
      let isValided = true;
      const newGenders = getValues("ddl_gender_codes");
      const newAgeFrom = parseInt(getValues("txt_age_from") ?? "");
      const newAgeTo = parseInt(getValues("txt_age_to") ?? "");
      const newAgeFromStream = getValues("ddl_age_from_stream");
      const newAgeToStream = getValues("ddl_age_to_stream");
      const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
      const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
      await handleSubmit(
        (param: IFormdefaultValue) => {
          const valid = ageValidation();
          if (valid === false) {
            isValided = false;
            return false;
          }
          const prevData = getTabularDataList?.toSpliced(
            Number(props?.tabIndex),
            1
          );
          const isOverlapping = prevData.some((data) => {
            const existingGender = data.ddl_gender_codes;
            const existingAgeFrom = parseInt(data.txt_age_from ?? "");
            const existingAgeTo = parseInt(data.txt_age_to ?? "");
            const existingAgeFromStream = data.ddl_age_from_stream;
            const existingAgeToStream = data.ddl_age_to_stream;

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
            isValided = false;
            toast.error("Same Gender and Age Group Existing!");
            setFocus("ddl_gender_codes");

            return;
          }
          isValided = true;
          params = param;
        },
        (param: FieldErrors<IFormdefaultValue>) => {
          isValided = false;
          params = param;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IFormdefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IFormdefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValided };
    },
  }));

  const onClickAway = async () => {
    console.log("clickaway", "success");
    const refData = (await tabularRef?.current?.getData()) as IGridField[];
    React.startTransition(async () => {
      const vValues = getValues();
      let vValue = {
        isValid: true,
        test_age_gender_segment_id: null,
        tabular_reference_id: uuidv4(),
        tabular_header_id:
          getTabularDataListByIndex?.tabular_header_id ?? null,
        test_component_id: Number(props?.test_component_id),
        txt_caption: vValues.txt_caption,
        txt_tabular_code: vValues.txt_tabular_code,
        txt_set_of: vValues.txt_set_of,
        txt_table_caption: vValues.txt_table_caption,
        txt_no_of_rows: vValues.txt_no_of_rows,
        txt_no_of_columns: vValues.txt_no_of_columns,
        ddl_gender_codes: vValues.ddl_gender_codes.toString(),
        txt_age_from: vValues.txt_age_from,
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        txt_age_to: vValues.txt_age_to,
        ddl_age_to_stream: vValues.ddl_age_to_stream,

        swt_status: vValues.swt_status,
        tabular_lines: refData,
      };

      await componentMasterStore?.updateTabularTypeDataList(
        props.tabIndex,
        vValue
      );
    });
  };

  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS}>
          {columns?.txt_caption?.column_visibility && (
            <Grid
              xs={12}
              sx={{ order: columns?.txt_caption?.column_sequence_no }}
            >
              <InputRF
                name={"txt_caption"}
                label={columns?.txt_caption?.column_display_name_1}
                placeholder={columns?.txt_caption?.column_place_holder ?? ""}
                title={columns?.txt_caption?.column_tool_tip ?? ""}
                rules={fieldValidations("CAPTION")}
                isRequired={columns?.txt_caption?.column_not_null}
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
                name={"ddl_gender_codes"}
                label={columns?.ddl_gender_codes?.column_display_name_1}
                variant="outlined"
                alignSelf="center"
                placeholder={columns?.ddl_gender_codes?.column_place_holder}
                title={columns?.ddl_gender_codes?.column_tool_tip}
                rules={fieldValidations("GENDER")}
                isRequired={columns?.ddl_gender_codes?.column_not_null}
                multiple
              >
                {!isGenderLoading && genderList?.data
                  ? genderList?.data.map((data: IGenderListType) => (
                      <Option
                        key={data.quick_code_value_id}
                        value={data?.code}
                      >
                        {data?.description}
                      </Option>
                    ))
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
                name={"txt_age_from"}
                label={columns?.txt_age_from?.column_display_name_1}
                placeholder={columns?.txt_age_from?.column_place_holder ?? ""}
                title={columns?.txt_age_from?.column_tool_tip ?? ""}
                tabIndex={columns?.txt_age_from?.column_sequence_no + 1}
                rules={fieldValidations("AGE_FROM")}
                isRequired={columns?.txt_age_from?.column_not_null}
                type="number"
                endDecorator={
                  <SelectRF
                    name={"ddl_age_from_stream"}
                    variant="outlined"
                    alignSelf="center"
                    title={columns?.ddl_age_from_stream?.column_tool_tip}
                    rules={fieldValidations("AGE_FROM_STREAM")}
                  >
                    {ageList?.data?.map(
                      (ageitem: {
                        uom_id: number | null | undefined;
                        uom_desc: string;
                        uom_code: string;
                        uom_display_name: string;
                      }) => (
                        <Option
                          key={ageitem?.uom_id}
                          value={ageitem?.uom_code}
                        >
                          {ageitem?.uom_display_name}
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
                name={"txt_age_to"}
                label={columns?.txt_age_to?.column_display_name_1}
                placeholder={columns?.txt_age_to?.column_place_holder ?? ""}
                title={columns?.txt_age_to?.column_tool_tip ?? ""}
                rules={fieldValidations("AGE_TO")}
                isRequired={columns?.txt_age_to?.column_not_null}
                type="number"
                endDecorator={
                  <SelectRF
                    name={"ddl_age_to_stream"}
                    variant="outlined"
                    alignSelf="center"
                    rules={fieldValidations("AGE_TO_STREAM")}
                  >
                    {ageList?.data?.map(
                      (ageitem: {
                        uom_id: number | string | null | undefined;
                        uom_desc: string | undefined;
                        uom_code: string;
                        uom_display_name: string;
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
          {columns?.txt_table_caption?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={8}
              sx={{ order: columns?.txt_table_caption?.column_sequence_no }}
            >
              <InputRF
                name={"txt_table_caption"}
                label={columns?.txt_table_caption?.column_display_name_1}
                placeholder={
                  columns?.txt_table_caption?.column_place_holder ?? ""
                }
                title={columns?.txt_table_caption?.column_tool_tip ?? ""}
                isRequired={columns?.txt_table_caption?.column_not_null}
                rules={fieldValidations("TABLE_CAPTION")}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_tabular_code?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_tabular_code?.column_sequence_no }}
            >
              <InputRF
                name={"txt_tabular_code"}
                title={columns?.txt_tabular_code?.column_tool_tip ?? ""}
                label={columns?.txt_tabular_code?.column_display_name_1}
                placeholder={
                  columns?.txt_tabular_code?.column_place_holder ?? ""
                }
                rules={fieldValidations("CODE")}
                isRequired={columns?.txt_tabular_code?.column_not_null}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_set_of?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={3}
              sx={{ order: columns?.txt_set_of?.column_sequence_no }}
            >
              <SelectRF
                name={"txt_set_of"}
                label={columns?.txt_set_of?.column_display_name_1}
                title={columns?.txt_set_of?.column_tool_tip ?? ""}
                placeholder={columns?.txt_set_of?.column_place_holder ?? ""}
                rules={fieldValidations("SET_OF")}
                isRequired={columns?.txt_set_of?.column_not_null}
              >
                {!isSetOfLoading && setOfList?.data
                  ? setOfList?.data.map((data: IGenderListType) => (
                      <Option
                        key={data.quick_code_value_id}
                        value={data?.value}
                      >
                        {data?.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_no_of_rows?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={3}
              sx={{ order: columns?.txt_no_of_rows?.column_sequence_no }}
            >
              <InputRF
                name={"txt_no_of_rows"}
                label={columns?.txt_no_of_rows?.column_display_name_1}
                placeholder={
                  columns?.txt_no_of_rows?.column_place_holder ?? ""
                }
                title={columns?.txt_no_of_rows?.column_tool_tip ?? ""}
                isRequired={columns?.txt_no_of_rows?.column_not_null}
                rules={fieldValidations("NO_OF_ROWS")}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_no_of_columns?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={3}
              sx={{ order: columns?.txt_no_of_columns?.column_sequence_no }}
            >
              <InputRF
                name={"txt_no_of_columns"}
                label={columns?.txt_no_of_columns?.column_display_name_1}
                placeholder={
                  columns?.txt_no_of_columns?.column_place_holder ?? ""
                }
                title={columns?.txt_no_of_columns?.column_tool_tip ?? ""}
                rules={fieldValidations("NO_OF_COLUMNS")}
                isRequired={columns?.txt_no_of_columns?.column_not_null}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={3}
              sx={{ order: columns?.swt_status?.column_sequence_no }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT sx={{ fontSize: "0.85rem" }}>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>

                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator={columns?.swt_status?.column_display_name_3}
                  endDecorator={columns?.swt_status?.column_display_name_2}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}

          {segmentColValues?.tab_grid_tabular_testtype?.tab_visibility &&
            Number(rowWatch) * Number(colWatch) > 0 && (
              <Grid
                xs={12}
                sx={{
                  order:
                    segmentColValues?.tab_grid_tabular_testtype
                      ?.tab_sequence_no,
                }}
              >
                <Dms_component_tabular_grid_test_type_seg
                  rowWatch={rowWatch}
                  colWatch={colWatch}
                  columns={segmentColValues.tab_grid_tabular_testtype.columns}
                  tabIndex={props?.tabIndex}
                  ref={tabularRef}
                  fontList={props?.fontList}
                  testComponentId={Number(props.test_component_id)}
                />
              </Grid>
            )}
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_component_tabular_test_type_seg);
Dms_component_tabular_test_type_seg.displayName =
  "Dms_component_tabular_test_type_seg";
