import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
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
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  Grid,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AddIcon from "@mui/icons-material/Add";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import ClickAwayListener from "react-click-away-listener";
import {
  IGenderListType,
  IInstructionform,
  IVertical,
} from "../dms_component_master/Idms_components_master";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import Dms_component_master_ct_scan_text_box_segment from "./dms_component_master_ct_scan_text_box_segment";
import { RefObject } from "react";
import { IMasterCTScanFormTabs } from "./Idms_component_master_ct_scan_segment";

type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGEFROM"
  | "AGEFROMSELECT"
  | "AGETO"
  | "AGETOSELECT";

interface SubmitState {
  isPopper: boolean;
  submitIndex: number;
}

interface IcommonData {
  caption: string;
  ddl_gender: string[];
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
}
interface Iprop {
  handleTabChange: unknown;
  specialInstruction: RefObject<IInstructionform>;
  tabIndex: number;
  commonData: IcommonData;
}
export interface ICTScan {
  txt_caption: string;
  ddl_gender_codes: string[];
  ddl_age_from_stream: string;
  ddl_age_to_stream: string;
  txt_age_from: string;
  txt_age_to: string;
  ddl_result_type: string;
  swt_is_save_template: boolean;
  ck_free_text: string;
  swt_is_image_upload: boolean;
}
const defaultValue: ICTScan = {
  txt_caption: "",
  ddl_gender_codes: [],
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_age_from: "",
  txt_age_to: "",
  ddl_result_type: "FREETEXT",
  swt_is_save_template: true,
  ck_free_text: "",
  swt_is_image_upload: true,
};

