"use client";
import React from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/joy";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { ISpecialIns } from "./Idms_components_master";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import * as allVs from "@acutech_utils/validationSchema";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import ClickAwayListener from "react-click-away-listener";
import { useComponentMasterSection } from "./dms_component_master_store";
type AdditionalFieldType =
  | "SPECIALINSTRUCTIONLABEL1"
  | "TEXTBOX1"
  | "TEXTBOX2"
  | "SPECIALINSTRUCTIONLABEL2";

interface IProps {
  multipleGroupSpecialIns?: {
    swt_is_special_instruction: boolean;
    txt_show_special_instruction_on_result: string;
    txt_special_instruction: string;
  };
  testType?: string;
  tabIndex?: number;
  numeric?: {
    swt_instruction: boolean;
    tgl_btn_note_type: string | string[] | null;
    swt_print_special_instruction_normal: boolean;
    swt_print_on_report_normal: boolean;
    swt_view_on_test_result_entry_normal: boolean;
    txt_special_instruction_label_normal: string;
    swt_print_special_instruction_abnormal: boolean;
    swt_print_on_report_abnormal: boolean;
    swt_view_on_test_result_entry_abnormal: boolean;
    txt_special_instruction_label_abnormal: string;
    txt_description_normal: string;
    txt_description_abnormal: string;
  };
  mSpecialInstruction?: {
    swt_instruction: boolean;
    tgl_btn_note_type: string | string[] | null;
    swt_print_special_instruction_normal: boolean;
    swt_print_on_report_normal: boolean;
    swt_view_on_test_result_entry_normal: boolean;
    txt_special_instruction_label_normal: string;
    swt_print_special_instruction_abnormal: boolean;
    swt_print_on_report_abnormal: boolean;
    swt_view_on_test_result_entry_abnormal: boolean;
    txt_special_instruction_label_abnormal: string;
    txt_description_normal: string;
    txt_description_abnormal: string;
  };
  showNormal?: boolean;
  showAbnormal?: boolean;
}
interface SubmitState {
  isPopper: boolean;
  submitIndex: number;
}
const initValues: ISpecialIns = {
  swt_instruction: false,
  tgl_btn_note_type: "textbox",
  swt_print_special_instruction_normal: false,
  swt_print_on_report_normal: false,
  swt_view_on_test_result_entry_normal: true,
  txt_special_instruction_label_normal: "Description",
  swt_print_special_instruction_abnormal: false,
  swt_print_on_report_abnormal: false,
  swt_view_on_test_result_entry_abnormal: true,
  txt_special_instruction_label_abnormal: "Description",
  txt_description_normal: "",
  txt_description_abnormal: "",
  swt_show_remarks: false,
  tgl_btn_note_type_remarks: "textbox",
  txt_remarks_label: "Remarks",
};
const Dms_component_master_special_instruction_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const InsData = React.useMemo(
    () =>
      componentMasterStore?.getSpecialInstructionDta()[Number(props.tabIndex)],
    [componentMasterStore?.getSpecialInstructionDta]
  );
  console.log("getNumericDetailsDataListByIndex---1", InsData);

  const [segmentProperties, setSegmentProperties] = React.useState<{
    isCkEditorLoaded: boolean;
  }>({
    isCkEditorLoaded: false,
  });

  const formMethods = useForm<ISpecialIns>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
  } = formMethods;
  const [submit, setSubmit] = React.useState<SubmitState>({
    isPopper: false,
    submitIndex: 0,
  });
  console.log(
    "props?.specialInstruction",
    componentMasterStore?.getSpecialInstructionDta()
  );
  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context } = useFloating({
    open: submit.isPopper,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", padding: 5 }),
      shift({ padding: 5 }),
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);
  const handleClosePopper = () => {
    setSubmit({
      isPopper: false,
      submitIndex: 0,
    });
  };
  const isInstruction = watch("swt_instruction");
  const toggle = watch("tgl_btn_note_type");
  const remarksToggle = watch("tgl_btn_note_type_remarks");
  console.log("remarksToggle", remarksToggle);

  let txtAr;
  let txtBx;
  let editr;
  if (toggle === "textbox" && isInstruction === true) {
    txtBx = true;
  } else if (toggle === "textarea" && isInstruction === true) {
    txtAr = true;
  } else if (toggle === "editor" && isInstruction === true) {
    editr = true;
  }
  const isRemarks = watch("swt_show_remarks");
  let RemarkstxtAr = false;
  let RemarktxtBx = false;
  let Remarkeditr = false;
  if (remarksToggle === "textbox" && isRemarks === true) {
    RemarkstxtAr = true;
  } else if (remarksToggle === "textarea" && isRemarks === true) {
    RemarktxtBx = true;
  } else if (remarksToggle === "editor" && isRemarks === true) {
    Remarkeditr = true;
  }
  console.log("remarksToggle", remarksToggle);

  const entryNormal = watch("swt_view_on_test_result_entry_normal");
  const entryAbnormal = watch("swt_view_on_test_result_entry_abnormal");
  const showNormal = watch("swt_print_special_instruction_normal");
  const showAbnormal = watch("swt_print_special_instruction_abnormal");
  const InstructionLabelNormal = watch("txt_special_instruction_label_normal");
  const InstructionLabelAbormal = watch(
    "txt_special_instruction_label_abnormal"
  );

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["InstructionDetailsFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("special_instruction");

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
              (f_tabs.tab_internal_control_id as unknown) as "tab_special_instruction"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_special_instruction"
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

  let columns = segmentColValues?.tab_special_instruction?.columns;
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param = null;
        await handleSubmit(
          (param1: ISpecialIns) => {
            param = {
              swt_show_remarks: param1?.swt_show_remarks,
              tgl_btn_note_type_remarks: param1?.tgl_btn_note_type_remarks,
              txt_remarks_label: param1?.txt_remarks_label,
              swt_instruction: param1?.swt_instruction,
              tgl_btn_note_type: param1?.tgl_btn_note_type,
              swt_print_special_instruction_normal:
                param1.swt_print_special_instruction_normal,
              swt_print_on_report_normal: param1.swt_print_on_report_normal,
              swt_view_on_test_result_entry_normal:
                param1.swt_view_on_test_result_entry_normal,
              txt_special_instruction_label_normal:
                param1.txt_special_instruction_label_normal,
              swt_print_special_instruction_abnormal:
                param1.swt_print_special_instruction_abnormal,
              swt_print_on_report_abnormal: param1.swt_print_on_report_abnormal,
              swt_view_on_test_result_entry_abnormal:
                param1.swt_view_on_test_result_entry_abnormal,
              txt_special_instruction_label_abnormal:
                param1.txt_special_instruction_label_abnormal,
              txt_description_normal: param1.txt_description_normal,
              txt_description_abnormal: param1.txt_description_abnormal,
            };
          },
          (param2: FieldErrors<ISpecialIns>) => {
            isValidated = false;
            param = param2;
            const fieldError = (Object.keys(
              param2
            )[0] as unknown) as ISpecialIns;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              ISpecialIns
            >;
            toast.error(param2[eProperty]?.message);
          }
        )();
        return { isValidated, param };
      },
      clearAll: async (isAllClear = false) => {
        if (isAllClear) {
          reset(initValues);
        } else {
          reset();
        }
      },
    }),
    []
  );

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "SPECIALINSTRUCTIONLABEL1": {
          return columns?.txt_special_instruction_label_normal
            ?.column_visibility &&
            columns?.txt_special_instruction_label_normal
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_special_instruction_label_normal
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_special_instruction_label_normal
                    ?.column_display_name_1,
                  columns?.txt_special_instruction_label_normal?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TEXTBOX1": {
          return columns?.txt_description_normal?.column_visibility &&
            columns?.txt_description_normal?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_description_normal
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.txt_description_normal?.column_display_name_1,
                  columns?.txt_description_normal?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SPECIALINSTRUCTIONLABEL2": {
          return columns?.txt_special_instruction_label_abnormal
            ?.column_visibility &&
            columns?.txt_special_instruction_label_abnormal
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_special_instruction_label_abnormal
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_special_instruction_label_abnormal
                    ?.column_display_name_1,
                  columns?.txt_special_instruction_label_abnormal
                    ?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TEXTBOX2": {
          return columns?.txt_description_abnormal?.column_visibility &&
            columns?.txt_description_abnormal?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_description_abnormal
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_description_abnormal?.column_display_name_1,
                  columns?.txt_description_abnormal?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  React.useEffect(() => {
    if (InsData) {
      reset({
        swt_instruction: InsData?.swt_instruction ?? false,
        tgl_btn_note_type: (InsData?.tgl_btn_note_type as string) ?? "textbox",
        swt_print_special_instruction_normal:
          InsData?.swt_print_special_instruction_normal ?? false,
        swt_print_on_report_normal:
          InsData?.swt_print_on_report_normal ?? false,
        swt_view_on_test_result_entry_normal:
          InsData?.swt_view_on_test_result_entry_normal ?? false,
        txt_special_instruction_label_normal:
          InsData?.txt_special_instruction_label_normal ?? "",
        swt_print_special_instruction_abnormal:
          InsData?.swt_print_special_instruction_abnormal ?? false,
        swt_print_on_report_abnormal:
          InsData?.swt_print_on_report_abnormal ?? false,
        swt_view_on_test_result_entry_abnormal:
          InsData?.swt_view_on_test_result_entry_abnormal ?? true,
        txt_special_instruction_label_abnormal:
          InsData?.txt_special_instruction_label_abnormal ?? "Description",
        txt_description_normal: InsData?.txt_description_normal ?? "",
        txt_description_abnormal: InsData?.txt_description_abnormal ?? "",
        swt_show_remarks: InsData?.swt_show_remarks ?? false,
        tgl_btn_note_type_remarks:
          (InsData?.tgl_btn_note_type_remarks as string) ?? "textbox",
        txt_remarks_label: InsData?.txt_remarks_label ?? "Remarks",
      });
    }
  }, [props?.tabIndex, InsData?.txt_remarks_label]);

  const onClickAway = async () => {
    React.startTransition(() => {
      const vValues: ISpecialIns = getValues();
      console.log("klklkllk", vValues);
      let vValue = {
        swt_instruction: vValues.swt_instruction,
        swt_print_on_report_abnormal: vValues.swt_print_on_report_abnormal,
        swt_print_on_report_normal: vValues.swt_print_on_report_normal,
        swt_print_special_instruction_abnormal:
          vValues.swt_print_special_instruction_abnormal,
        swt_print_special_instruction_normal:
          vValues.swt_print_special_instruction_normal,
        swt_view_on_test_result_entry_abnormal:
          vValues.swt_view_on_test_result_entry_abnormal,
        swt_view_on_test_result_entry_normal:
          vValues.swt_view_on_test_result_entry_normal,
        tgl_btn_note_type: vValues.tgl_btn_note_type,
        txt_description_abnormal: vValues.txt_description_abnormal,
        txt_description_normal: vValues.txt_description_normal,
        txt_special_instruction_label_abnormal:
          vValues.txt_special_instruction_label_abnormal,
        txt_special_instruction_label_normal:
          vValues.txt_special_instruction_label_normal,
        swt_show_remarks: vValues?.swt_show_remarks,
        tgl_btn_note_type_remarks: vValues?.tgl_btn_note_type_remarks,
        txt_remarks_label: vValues?.txt_remarks_label,
      };
      console.log("vValues", vValues, props.tabIndex);
      componentMasterStore.updateSpecialInstructionDataList(
        Number(props.tabIndex),
        vValue
      );
    });
  };
  const watchDescNor = watch("txt_description_normal");
  const watchdescAb = watch("txt_description_abnormal");
  const watchLabelNor = watch("txt_special_instruction_label_normal");
  const watchLabelAb = watch("txt_special_instruction_label_abnormal");

  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <LayoutSet2
          title={"Instruction & Remarks"}
          sx={{ backgroundColor: "white" }}
          expanded={true}
        >
          {segmentColValues?.tab_special_instruction?.tab_visibility && (
            <Grid container sx={containerSpacing2CSS}>
              <Grid xs={12} sm={12} md={6}>
                <Stack direction={"column"} display={"flex"}>
                  <FormLabelAT>{"Remarks"}</FormLabelAT>
                  <SwitchRF
                    sx={{ display: "flex", alignSelf: "start" }}
                    size="sm"
                    name="swt_show_remarks"
                    startDecorator={"Active"}
                    endDecorator={"Inactive"}
                  ></SwitchRF>
                </Stack>
              </Grid>
              {isRemarks && (
                <Grid xs={12} sm={12} md={6}>
                  <ToggleButtonGroupRF
                    name="tgl_btn_note_type_remarks"
                    color="primary"
                    variant="outlined"
                    value={remarksToggle}
                    onChange={(
                      event: React.MouseEvent<HTMLElement>,
                      newValue: string | string[] | null
                    ) => {
                      if (newValue !== null) {
                        setValue("tgl_btn_note_type_remarks", newValue);
                      }
                    }}
                  >
                    <Button value="textbox">Textbox</Button>
                    <Button value="textarea">Textarea</Button>
                    <Button value="editor">Editor</Button>
                  </ToggleButtonGroupRF>
                </Grid>
              )}
              <Grid xs={12} sm={12} md={12}>
                <InputRF
                  name={"txt_remarks_label"}
                  label={"Remarks Label"}
                  title={"Remarks Label"}
                  disabled={isRemarks ? false : true}
                ></InputRF>
              </Grid>
              <Grid xs={12}>
                <Divider />
              </Grid>
              <Grid xs={12} sm={12} md={6}>
                {columns?.swt_instruction?.column_visibility && (
                  <Stack direction={"column"} display={"flex"}>
                    <FormLabelAT>
                      {columns?.swt_instruction?.column_display_name_1}
                    </FormLabelAT>
                    <SwitchRF
                      sx={{ display: "flex", alignSelf: "start" }}
                      size="sm"
                      name="swt_instruction"
                      startDecorator={
                        columns?.swt_instruction?.column_display_name_2
                      }
                      endDecorator={
                        columns?.swt_instruction?.column_display_name_3
                      }
                    ></SwitchRF>
                  </Stack>
                )}
              </Grid>
              {columns?.tgl_btn_toggle?.column_visibility && (
                <Grid xs={12} sm={12} md={6}>
                  {isInstruction && (
                    <ToggleButtonGroupRF
                      ref={toggle ? refs.setReference : null}
                      name="tgl_btn_note_type"
                      color="primary"
                      variant="outlined"
                      onChange={(
                        event: React.MouseEvent<HTMLElement>,
                        newValue: string | string[] | null
                      ) => {
                        console.log("eventnewValue", event, newValue);

                        if (watchdescAb || watchDescNor) {
                          setSubmit({
                            isPopper: true,
                            submitIndex: 0,
                          });
                          return false;
                        } else {
                          setValue("tgl_btn_note_type", newValue);
                        }
                      }}
                    >
                      <Button
                        value="textbox"
                        ref={toggle === "textbox" ? refs.setReference : null}
                      >
                        {columns?.tgl_btn_toggle?.column_display_name_1}
                      </Button>
                      <Button
                        value="textarea"
                        ref={toggle === "textarea" ? refs.setReference : null}
                      >
                        {columns?.tgl_btn_toggle?.column_display_name_2}
                      </Button>
                      <Button
                        value="editor"
                        ref={toggle === "editor" ? refs.setReference : null}
                      >
                        {columns?.tgl_btn_toggle?.column_display_name_3}
                      </Button>
                    </ToggleButtonGroupRF>
                  )}
                </Grid>
              )}

              {props.showNormal && (
                <Grid xs={12} sm={12} md={12}>
                  <Card>
                    {columns?.swt_print_special_instruction_normal
                      ?.column_visibility && (
                      <Stack direction={"row"} display={"flex"}>
                        <Grid xs={8} sm={10} md={10}>
                          <FormLabelAT>
                            {
                              columns?.swt_print_special_instruction_normal
                                ?.column_display_name_1
                            }
                          </FormLabelAT>
                        </Grid>
                        <Grid xs={4} sm={2} md={2}>
                          <SwitchRF
                            disabled={isInstruction ? false : true}
                            size="sm"
                            name="swt_print_special_instruction_normal"
                            startDecorator={
                              columns?.swt_print_special_instruction_normal
                                ?.column_display_name_2
                            }
                            endDecorator={
                              columns?.swt_print_special_instruction_normal
                                ?.column_display_name_3
                            }
                          ></SwitchRF>
                        </Grid>
                      </Stack>
                    )}

                    {showNormal && (
                      <Grid container>
                        <Grid xs={12} sm={12} md={4}>
                          <Stack direction={"column"} display={"flex"}>
                            <FormLabelAT>Print on Report</FormLabelAT>
                            <SwitchRF
                              sx={{ display: "flex", alignSelf: "start" }}
                              disabled={isInstruction ? false : true}
                              size="sm"
                              name="swt_print_on_report_normal"
                              startDecorator="Deactive"
                              endDecorator="Active"
                            ></SwitchRF>
                          </Stack>
                        </Grid>
                        <Grid xs={12} sm={12} md={4}>
                          <Stack direction={"column"} display={"flex"}>
                            <FormLabelAT>View On Test Result Entry</FormLabelAT>
                            <SwitchRF
                              disabled={isInstruction ? false : true}
                              sx={{ display: "flex", alignSelf: "start" }}
                              size="sm"
                              name="swt_view_on_test_result_entry_normal"
                              startDecorator="Deactive"
                              endDecorator="Active"
                            ></SwitchRF>
                          </Stack>
                        </Grid>
                        {columns?.txt_special_instruction_label_normal
                          ?.column_visibility && (
                          <Grid xs={12} sm={12} md={4}>
                            {entryNormal && (
                              <InputRF
                                rules={fieldValidations(
                                  "SPECIALINSTRUCTIONLABEL1"
                                )}
                                isRequired={
                                  columns?.txt_special_instruction_label_normal
                                    ?.column_not_null
                                }
                                name={"txt_special_instruction_label_normal"}
                                label={
                                  columns?.txt_special_instruction_label_normal
                                    ?.column_display_name_1
                                }
                                title={"Special Instruction Label [Normal]"}
                                disabled={isInstruction ? false : true}
                              ></InputRF>
                            )}
                          </Grid>
                        )}

                        {editr && columns?.ckEditor?.column_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <CKEditorClientRF
                              label={InstructionLabelNormal}
                              name="txt_description_normal"
                              items={[
                                "fontFamily",
                                "|",
                                "fontSize",
                                "|",
                                "bold",
                                "|",
                                "italic",
                                "|",
                                "removeFormat",
                              ]}
                            ></CKEditorClientRF>
                          </Grid>
                        )}
                        {txtAr &&
                          columns?.txt_description_normal
                            ?.column_visibility && (
                            <Grid xs={12} sm={12} md={12}>
                              <TextAreaRF
                                name={"txt_description_normal"}
                                rules={fieldValidations("TEXTBOX1")}
                                isRequired={
                                  columns?.txt_description_normal
                                    ?.column_not_null
                                }
                                minRows={4}
                                label={InstructionLabelNormal}
                              ></TextAreaRF>
                            </Grid>
                          )}
                        {txtBx &&
                          columns?.txt_description_normal
                            ?.column_visibility && (
                            <Grid xs={12} sm={12} md={12}>
                              <InputRF
                                rules={fieldValidations("TEXTBOX1")}
                                isRequired={
                                  columns?.txt_description_normal
                                    ?.column_not_null
                                }
                                name={"txt_description_normal"}
                                label={InstructionLabelNormal}
                              ></InputRF>
                            </Grid>
                          )}
                      </Grid>
                    )}
                  </Card>
                </Grid>
              )}
              {props.showAbnormal && (
                <Grid xs={12} sm={12} md={12}>
                  <Card>
                    {columns?.swt_print_special_instruction_abnormal
                      ?.column_visibility && (
                      <Stack direction={"row"} display={"flex"}>
                        <Grid xs={8} sm={10} md={10}>
                          <FormLabelAT>
                            {
                              columns?.swt_print_special_instruction_abnormal
                                ?.column_display_name_1
                            }
                          </FormLabelAT>
                        </Grid>
                        <Grid xs={4} sm={2} md={2}>
                          <SwitchRF
                            disabled={isInstruction ? false : true}
                            size="sm"
                            name="swt_print_special_instruction_abnormal"
                            startDecorator={
                              columns?.swt_print_special_instruction_abnormal
                                ?.column_display_name_2
                            }
                            endDecorator={
                              columns?.swt_print_special_instruction_abnormal
                                ?.column_display_name_3
                            }
                          ></SwitchRF>
                        </Grid>
                      </Stack>
                    )}

                    {showAbnormal && (
                      <Grid container>
                        {columns?.swt_print_on_report_abnormal
                          ?.column_visibility && (
                          <Grid xs={12} sm={12} md={4}>
                            <Stack direction={"column"} display={"flex"}>
                              <FormLabelAT>
                                {
                                  columns?.swt_print_on_report_abnormal
                                    ?.column_display_name_1
                                }
                              </FormLabelAT>
                              <SwitchRF
                                disabled={isInstruction ? false : true}
                                sx={{ display: "flex", alignSelf: "start" }}
                                size="sm"
                                name="swt_print_on_report_abnormal"
                                startDecorator={
                                  columns?.swt_print_on_report_abnormal
                                    ?.column_display_name_2
                                }
                                endDecorator={
                                  columns?.swt_print_on_report_abnormal
                                    ?.column_display_name_3
                                }
                              ></SwitchRF>
                            </Stack>
                          </Grid>
                        )}
                        {columns?.swt_view_on_test_result_entry_abnormal
                          ?.column_visibility && (
                          <Grid xs={12} sm={12} md={4}>
                            <Stack direction={"column"} display={"flex"}>
                              <FormLabelAT>
                                {
                                  columns
                                    ?.swt_view_on_test_result_entry_abnormal
                                    ?.column_display_name_1
                                }
                              </FormLabelAT>
                              <SwitchRF
                                disabled={isInstruction ? false : true}
                                sx={{ display: "flex", alignSelf: "start" }}
                                size="sm"
                                name="swt_view_on_test_result_entry_abnormal"
                                startDecorator={
                                  columns
                                    ?.swt_view_on_test_result_entry_abnormal
                                    ?.column_display_name_2
                                }
                                endDecorator={
                                  columns
                                    ?.swt_view_on_test_result_entry_abnormal
                                    ?.column_display_name_3
                                }
                              ></SwitchRF>
                            </Stack>
                          </Grid>
                        )}

                        <Grid xs={12} sm={12} md={4}>
                          {entryAbnormal &&
                            columns?.txt_special_instruction_label_abnormal
                              ?.column_visibility && (
                              <InputRF
                                rules={fieldValidations(
                                  "SPECIALINSTRUCTIONLABEL2"
                                )}
                                isRequired={
                                  columns
                                    ?.txt_special_instruction_label_abnormal
                                    ?.column_not_null
                                }
                                name={"txt_special_instruction_label_abnormal"}
                                label={"Special Instruction Label"}
                                title={"Special Instruction Label [Abnormal]"}
                                disabled={isInstruction ? false : true}
                              ></InputRF>
                            )}
                        </Grid>
                        {editr && columns?.ckEditor?.column_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <FormLabelAT>{InstructionLabelAbormal}</FormLabelAT>
                            <CKEditorClientRF
                              name={"txt_description_abnormal"}
                              items={[
                                "fontFamily",
                                "|",
                                "fontSize",
                                "|",
                                "bold",
                                "|",
                                "italic",
                                "|",
                                "removeFormat",
                              ]}
                            ></CKEditorClientRF>
                          </Grid>
                        )}
                        {txtAr && columns?.ckEditor?.column_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <TextAreaRF
                              rules={fieldValidations("TEXTBOX2")}
                              isRequired={
                                columns?.txt_description_abnormal
                                  ?.column_not_null
                              }
                              name={"txt_description_abnormal"}
                              minRows={4}
                              label={InstructionLabelAbormal}
                            ></TextAreaRF>
                          </Grid>
                        )}
                        {txtBx && columns?.ckEditor?.column_visibility && (
                          <Grid xs={12} sm={12} md={12}>
                            <InputRF
                              rules={fieldValidations("TEXTBOX2")}
                              isRequired={
                                columns?.txt_description_abnormal
                                  ?.column_not_null
                              }
                              name={"txt_description_abnormal"}
                              label={InstructionLabelAbormal}
                            ></InputRF>
                          </Grid>
                        )}
                      </Grid>
                    )}
                  </Card>
                </Grid>
              )}
            </Grid>
          )}
        </LayoutSet2>
        {submit.isPopper && (
          <FloatingFocusManager context={context} modal={false}>
            {/* <FloatingPortal> */}
            <div
              style={{ zIndex: 99999999, ...floatingStyles, width: "250px" }}
              ref={refs.setFloating}
              {...getFloatingProps()}
            >
              <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
              <Card
                variant="soft"
                color="primary"
                sx={{
                  width: "250px",
                  height: "130px",
                  zIndex: "999",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <CardContent orientation="vertical">
                  <CardContent>
                    <Typography level="body-sm">{`First Clear ${toggle} ${
                      watchDescNor && watchdescAb
                        ? ` ${watchDescNor === "" ? "" : watchLabelNor} and 
                    ${watchdescAb === "" ? "" : watchLabelAb}`
                        : ` ${watchDescNor === "" ? "" : watchLabelNor} 
                    ${watchdescAb === "" ? "" : watchLabelAb}`
                    } Data Then Change`}</Typography>
                  </CardContent>
                </CardContent>
                <CardActions
                  sx={{ display: "flex", justifyContent: "flex-end" }}
                >
                  <Button
                    size="sm"
                    onClick={handleClosePopper}
                    color="danger"
                    variant="soft"
                    // startDecorator={<CloseIcon fontSize="sm" />}
                  >
                    OK
                  </Button>
                </CardActions>
              </Card>
            </div>
          </FloatingFocusManager>
        )}
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_component_master_special_instruction_segment);
Dms_component_master_special_instruction_segment.displayName =
  "Dms_component_master_special_instruction_segment";
