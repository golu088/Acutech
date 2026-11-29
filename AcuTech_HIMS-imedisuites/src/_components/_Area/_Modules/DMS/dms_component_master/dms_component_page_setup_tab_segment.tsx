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
  IAdditionalDetailsData,
  IComPageSetupTab,
} from "./Idms_components_master";

import { Divider, Grid, Option, Stack } from "@mui/joy";

import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
interface IProps {
  handleOnChange: (
    event: React.SyntheticEvent | null,
    newValue: number | string | null
  ) => Promise<false | undefined>;
  segmentColValues: IComponentDetailsFormTabs | undefined;
  getAdditionalDetailsData: IAdditionalDetailsData[];
}
type AdditionalFieldType =
  | "PRINTINVESTIGATIONLAEBEL"
  | "UOMLABEL"
  | "CONSULTPATHOLOGI1LABEL"
  | "CONSULTPATHOLOGI2LABEL"
  | "PAGEBREACK"
  | "ICD10CODE"
  | "LABTECHNICIAN";
const Dms_component_page_setup_tab = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  let columns = props?.segmentColValues?.tab_component_page_setup?.columns;
  const initValues: IComPageSetupTab = {
    swt_print_investigation_name: false,
    txt_print_investigation_label:
      columns?.txt_print_investigation_label?.column_display_name_2 ?? "",
    swt_print_methodology_on_report: false,
    swt_print_uom_on_report: false,
    txt_uom_label: columns?.txt_uom_label?.column_display_name_2 ?? "",
    swt_print_reference_range: false,
    swt_consultant_pathologist_1: false,
    txt_consultant_pathologist_1_label: "",
    swt_consultant_pathologist_1_print_name: false,
    swt_consultant_pathologist_1_print_degree: false,
    swt_consultant_pathologist_1_print_signature: false,
    swt_consultant_pathologist_2: false,
    txt_consultant_pathologist_2_label: "",
    swt_consultant_pathologist_2_print_name: false,
    swt_consultant_pathologist_2_print_degree: false,
    swt_consultant_pathologist_2_print_signature: false,
    swt_lab_technician: false,
    txt_lab_technician_label: "",
    swt_lab_technician_print_name: false,
    swt_lab_technician_print_degree: false,
    swt_lab_technician_print_signature: false,
    ddl_page_break: "As Per Profile",
    swt_print_icd_10_code: false,
    swt_print_snomed_code: false,
  };
  const formMethods = useForm<IComPageSetupTab>({
    defaultValues: initValues,
    shouldFocusError: shouldFocusErrors,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const consulPatho1 = watch("swt_consultant_pathologist_1");
  const consulPatho2 = watch("swt_consultant_pathologist_2");
  const labTech = watch("swt_lab_technician");

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async (valid: boolean) => {
        let isValidated = true;
        let param = null;
        await handleSubmit(
          (param1: IComPageSetupTab) => {
            param = {
              swt_print_investigation_name: param1.swt_print_investigation_name,
              txt_print_investigation_label:
                param1.txt_print_investigation_label,
              swt_print_methodology_on_report:
                param1.swt_print_methodology_on_report,
              swt_print_uom_on_report: param1.swt_print_uom_on_report,
              txt_uom_label: param1.txt_uom_label,
              swt_print_reference_range: param1.swt_print_reference_range,
              swt_consultant_pathologist_1: param1.swt_consultant_pathologist_1,
              txt_consultant_pathologist_1_label:
                param1.txt_consultant_pathologist_1_label,
              swt_consultant_pathologist_1_print_name:
                param1.swt_consultant_pathologist_1_print_name,
              swt_consultant_pathologist_1_print_degree:
                param1.swt_consultant_pathologist_1_print_degree,
              swt_consultant_pathologist_1_print_signature:
                param1.swt_consultant_pathologist_1_print_signature,
              swt_consultant_pathologist_2: param1.swt_consultant_pathologist_2,
              txt_consultant_pathologist_2_label:
                param1.txt_consultant_pathologist_2_label,
              swt_consultant_pathologist_2_print_name:
                param1.swt_consultant_pathologist_2_print_name,
              swt_consultant_pathologist_2_print_degree:
                param1.swt_consultant_pathologist_2_print_degree,
              swt_consultant_pathologist_2_print_signature:
                param1.swt_consultant_pathologist_2_print_signature,
              swt_lab_technician: param1.swt_lab_technician,
              txt_lab_technician_label: param1.txt_lab_technician_label,
              swt_lab_technician_print_name:
                param1.swt_lab_technician_print_name,
              swt_lab_technician_print_degree:
                param1.swt_lab_technician_print_degree,
              swt_lab_technician_print_signature:
                param1.swt_lab_technician_print_signature,
              ddl_page_break: param1.ddl_page_break,
              swt_print_icd_10_code: param1.swt_print_icd_10_code,
              swt_print_snomed_code: param1.swt_print_snomed_code,
            };
          },
          (param2: FieldErrors<IComPageSetupTab>) => {
            setshouldFocusErrors(valid);
            isValidated = false;
            param = param2;
            if (valid) {
              const fieldError = (Object.keys(
                param2
              )[0] as unknown) as IComPageSetupTab;
              const eProperty = (fieldError as unknown) as keyof FieldErrors<
                IComPageSetupTab
              >;
              toast.error(param2[eProperty]?.message);
            }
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
    [props?.handleOnChange]
  );

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "PRINTINVESTIGATIONLAEBEL": {
          return columns?.txt_print_investigation_label?.column_visibility &&
            columns?.txt_print_investigation_label
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_print_investigation_label
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_print_investigation_label?.column_display_name_1,
                  columns?.txt_print_investigation_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "UOMLABEL": {
          return columns?.txt_uom_label?.column_visibility &&
            columns?.txt_uom_label?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_uom_label
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_uom_label?.column_display_name_1,
                  columns?.txt_uom_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CONSULTPATHOLOGI1LABEL": {
          return columns?.txt_consultant_pathologist_1_label
            ?.column_visibility &&
            columns?.txt_consultant_pathologist_1_label
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_consultant_pathologist_1_label
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_consultant_pathologist_1_label
                    ?.column_display_name_1,
                  columns?.txt_consultant_pathologist_1_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CONSULTPATHOLOGI2LABEL": {
          return columns?.txt_consultant_pathologist_2_label
            ?.column_visibility &&
            columns?.txt_consultant_pathologist_2_label
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_consultant_pathologist_2_label
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_consultant_pathologist_2_label
                    ?.column_display_name_1,
                  columns?.txt_consultant_pathologist_2_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LABTECHNICIAN": {
          return columns?.txt_lab_technician_label?.column_visibility &&
            columns?.txt_lab_technician_label?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_lab_technician_label
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_lab_technician_label?.column_display_name_1,
                  columns?.txt_lab_technician_label?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PAGEBREACK": {
          return columns?.ddl_page_break?.column_visibility &&
            columns?.ddl_page_break?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_page_break
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_page_break?.column_display_name_1,
                  columns?.ddl_page_break?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  const { data: getPageBreack } = useQuery({
    queryKey: ["getPageBreakKey"],
    queryFn: async () => {
      return GetQuickCodesEP("DMS_PAGE_BREAK", true, 5, 1);
    },
  });
  console.log("data...get", props.getAdditionalDetailsData);
  const pageBreak = getPageBreack?.data ?? [];
  React.useEffect(() => {
    const vData =
      props?.getAdditionalDetailsData && props?.getAdditionalDetailsData[0];
    if (vData) {
      reset({
        swt_print_investigation_name: vData?.swt_print_investigation_name,
        txt_print_investigation_label:
          vData?.txt_print_investigation_label ?? "",
        swt_print_methodology_on_report: vData?.swt_print_methodology_on_report,
        swt_print_uom_on_report: vData?.swt_print_uom_on_report,
        txt_uom_label: vData?.txt_uom_label ?? "",
        swt_print_reference_range: vData?.swt_print_reference_range,
        swt_consultant_pathologist_1: vData?.swt_consultant_pathologist_1,
        txt_consultant_pathologist_1_label:
          vData?.txt_consultant_pathologist_1_label ?? "",
        swt_consultant_pathologist_1_print_name:
          vData?.swt_consultant_pathologist_1_print_name,
        swt_consultant_pathologist_1_print_degree:
          vData?.swt_consultant_pathologist_1_print_degree,
        swt_consultant_pathologist_1_print_signature:
          vData?.swt_consultant_pathologist_1_print_signature,
        swt_consultant_pathologist_2: vData?.swt_consultant_pathologist_2,
        txt_consultant_pathologist_2_label:
          vData?.txt_consultant_pathologist_2_label ?? "",
        swt_consultant_pathologist_2_print_name:
          vData?.swt_consultant_pathologist_2_print_name,
        swt_consultant_pathologist_2_print_degree:
          vData?.swt_consultant_pathologist_2_print_degree,
        swt_consultant_pathologist_2_print_signature:
          vData?.swt_consultant_pathologist_1_print_signature,
        swt_lab_technician: vData?.swt_lab_technician,
        txt_lab_technician_label: vData?.txt_lab_technician_label ?? "",
        swt_lab_technician_print_name: vData?.swt_lab_technician_print_name,
        swt_lab_technician_print_degree: vData?.swt_lab_technician_print_degree,
        swt_lab_technician_print_signature:
          vData?.swt_lab_technician_print_signature,
        ddl_page_break: vData?.ddl_page_break ?? "",
        swt_print_icd_10_code: vData?.swt_print_icd_10_code,
        swt_print_snomed_code: vData?.swt_print_snomed_code,
      });
    }
  }, [props?.getAdditionalDetailsData]);

  // React.useEffect(() => {
  //   setValue("txt_print_investigation_label", columns?.txt_print_investigation_label?.column_display_name_2 ?? "")
  //   setValue("txt_uom_label", columns?.txt_uom_label?.column_display_name_2 ?? "")
  // }, [columns?.txt_print_investigation_label?.column_display_name_2, columns?.txt_uom_label?.column_display_name_2])
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.swt_print_investigation_name?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order:
                columns?.swt_print_investigation_name?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_investigation_name?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_investigation_name"
                startDecorator={
                  columns?.swt_print_investigation_name?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_investigation_name?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.txt_print_investigation_label?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order:
                columns?.txt_print_investigation_label?.column_sequence_no + 1,
            }}
          >
            <InputRF
              name={"txt_print_investigation_label"}
              rules={fieldValidations("PRINTINVESTIGATIONLAEBEL")}
              isRequired={
                columns?.txt_print_investigation_label?.column_not_null
              }
              title={
                columns?.txt_print_investigation_label?.column_tool_tip ?? ""
              }
              label={
                columns?.txt_print_investigation_label?.column_display_name_1
              }
              placeholder={
                columns?.txt_print_investigation_label?.column_place_holder
                  ? columns?.txt_print_investigation_label?.column_place_holder
                  : ""
              }
            ></InputRF>
          </Grid>
        )}
        {columns?.swt_print_methodlogy_on_report?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order:
                columns?.swt_print_methodlogy_on_report?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_methodlogy_on_report?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_methodology_on_report"
                startDecorator={
                  columns?.swt_print_methodlogy_on_report?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_methodlogy_on_report?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.swt_print_uom_on_report?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order: columns?.swt_print_uom_on_report?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_uom_on_report?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_uom_on_report"
                startDecorator={
                  columns?.swt_print_uom_on_report?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_uom_on_report?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.txt_uom_label?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{ order: columns?.txt_uom_label?.column_sequence_no + 1 }}
          >
            <InputRF
              name={"txt_uom_label"}
              rules={fieldValidations("UOMLABEL")}
              isRequired={columns?.txt_uom_label?.column_not_null}
              title={columns?.txt_uom_label?.column_tool_tip ?? ""}
              label={columns?.txt_uom_label?.column_display_name_1}
              placeholder={
                columns?.txt_uom_label?.column_place_holder
                  ? columns?.txt_uom_label?.column_place_holder
                  : ""
              }
            ></InputRF>
          </Grid>
        )}
        {columns?.swt_print_reference_range?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order: columns?.swt_print_reference_range?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_reference_range?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_reference_range"
                startDecorator={
                  columns?.swt_print_reference_range?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_reference_range?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.swt_consultant_pathologist_1?.column_visibility && (
          <Grid
            xs={8}
            sm={8}
            md={4}
            marginTop={3}
            sx={{
              order:
                columns?.swt_consultant_pathologist_1?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_consultant_pathologist_1?.column_display_name_1}
              </FormLabelAT>
            </Stack>
          </Grid>
        )}
        {columns?.swt_consultant_pathologist_1?.column_visibility && (
          <Grid
            xs={4}
            sm={4}
            md={8}
            marginTop={3}
            sx={{
              order:
                columns?.swt_consultant_pathologist_1?.column_sequence_no + 1,
            }}
          >
            <SwitchRF
              sx={{
                display: "flex",
                justifyContent: "flex-start",
                flexDirection: "row",
              }}
              size="sm"
              name="swt_consultant_pathologist_1"
              startDecorator={
                columns?.swt_consultant_pathologist_1?.column_display_name_2
              }
              endDecorator={
                columns?.swt_consultant_pathologist_1?.column_display_name_2
              }
            ></SwitchRF>
          </Grid>
        )}
        {consulPatho1 && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            container
            spacing={1}
            sx={{
              order:
                columns?.txt_consultant_pathologist_1_label?.column_sequence_no,
            }}
          >
            {columns?.txt_consultant_pathologist_1_label?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order:
                    columns?.txt_consultant_pathologist_1_label
                      ?.column_sequence_no + 1,
                }}
              >
                <InputRF
                  name={"txt_consultant_pathologist_1_label"}
                  rules={fieldValidations("CONSULTPATHOLOGI1LABEL")}
                  isRequired={
                    columns?.txt_consultant_pathologist_1_label?.column_not_null
                  }
                  title={
                    columns?.txt_consultant_pathologist_1_label
                      ?.column_tool_tip ?? ""
                  }
                  label={
                    columns?.txt_consultant_pathologist_1_label
                      ?.column_display_name_1
                  }
                  placeholder={
                    columns?.txt_consultant_pathologist_1_label
                      ?.column_place_holder
                      ? columns?.txt_consultant_pathologist_1_label
                          ?.column_place_holder
                      : ""
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_1_print_name
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_1_print_name
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_1_print_name
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_1_print_name"
                    startDecorator={
                      columns?.swt_consultant_pathologist_1_print_name
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_1_print_name
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_1_print_degree
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_1_print_degree
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_1_print_degree
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_1_print_degree"
                    startDecorator={
                      columns?.swt_consultant_pathologist_1_print_degree
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_1_print_degree
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_1_print_signature
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_1_print_signature
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_1_print_signature
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_1_print_signature"
                    startDecorator={
                      columns?.swt_consultant_pathologist_1_print_signature
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_1_print_signature
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
          </Grid>
        )}
        {columns?.divider?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            sx={{
              order:
                columns?.swt_consultant_pathologist_1_print_signature
                  ?.column_sequence_no + 2,
            }}
          >
            <Divider orientation="horizontal" />
          </Grid>
        )}
        {columns?.swt_consultant_pathologist_2?.column_visibility && (
          <Grid
            xs={8}
            sm={8}
            md={4}
            marginTop={3}
            sx={{
              order:
                columns?.swt_consultant_pathologist_2?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_consultant_pathologist_2?.column_display_name_1}
              </FormLabelAT>
            </Stack>
          </Grid>
        )}
        {columns?.swt_consultant_pathologist_2?.column_visibility && (
          <Grid
            xs={4}
            sm={4}
            md={8}
            marginTop={3}
            sx={{
              order:
                columns?.swt_consultant_pathologist_2?.column_sequence_no + 1,
            }}
          >
            <SwitchRF
              sx={{
                display: "flex",
                justifyContent: "flex-start",
                flexDirection: "row",
              }}
              size="sm"
              name="swt_consultant_pathologist_2"
              startDecorator={
                columns?.swt_consultant_pathologist_2?.column_display_name_2
              }
              endDecorator={
                columns?.swt_consultant_pathologist_2?.column_display_name_3
              }
            ></SwitchRF>
          </Grid>
        )}

        {consulPatho2 && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            container
            spacing={1}
            sx={{
              order:
                columns?.txt_consultant_pathologist_2_label?.column_sequence_no,
            }}
          >
            {columns?.txt_consultant_pathologist_2_label?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order:
                    columns?.txt_consultant_pathologist_2_label
                      ?.column_sequence_no + 1,
                }}
              >
                <InputRF
                  name={"txt_consultant_pathologist_2_label"}
                  rules={fieldValidations("CONSULTPATHOLOGI2LABEL")}
                  isRequired={
                    columns?.txt_consultant_pathologist_2_label?.column_not_null
                  }
                  title={
                    columns?.txt_consultant_pathologist_2_label
                      ?.column_tool_tip ?? ""
                  }
                  label={
                    columns?.txt_consultant_pathologist_2_label
                      ?.column_display_name_1
                  }
                  placeholder={
                    columns?.txt_consultant_pathologist_2_label
                      ?.column_place_holder
                      ? columns?.txt_consultant_pathologist_2_label
                          ?.column_place_holder
                      : ""
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_2_print_name
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_2_print_name
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_2_print_name
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_2_print_name"
                    startDecorator={
                      columns?.swt_consultant_pathologist_2_print_name
                        ?.column_default_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_2_print_name
                        ?.column_default_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_2_print_degree
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_2_print_degree
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_2_print_degree
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_2_print_degree"
                    startDecorator={
                      columns?.swt_consultant_pathologist_2_print_degree
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_2_print_degree
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_consultant_pathologist_2_print_signature
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_consultant_pathologist_2_print_signature
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_consultant_pathologist_2_print_signature
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_consultant_pathologist_2_print_signature"
                    startDecorator={
                      columns?.swt_consultant_pathologist_2_print_signature
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_consultant_pathologist_2_print_signature
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
          </Grid>
        )}
        {columns?.divider?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            sx={{
              order: columns?.swt_lab_technician?.column_sequence_no,
            }}
          >
            <Divider orientation="horizontal" />
          </Grid>
        )}

        {columns?.swt_lab_technician?.column_visibility && (
          <Grid
            xs={8}
            sm={8}
            md={4}
            marginTop={3}
            sx={{
              order: columns?.swt_lab_technician?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_lab_technician?.column_display_name_1}
              </FormLabelAT>
            </Stack>
          </Grid>
        )}
        {columns?.swt_lab_technician?.column_visibility && (
          <Grid
            xs={4}
            sm={4}
            md={8}
            marginTop={3}
            sx={{
              order: columns?.swt_lab_technician?.column_sequence_no + 1,
            }}
          >
            <SwitchRF
              sx={{
                display: "flex",
                justifyContent: "flex-start",
                flexDirection: "row",
              }}
              size="sm"
              name="swt_lab_technician"
              startDecorator={
                columns?.swt_lab_technician?.column_display_name_2
              }
              endDecorator={columns?.swt_lab_technician?.column_display_name_3}
            ></SwitchRF>
          </Grid>
        )}
        {labTech && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            container
            spacing={1}
            sx={{
              order: columns?.txt_lab_technician_label?.column_sequence_no,
            }}
          >
            {columns?.txt_lab_technician_label?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={12}
                sx={{
                  order:
                    columns?.txt_lab_technician_label?.column_sequence_no + 1,
                }}
              >
                <InputRF
                  name={"txt_lab_technician_label"}
                  title={"Lab Technician label"}
                  rules={fieldValidations("LABTECHNICIAN")}
                  isRequired={
                    columns?.txt_lab_technician_label?.column_not_null
                  }
                  label={
                    columns?.txt_lab_technician_label?.column_display_name_1
                  }
                  placeholder={
                    columns?.txt_lab_technician_label?.column_place_holder
                      ? columns?.txt_lab_technician_label?.column_place_holder
                      : ""
                  }
                ></InputRF>
              </Grid>
            )}

            {columns?.swt_lab_technician_print_name?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_lab_technician_print_name?.column_sequence_no +
                    1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_lab_technician_print_name
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_lab_technician_print_name"
                    startDecorator={
                      columns?.swt_lab_technician_print_name
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_lab_technician_print_name
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_lab_technician_print_degree?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_lab_technician_print_degree
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_lab_technician_print_degree
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_lab_technician_print_degree"
                    startDecorator={
                      columns?.swt_lab_technician_print_degree
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_lab_technician_print_degree
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_lab_technician_print_signature?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4}
                sx={{
                  order:
                    columns?.swt_lab_technician_print_signature
                      ?.column_sequence_no + 1,
                }}
              >
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>
                    {
                      columns?.swt_lab_technician_print_signature
                        ?.column_display_name_1
                    }
                  </FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_lab_technician_print_signature"
                    startDecorator={
                      columns?.swt_lab_technician_print_signature
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_lab_technician_print_signature
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
          </Grid>
        )}
        {columns?.divider?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={12}
            marginBottom={3}
            sx={{
              order: columns?.ddl_page_break?.column_sequence_no,
            }}
          >
            <Divider orientation="horizontal" />
          </Grid>
        )}
        {columns?.ddl_page_break?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order: columns?.ddl_page_break?.column_sequence_no + 1,
            }}
          >
            <SelectRF
              name={"ddl_page_break"}
              defaultValue={pageBreak[1]?.value}
              rules={fieldValidations("PAGEBREACK")}
              isRequired={columns?.ddl_page_break?.column_not_null}
              title={"Page Break"}
              label={columns?.ddl_page_break?.column_display_name_1}
              placeholder={columns?.ddl_page_break?.column_place_holder}
            >
              {pageBreak?.map(
                (item: {
                  quick_code_value_id: number;
                  description: string;
                  code: string;
                }) => (
                  <Option key={item?.quick_code_value_id} value={item?.code}>
                    {item?.description}
                  </Option>
                )
              )}
            </SelectRF>
          </Grid>
        )}
        {columns?.swt_print_icd_10_code?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order: columns?.swt_print_icd_10_code?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_icd_10_code?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_icd_10_code"
                startDecorator={
                  columns?.swt_print_icd_10_code?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_icd_10_code?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
        {columns?.swt_print_snomed_code?.column_visibility && (
          <Grid
            xs={12}
            sm={12}
            md={4}
            sx={{
              order: columns?.swt_print_snomed_code?.column_sequence_no + 1,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_print_snomed_code?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_print_snomed_code"
                startDecorator={
                  columns?.swt_print_snomed_code?.column_display_name_2
                }
                endDecorator={
                  columns?.swt_print_snomed_code?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_component_page_setup_tab);
Dms_component_page_setup_tab.displayName = "Dms_component_page_setup_tab";