const Dms_component_master_ct_scan_segment = ({
  ref,
  ...props
}: Iprop & {
  ref: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const getCtScanByIndex = React.useMemo(
    () => componentMasterStore?.getCtScan()[props.tabIndex],
    [componentMasterStore?.getCtScan, props.tabIndex]
  );
  const [submit, setSubmit] = React.useState<SubmitState>({
    isPopper: false,
    submitIndex: 0,
  });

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
    // reset(initValues); // Reset form to initial values
  };
  const vSpecial = componentMasterStore?.getSpecialInstructionDta()[
    props?.tabIndex
  ];
  const vTextBoxData = componentMasterStore?.getCtScan()[props?.tabIndex]
    ?.additionalFieldList;
  const handleOnChange = () => {
    const vValue = getValues();
    const vFreeText = {
      // swt_is_image_upload: vValue?.swt_is_image_upload,
      ck_free_text: vValue?.ck_free_text,
    };
    const vSpecialDataCheck = {
      swt_instruction: vSpecial?.swt_instruction,
      swt_print_on_report_normal: vSpecial?.swt_print_on_report_normal,
      swt_print_special_instruction_normal:
        vSpecial?.swt_print_special_instruction_normal,
      txt_description_normal: vSpecial?.txt_description_normal,
    };
    console.log("props?.specialInstruction", vSpecialDataCheck);
    const freeTextFieldsFilled = Object.keys(vFreeText).some((key) => {
      const value = vFreeText[key as keyof typeof vFreeText];
      return value !== "" && value !== null && value !== undefined;
    });
    const hasSpecialFieldsFilled = Object.keys(vSpecialDataCheck).some(
      (key) => {
        const value = vSpecialDataCheck[key as keyof typeof vSpecialDataCheck];
        return (
          value !== "" &&
          value !== null &&
          value !== undefined &&
          value !== false
        );
      }
    );
    const checkTextBoxData =
      vTextBoxData &&
      vTextBoxData.some((item) => {
        return item.value;
      });
    console.log("checkTextBoxData", freeTextFieldsFilled);
    if (freeTextFieldsFilled || hasSpecialFieldsFilled) {
      setSubmit({
        isPopper: true,
        submitIndex: 0,
      });
      return false;
    } else if (checkTextBoxData || hasSpecialFieldsFilled) {
      setSubmit({
        isPopper: true,
        submitIndex: 0,
      });
      return false;
    }
  };

  const formMethods = useForm<ICTScan>({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
  } = formMethods;
  const verticalDataRef = React.useRef<IVertical | undefined>(null);
  const ddl_result_type = watch("ddl_result_type");
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeKey"],
    queryFn: async () => await GetUomEP("AGE_STREAM"),
  });

  const { data: genderList } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("gender", true, 5, 1),
  });

  React.useEffect(() => {
    if (props?.commonData?.ddl_gender) {
      setValue("ddl_gender_codes", props?.commonData?.ddl_gender);
    }
    setValue("txt_caption", props?.commonData?.caption);
    setValue("txt_age_from", props?.commonData?.txt_age_from);
    setValue("txt_age_to", props?.commonData?.txt_age_to);
    setValue("ddl_age_to_stream", props?.commonData?.ddl_age_to_stream);
    setValue("ddl_age_from_stream", props?.commonData?.ddl_age_from_stream);
  }, [props?.commonData]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["CTScanMasterKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_component_master_ct_scan");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues:
    | IMasterCTScanFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IMasterCTScanFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_ct_scan"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_ct_scan"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IMasterCTScanFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IMasterCTScanFormTabs;
    }
  }, [formData]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async (valid: boolean) => {
        let verticalData = await verticalDataRef?.current?.getData();
        let tab_ct_scan = segmentColValues?.tab_ct_scan;

        let data = {
          ddl_result_type: ddl_result_type,
          verticalData: verticalData,
          tab_ct_scan: tab_ct_scan,
        };
        return data;
      },
      getGender: async () => {
        let isValidated = true;
        let ddl_gender_codes;
        let txt_caption;
        let txt_age_from;
        let txt_age_to;
        let ddl_age_to_stream;
        let ddl_age_from_stream;
        await handleSubmit(
          (param1: ICTScan) => {
            ddl_gender_codes = getValues("ddl_gender_codes");
            txt_age_from = getValues("txt_age_from");
            txt_age_to = getValues("txt_age_to");
            ddl_age_to_stream = getValues("ddl_age_to_stream");
            ddl_age_from_stream = getValues("ddl_age_from_stream");
          },

          (param: FieldErrors<ICTScan>) => {
            isValidated = false;
            const fieldError = (Object.keys(param)[0] as unknown) as ICTScan;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              ICTScan
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return {
          isValidated,
        };
      },
    }),
    [props?.handleTabChange]
  );
  const [btnLoading, setBtnLoading] = React.useState(false);
  const add = () => {
    if (ddl_result_type === "TEXTBOX") {
      setBtnLoading(true);
      verticalDataRef.current?.addAdditionField();
      setTimeout(() => {
        setBtnLoading(false);
      }, 100);
    }
  };

  let columns = segmentColValues?.tab_ct_scan?.columns;

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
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
        case "GENDER": {
          return columns?.ddl_gender_codes?.column_visibility &&
            columns?.ddl_gender_codes?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gender_codes
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_gender_codes?.column_display_name_1,
                  columns?.ddl_gender_codes?.column_not_null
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
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_age_from?.column_display_name_1,
                  columns?.txt_age_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGEFROMSELECT": {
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
        case "AGETOSELECT": {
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
      }
    },
    [columns]
  );

  React.useEffect(() => {
    if (getCtScanByIndex) {
      reset({
        txt_caption: getCtScanByIndex.txt_caption,
        txt_age_from: getCtScanByIndex.txt_age_from,
        txt_age_to: getCtScanByIndex.txt_age_to,
        ddl_gender_codes: getCtScanByIndex.ddl_gender_codes?.split(","),
        ddl_age_from_stream: getCtScanByIndex.ddl_age_from_stream,
        ddl_age_to_stream: getCtScanByIndex.ddl_age_to_stream,
        ddl_result_type: getCtScanByIndex.ddl_result_type,
        swt_is_save_template: getCtScanByIndex.swt_is_save_template,
        ck_free_text: getCtScanByIndex?.ck_free_text,
        swt_is_image_upload: getCtScanByIndex?.swt_is_image_upload,
      });
    }
  }, [props?.tabIndex]);

  const onClickAway = async () => {
    debugger;
    React.startTransition(async () => {
      const vValues: ICTScan = getValues();
      let vValue = {
        txt_caption: vValues.txt_caption,
        ddl_gender_codes: vValues.ddl_gender_codes?.join(","),
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        ddl_age_to_stream: vValues.ddl_age_to_stream,
        txt_age_from: vValues.txt_age_from,
        txt_age_to: vValues.txt_age_to,
        ddl_result_type: vValues.ddl_result_type,
        swt_is_save_template: vValues.swt_is_save_template,
        swt_is_image_upload: vValues?.swt_is_image_upload,
        ck_free_text: vValues?.ck_free_text,
      };
      componentMasterStore.updateCTScan(props?.tabIndex, vValue);
    });
  };
  const resultType = [{ value: "FREETEXT" }, { value: "TEXTBOX" }];

  const ddlAgeFromStreamWatch = watch("ddl_age_from_stream");
  const ddlAgeToStreamWatch = watch("ddl_age_to_stream");
  const txtAgeFromWatch = watch("txt_age_from");
  const txtAgeToWatch = watch("txt_age_to");

  const handleOnKeyDownAgeFrom = (e: {
    code: string;
    preventDefault: () => void;
  }) => {
    console.log("txtAgeFromWatch", e.code);
    if (
      ddlAgeFromStreamWatch === "Year(s)" &&
      txtAgeFromWatch.length >= 3 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 3 digit");
    }
    if (
      ddlAgeFromStreamWatch === "Month(s)" &&
      txtAgeFromWatch.length >= 4 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 4 digit");
    }
    if (
      ddlAgeFromStreamWatch === "Day(s)" &&
      txtAgeFromWatch.length >= 5 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 5 digit");
    }
  };
  const handleOnKeyDownAgeTo = (e: {
    code: string;
    preventDefault: () => void;
  }) => {
    if (
      ddlAgeToStreamWatch === "Year(s)" &&
      txtAgeToWatch.length >= 3 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 3 digit");
    }
    if (
      ddlAgeToStreamWatch === "Month(s)" &&
      txtAgeToWatch.length >= 4 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 4 digit");
    }
    if (
      ddlAgeToStreamWatch === "Day(s)" &&
      txtAgeToWatch.length >= 5 &&
      e.code !== "Backspace"
    ) {
      e.preventDefault();
      toast.error("Max length of Age From 5 digit");
    }
  };
  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <Grid container sx={{ ...containerSpacing2CSS }}>
          <Grid container xs={12}>
            <Grid container xs={12} sm={12} sx={{ ...containerSpacing2CSS }}>
              {columns?.txt_caption?.column_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  order={columns?.txt_caption?.column_sequence_no}
                >
                  <InputRF
                    name="txt_caption"
                    title={`${columns?.txt_caption?.column_tool_tip}`}
                    label={columns?.txt_caption?.column_display_name_1}
                    rules={fieldValidations("CAPTION")}
                    isRequired={columns?.txt_caption?.column_not_null}
                  />
                </Grid>
              )}
              {columns?.ddl_gender_codes?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={6}
                  lg={4}
                  order={columns?.ddl_gender_codes?.column_sequence_no}
                >
                  <SelectRF
                    name={"ddl_gender_codes"}
                    title={`${columns?.ddl_gender_codes?.column_tool_tip}`}
                    label={columns?.ddl_gender_codes?.column_display_name_1}
                    multiple
                    rules={fieldValidations("GENDER")}
                    isRequired={columns?.ddl_gender_codes?.column_not_null}
                  >
                    {genderList?.data?.map((data: IGenderListType) => (
                      <Option key={data.quick_code_value_id} value={data?.code}>
                        {data?.description}
                      </Option>
                    ))}
                  </SelectRF>
                </Grid>
              )}
              {columns?.txt_age_from?.column_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={6}
                  lg={4}
                  order={columns?.txt_age_from?.column_sequence_no}
                >
                  <InputRF
                    onKeyDown={handleOnKeyDownAgeFrom}
                    name={"txt_age_from"}
                    label={columns?.txt_age_from?.column_display_name_1}
                    rules={fieldValidations("AGEFROM")}
                    title={`${columns?.txt_age_from?.column_tool_tip}`}
                    isRequired={columns?.txt_age_from?.column_not_null}
                    type="number"
                    endDecorator={
                      <SelectRF
                        name={"ddl_age_from_stream"}
                        variant="outlined"
                        rules={fieldValidations("AGEFROMSELECT")}
                        title={
                          columns?.ddl_age_from_stream?.column_display_name_1
                        }
                        isRequired={
                          columns?.ddl_age_from_stream?.column_not_null
                        }
                      >
                        {ageList?.data?.map(
                          (ageitem: {
                            uom_id: number | string | null | undefined;
                            uom_desc: string | undefined;
                            uom_code: string;
                          }) => (
                            <Option
                              key={ageitem.uom_id}
                              value={ageitem.uom_code}
                            >
                              {ageitem.uom_desc}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    }
                  />
                </Grid>
              )}

              {columns?.txt_age_to?.column_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={6}
                  lg={4}
                  order={columns?.txt_age_to?.column_sequence_no}
                >
                  <InputRF
                    onKeyDown={handleOnKeyDownAgeTo}
                    name={"txt_age_to"}
                    label={columns?.txt_age_to?.column_display_name_1}
                    title={`${columns?.txt_age_to?.column_tool_tip}`}
                    type="number"
                    rules={fieldValidations("AGETO")}
                    isRequired={columns?.txt_age_to?.column_not_null}
                    endDecorator={
                      <SelectRF
                        name={"ddl_age_to_stream"}
                        variant="outlined"
                        title={
                          columns?.ddl_age_to_stream?.column_display_name_1
                        }
                        rules={fieldValidations("AGETOSELECT")}
                        isRequired={columns?.ddl_age_to_stream?.column_not_null}
                      >
                        {ageList?.data?.map(
                          (ageitem: {
                            uom_id: number | string | null | undefined;
                            uom_desc: string | undefined;
                            uom_code: string;
                          }) => (
                            <Option
                              key={ageitem.uom_id}
                              value={ageitem.uom_code}
                            >
                              {ageitem.uom_desc}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    }
                  />
                </Grid>
              )}
              {columns?.ddl_result_type?.column_visibility && (
                <Grid
                  sm={4}
                  xs={12}
                  md={4}
                  order={columns?.ddl_result_type?.column_sequence_no}
                  ref={refs.setReference}
                >
                  <SelectRF
                    name="ddl_result_type"
                    label={columns?.ddl_result_type?.column_display_name_1}
                    onChange={handleOnChange}
                    title={`${columns?.ddl_result_type?.column_tool_tip}`}
                    placement="top"
                  >
                    {resultType?.map((x, index) => (
                      <Option key={index} value={x?.value}>
                        {x?.value}
                      </Option>
                    ))}
                  </SelectRF>
                  {submit.isPopper && (
                    <FloatingFocusManager context={context} modal={false}>
                      {/* <FloatingPortal> */}
                      <div
                        style={{
                          zIndex: 99999999,
                          ...floatingStyles,
                          width: "250px",
                        }}
                        ref={refs.setFloating}
                        {...getFloatingProps()}
                      >
                        <FloatingArrow
                          ref={arrowRef}
                          context={context}
                          fill="#c7dff7"
                        />
                        <Card
                          variant="soft"
                          color="primary"
                          sx={{
                            width: "230px",
                            height: "130px",
                            zIndex: "9999999999",
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          <CardContent orientation="vertical">
                            <CardContent>
                              <Typography level="body-sm">{`If You Want To Change Result Type
                                                                First Clear ${ddl_result_type} Data`}</Typography>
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
                </Grid>
              )}
              {columns?.ddl_result_type?.column_visibility && (
                <Grid
                  xs={12}
                  sm={12}
                  md={6}
                  lg={4}
                  order={columns?.ddl_result_type?.column_sequence_no}
                >
                  <Stack
                    direction={"column"}
                    sx={{
                      display: "flex",
                    }}
                  >
                    <FormLabelAT>
                      {columns?.swt_is_save_template?.column_display_name_1}
                    </FormLabelAT>
                    <SwitchRF
                      sx={{ display: "flex", alignSelf: "start" }}
                      size="sm"
                      name="swt_is_save_template"
                    />
                  </Stack>
                </Grid>
              )}
            </Grid>
          </Grid>
          <Grid xs={12}>
            <LayoutSet1
              title={
                ddl_result_type && ddl_result_type === "FREETEXT"
                  ? "FREETEXT"
                  : "TEXTBOX"
              }
              toolbarSx={{ flexGrow: 1 }}
              // titleContainerSx={{ display: "none" }}
              toolbar={
                <Box
                  about="toolbar_test_com"
                  sx={{
                    flexGrow: "1",
                    display: "flex",
                    position: "relative",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {ddl_result_type === "FREETEXT" &&
                    columns?.swt_is_image_upload?.column_visibility && (
                      <Stack
                        gap={1}
                        direction={"row"}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          position: "absolute",
                          right: "5px",
                        }}
                      >
                        <FormLabelAT>
                          {columns?.swt_is_image_upload?.column_display_name_1}:
                        </FormLabelAT>
                        <SwitchRF
                          sx={{ display: "flex", alignSelf: "start" }}
                          size="sm"
                          name="swt_is_image_upload"
                        />
                      </Stack>
                    )}
                  {ddl_result_type === "TEXTBOX" &&
                    columns?.swt_is_image_upload_text_box
                      ?.column_visibility && (
                      <>
                        <Stack
                          gap={1}
                          direction={"row"}
                          sx={{
                            display: "flex",
                            position: "absolute",
                            right: "50px",
                          }}
                          order={
                            columns?.swt_is_image_upload_text_box
                              ?.column_sequence_no
                          }
                        >
                          <FormLabelAT>
                            {
                              columns?.swt_is_image_upload_text_box
                                ?.column_display_name_1
                            }
                            :
                          </FormLabelAT>
                          <SwitchRF
                            sx={{ display: "flex", alignSelf: "start" }}
                            size="sm"
                            name="swt_is_image_upload"
                          />
                        </Stack>
                        {columns?.btn_add?.column_visibility && (
                          <Button
                            size="sm"
                            onClick={() => add()}
                            sx={{ position: "absolute", right: "5px" }}
                            title={`${columns?.btn_add?.column_tool_tip}`}
                          >
                            {btnLoading ? (
                              <CircularProgress thickness={1} />
                            ) : (
                              <AddIcon sx={{ ...iconSize_16px }} />
                            )}
                          </Button>
                        )}
                      </>
                    )}
                </Box>
              }
            >
              {/* applie floating ui */}

              {ddl_result_type === "FREETEXT" && (
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.ck_free_text?.column_visibility && (
                    <Grid
                      md={12}
                      xs={12}
                      sm={12}
                      order={columns?.ck_free_text?.column_sequence_no}
                    >
                      <CKEditorClientRF
                        label=""
                        name="ck_free_text"
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                  {columns?.lbl_special_instruction?.column_visibility && (
                    <Grid
                      md={12}
                      xs={12}
                      sm={12}
                      order={
                        columns?.lbl_special_instruction?.column_sequence_no
                      }
                    >
                      <Dms_component_master_special_instruction_segment
                        tabIndex={props?.tabIndex}
                        showNormal={true}
                        showAbnormal={false}
                        ref={props?.specialInstruction}
                      ></Dms_component_master_special_instruction_segment>
                    </Grid>
                  )}
                </Grid>
              )}

              {ddl_result_type === "TEXTBOX" && (
                <Grid container>
                  <Dms_component_master_ct_scan_text_box_segment
                    tab_ct_scan={segmentColValues?.tab_ct_scan}
                    specialInstruction={props?.specialInstruction}
                    ref={verticalDataRef}
                    tabIndex={props?.tabIndex}
                  ></Dms_component_master_ct_scan_text_box_segment>
                </Grid>
              )}
            </LayoutSet1>
          </Grid>
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  );
};

export default React.memo(Dms_component_master_ct_scan_segment);
Dms_component_master_ct_scan_segment.displayName =
  "Dms_component_master_ct_scan_segment";
