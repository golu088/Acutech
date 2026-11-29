"use client";
import React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { AutocompleteOption, Grid, Option, Stack } from "@mui/joy";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { toast } from "react-toastify";
import {
  IApiListType,
  IFormData,
  IFormdefaultValue,
  IGenderListType,
  ITabularComponentsFormTabsDetails,
  Itype,
} from "./Idms_test_components_tabular_section";
import * as allVs from "@acutech_utils/validationSchema";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

interface IProps {
  previewTableCallback: (
    noOfRows: number,
    noOfColumn: number,
    tableCaption: string
  ) => void;
  tab_tabular_details: ITabularComponentsFormTabsDetails | undefined;
  formData: IFormData;
  isFormLoading: boolean;
}
type AdditionalFieldType =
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
const Dms_test_components_tabular_form = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_tabular_details = props?.tab_tabular_details;
  const columns = props?.tab_tabular_details?.columns;
  const formData = props?.formData;

  const initValues: IFormdefaultValue = {
    txt_tabular_code: "",
    txt_set_of: "",
    txt_no_of_rows: "",
    txt_no_of_columns: "",
    ddl_gender_codes: [],
    txt_age_from: "",
    ddl_age_from_stream: "Year(s)",
    txt_age_to: "",
    ddl_age_to_stream: "Year(s)",
    atc_test_component_id: null,
    swt_status: true,
    txt_table_caption: "",
    txt_comment: "",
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
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useEffect(() => {
    if (formData) {
      setValue("txt_tabular_code", formData.tabular_code);
      setValue("ddl_gender_codes", formData.gender_codes?.split(", ") ?? []);
      setValue("txt_table_caption", formData.table_caption ?? "");
      setValue("atc_test_component_id", {
        test_component_id: Number(formData?.test_component_id),
        test_component_code: "",
        test_component_print_name: formData?.test_component_print_name,
      });
      setValue("txt_set_of", formData.set_of.toString() ?? "");
      setValue("txt_age_to", formData.age_to ?? "");
      setValue("ddl_age_to_stream", formData.age_to_stream ?? "");
      setValue("txt_age_from", formData.age_from ?? "");
      setValue("ddl_age_from_stream", formData.age_from_stream ?? "");
      setValue("txt_no_of_columns", formData.no_of_columns ?? "");
      setValue("txt_no_of_rows", formData.no_of_rows ?? "");
      setValue("swt_status", formData.status);
      setValue("txt_comment", formData.comment ?? "");
      clearErrors();
    }
  }, [formData]);
  const noOfRows = watch("txt_no_of_rows");
  const noOfColumns = watch("txt_no_of_columns");
  const tableCaption = watch("txt_table_caption");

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
  console.log("9999", setOfList);
  React.useEffect(() => {
    props.previewTableCallback(
      !noOfRows || noOfRows === "" ? 0 : Number(noOfRows),
      !noOfColumns || noOfColumns === "" ? 0 : Number(noOfColumns),
      tableCaption
    );
  }, [noOfRows, noOfColumns, tableCaption]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param = {};
        await handleSubmit(
          (param1: IFormdefaultValue) => {
            const valid = ageValidation();
            if (valid === false) {
              isValidated = false;
              return false;
            }
            const val = rowValidation();
            console.log("eee", val);
            if (val === false) {
              isValidated = false;
              return false;
            }
            const vallid = columnValidation();
            if (vallid === false) {
              isValidated = false;
              return false;
            }
            param = {
              tabular_code: param1?.txt_tabular_code,
              set_of: param1?.txt_set_of,
              table_caption: param1?.txt_table_caption,
              no_of_rows: param1?.txt_no_of_rows,
              no_of_columns: param1?.txt_no_of_columns,
              gender_codes: param1?.ddl_gender_codes.toString(),
              age_from: param1?.txt_age_from,
              age_from_stream: param1?.ddl_age_from_stream,
              comment: param1?.txt_comment,
              age_to: param1?.txt_age_to,
              age_to_stream: param1?.ddl_age_to_stream,
              status: param1?.swt_status,
              test_component_id: getValues("atc_test_component_id")
                ?.test_component_id,
            };
          },
          (param2: FieldErrors<IFormdefaultValue>) => {
            isValidated = false;
            param = param2;
            const fieldError = (Object.keys(
              param2
            )[0] as unknown) as IFormdefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IFormdefaultValue
            >;
            toast.error(param2[eProperty]?.message);
          }
        )();
        return { isValidated, param };
      },
      crearAll: async (isAllClear = false) => {
        if (isAllClear) {
          reset(initValues);
        } else {
          reset();
        }
      },
    }),
    []
  );

  const rowValidation = () => {
    const rowNo = watch("txt_no_of_rows");
    let qq = true;
    if (Number(rowNo) <= 50) {
      qq = false;
      return true;
    } else {
      qq;
      toast.error("No Of Rows can't be greater then 50");
      return false;
    }
  };
  const columnValidation = () => {
    let aa = true;
    const columnNo = watch("txt_no_of_columns");
    if (Number(columnNo) <= 5) {
      aa = false;
      return true;
    } else {
      aa;
      toast.error("No Of Columns can't be greater then 5");
      return false;
    }
  };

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
    if (Number(ageTo) === 0 || Number(ageFrom) === 0) {
      vv;
      toast.error("invalid number in Age From/Age To");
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
      return false;
    }
  };
  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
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
        case "COMMENT": {
          return columns?.txt_comment?.column_visibility &&
            columns?.txt_comment?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_comment
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_comment?.column_display_name_1,
                  columns?.txt_comment?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TEST_COMPONENTS": {
          return columns?.atc_test_component_id?.column_visibility &&
            columns?.atc_test_component_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_test_component_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.atc_test_component_id?.column_display_name_1,
                  columns?.atc_test_component_id?.column_not_null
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
  // throw new Error('Oh no! Something went wrong.', {
  //     cause: "www",

  // })
  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_tabular_details?.tab_display_name_1}
        subtitle={tab_tabular_details?.tab_display_name_2}
        isLoading={props.isFormLoading}
      >
        <Grid container sx={containerSpacing2CSS}>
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
                tabIndex={columns?.txt_tabular_code?.column_sequence_no + 1}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_set_of?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_set_of?.column_sequence_no }}
            >
              <SelectRF
                name={"txt_set_of"}
                label={columns?.txt_set_of?.column_display_name_1}
                title={columns?.txt_set_of?.column_tool_tip ?? ""}
                placeholder={columns?.txt_set_of?.column_place_holder ?? ""}
                rules={fieldValidations("SET_OF")}
                tabIndex={columns?.txt_set_of?.column_sequence_no + 1}
              >
                {!isSetOfLoading && setOfList?.data
                  ? setOfList?.data.map(
                      (data: IGenderListType, index: number) => (
                        <Option key={index} value={data?.value}>
                          {data?.value}
                        </Option>
                      )
                    )
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_table_caption?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{ order: columns?.txt_table_caption?.column_sequence_no }}
            >
              <InputRF
                name={"txt_table_caption"}
                label={columns?.txt_table_caption?.column_display_name_1}
                placeholder={
                  columns?.txt_table_caption?.column_place_holder ?? ""
                }
                title={columns?.txt_table_caption?.column_tool_tip ?? ""}
                rules={fieldValidations("TABLE_CAPTION")}
                tabIndex={columns?.txt_table_caption?.column_sequence_no + 1}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_no_of_rows?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.txt_no_of_rows?.column_sequence_no }}
            >
              <InputRF
                name={"txt_no_of_rows"}
                label={columns?.txt_no_of_rows?.column_display_name_1}
                placeholder={columns?.txt_no_of_rows?.column_place_holder ?? ""}
                title={columns?.txt_no_of_rows?.column_tool_tip ?? ""}
                rules={fieldValidations("NO_OF_ROWS")}
                type="number"
                tabIndex={columns?.txt_no_of_rows?.column_sequence_no + 1}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_no_of_columns?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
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
                type="number"
                tabIndex={columns?.txt_no_of_columns?.column_sequence_no + 1}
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
                multiple
                tabIndex={columns?.ddl_gender_codes?.column_sequence_no + 1}
              >
                {!isGenderLoading && genderList?.data
                  ? genderList?.data.map(
                      (data: IGenderListType, index: number) => (
                        <Option key={index} value={data?.value}>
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
                name={"txt_age_from"}
                label={columns?.txt_age_from?.column_display_name_1}
                placeholder={columns?.txt_age_from?.column_place_holder ?? ""}
                title={columns?.txt_age_from?.column_tool_tip ?? ""}
                tabIndex={columns?.txt_age_from?.column_sequence_no + 1}
                rules={fieldValidations("AGE_FROM")}
                type="number"
                endDecorator={
                  <SelectRF
                    name={"ddl_age_from_stream"}
                    variant="outlined"
                    alignSelf="center"
                    title={columns?.ddl_age_from_stream?.column_tool_tip}
                    rules={fieldValidations("AGE_FROM_STREAM")}
                    tabIndex={columns?.ddl_age_from_stream?.column_sequence_no}
                  >
                    {ageList?.data?.map(
                      (
                        ageitem: {
                          uom_id: number | null | undefined;
                          uom_desc: string;
                          uom_code: string;
                        },
                        index: number
                      ) => (
                        <Option key={index} value={ageitem?.uom_code}>
                          {ageitem?.uom_desc}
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
                tabIndex={columns?.txt_age_to?.column_sequence_no + 1}
                rules={fieldValidations("AGE_TO")}
                type="number"
                endDecorator={
                  <SelectRF
                    name={"ddl_age_to_stream"}
                    variant="outlined"
                    alignSelf="center"
                    rules={fieldValidations("AGE_TO_STREAM")}
                    tabIndex={columns?.ddl_age_to_stream?.column_sequence_no}
                  >
                    {ageList?.data?.map(
                      (
                        ageitem: {
                          uom_id: number | string | null | undefined;
                          uom_desc: string | undefined;
                          uom_code: string;
                        },
                        index: number
                      ) => (
                        <Option key={index} value={ageitem.uom_code}>
                          {ageitem.uom_desc}
                        </Option>
                      )
                    )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_comment?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{ order: columns?.txt_comment?.column_sequence_no }}
            >
              <TextAreaRF
                name={"txt_comment"}
                label={columns?.txt_comment?.column_display_name_1}
                placeholder={columns?.txt_comment?.column_place_holder ?? ""}
                title={columns?.txt_comment?.column_tool_tip ?? ""}
                rules={fieldValidations("COMMENT")}
                tabIndex={columns?.txt_comment?.column_sequence_no + 1}
              ></TextAreaRF>
            </Grid>
          )}
          {columns?.atc_test_component_id?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order: columns?.atc_test_component_id?.column_sequence_no,
              }}
            >
              <AutoCompleteRF<Itype>
                name={"atc_test_component_id"}
                label={columns?.atc_test_component_id?.column_display_name_1}
                tabIndex={
                  columns?.atc_test_component_id?.column_sequence_no + 1
                }
                rules={fieldValidations("TEST_COMPONENTS")}
                optionList={[]}
                apiFn={() => {
                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/DMS/dms_test_components/GetTestComponent?status=${"true"}&org_id=${5}&installation_id=${1}`;
                }}
                getOptionLabel={(option: Itype) =>
                  `${option?.test_component_print_name}`
                }
                isOptionEqualToValue={(option: Itype, value: Itype) =>
                  option?.test_component_print_name ===
                  value?.test_component_print_name
                }
                renderOption={(propss: Itype, option: Itype) => (
                  <AutocompleteOption
                    {...propss}
                    key={option?.test_component_id}
                  >
                    {option?.test_component_print_name}
                  </AutocompleteOption>
                )}
              ></AutoCompleteRF>
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid
              xs={4}
              sm={4}
              md={6}
              lg={5}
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
                  tabIndex={columns?.swt_status?.column_sequence_no + 1}
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator={columns?.swt_status?.column_display_name_3}
                  endDecorator={columns?.swt_status?.column_display_name_2}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Dms_test_components_tabular_form);
Dms_test_components_tabular_form.displayName =
  "Dms_test_components_tabular_form";
