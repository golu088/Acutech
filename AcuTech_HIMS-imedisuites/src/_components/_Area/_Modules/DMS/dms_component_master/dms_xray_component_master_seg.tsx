import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useQuery } from "@tanstack/react-query";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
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
  Tooltip,
  Typography,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AddIcon from "@mui/icons-material/Add";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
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
import ClickAwayListener from "react-click-away-listener";
import {
  IGenderListType,
  IInstructionform,
  INumericGroup,
} from "../dms_component_master/Idms_components_master";
import {
  IXray_MRI,
  useComponentMasterSection,
} from "../dms_component_master/dms_component_master_store";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import Dms_xray_textbox_component_master_seg from "./dms_xray_textbox_component_master_seg";
import { IMasterXRayFormTabs } from "./Idms_component_master_xray_segment";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGEFROM"
  | "AGEFROMSELECT"
  | "AGETO"
  | "AGETOSELECT";
export const Loader = () => (
  <Box
    sx={{
      display: "flex",
      flexGrow: 1,
      height: "500px",
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress variant="plain" size="md"></CircularProgress>
  </Box>
);
interface IcommonData {
  caption: string;
  ddl_gender: string[];
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
}
interface Iprop {
  testType: string;
  getData: (value: INumericGroup, indexTab: number, type: string) => void;
  tabIndex: number;
  handleTabChange: (
    event: React.SyntheticEvent | null,
    newValue: number | string | null
  ) => Promise<false | undefined>;
  commonData: IcommonData;
  specialInstruction: React.RefObject<IInstructionform>;
}
export interface IXray {
  txt_caption?: string;
  ddl_gender_codes?: string[];
  ddl_age_from_stream?: string;
  ddl_age_to_stream?: string;
  txt_age_from?: string;
  txt_age_to?: string;
  ddl_result_type?: string;
  isValidated?: boolean;
  swt_is_save_tamplate?: boolean;
  ck_free_text?: string;
  swt_is_image_upload?: boolean;
}
const defaultValue: IXray = {
  isValidated: false,
  txt_caption: "",
  ddl_gender_codes: [],
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_age_from: "",
  txt_age_to: "",
  ddl_result_type: "Free Text",
  swt_is_save_tamplate: true,
  swt_is_image_upload: false,
  ck_free_text: "",
};
interface IAdditionalFieldCom {
  field_number: number;
  code: string;
  value: string;
  label: string;
  seq_num: number;
}
export interface IDragSeqProperty {
  json_status?: number | null | undefined;
  json_sl?: number | null | undefined;
  json_specialInstruction?: number | null | undefined;
}
export interface INumericTextVertical {
  additionalFieldList: IAdditionalFieldCom[];
  ckEditor_sl: string;
  txt_status: string;
}
export interface IXrayRef {
  getData: (
    valid: boolean
  ) => {
    xrayTextbox: INumericTextVertical;
    sequence_no: IDragSeqProperty;
  };
  addAdditionField: () => void;
}
const Dms_component_master_xray_segment = ({
  ref,
  ...props
}: Iprop & {
  ref: React.RefObject<unknown>;
}) => {
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const componentMasterStore = useComponentMasterSection();
  const getXrayByIndex = React.useMemo(
    () => componentMasterStore?.getXRay()[Number(props.tabIndex)],
    [componentMasterStore?.getXRay, props.tabIndex]
  );
  const formMethods = useForm<IXray>({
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
  const xRayTextbox = React.useRef<IXrayRef | undefined>(null);
  const ddl_result_type = watch("ddl_result_type");
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeKey"],
    queryFn: async () => await GetUomEP("AGE_STREAM"),
  });

  const { data: genderList } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetQuickCodesEP(
        "gender",
        true,
        SessionUser?.org_id,
        SessionUser?.installation_id
      ),
  });
  React.useEffect(() => {
    if (props?.commonData?.ddl_gender) {
      // setValue("ddl_gender_codes", props?.commonData?.ddl_gender);
    }
    setValue("txt_caption", props?.commonData?.caption);
    setValue("txt_age_from", props?.commonData?.txt_age_from);
    setValue("txt_age_to", props?.commonData?.txt_age_to);
    setValue("ddl_age_to_stream", props?.commonData?.ddl_age_to_stream);
    setValue("ddl_age_from_stream", props?.commonData?.ddl_age_from_stream);
  }, [props?.commonData]);
  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: metaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["DischargeMetaDataUQH"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetMetaDataEP(
        "Disease",
        SessionUser?.org_id,
        SessionUser?.installation_id
      );
      return (res?.data as []).slice(0, 1000);
    },
  });
  const [btn_loading, setBtn_loading] = React.useState(false);
  const add = () => {
    if (ddl_result_type === "Text Box") {
      setBtn_loading(true);
      xRayTextbox.current?.addAdditionField();
      setTimeout(() => {
        setBtn_loading(false);
      }, 100);
    }
  };

  const [isPopperVisible, setIsPopperVisible] = React.useState(false);
  const [removeLocation, setRemoveLocation] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: removeLocation.isPopper,

    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),

      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const arrowX = middlewareData.arrow?.x ?? 0;
  const arrowY = middlewareData.arrow?.y ?? 0;
  const transformX = arrowX + ARROW_WIDTH / 2;
  const transformY = arrowY + ARROW_HEIGHT;
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const arrowEls = document.querySelectorAll("#floating-offset .arrow");
  const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  console.log("gendercode...", getXrayByIndex.ddl_gender_codes);
  React.useEffect(() => {
    if (getXrayByIndex) {
      reset({
        txt_caption: getXrayByIndex.txt_caption,
        txt_age_from: getXrayByIndex.txt_age_from,
        txt_age_to: getXrayByIndex.txt_age_to,
        ddl_gender_codes: getXrayByIndex.ddl_gender_codes?.split(","),
        ddl_age_from_stream: getXrayByIndex.ddl_age_from_stream,
        ddl_age_to_stream: getXrayByIndex.ddl_age_to_stream,
        ddl_result_type: getXrayByIndex.ddl_result_type,
        swt_is_save_tamplate: getXrayByIndex.swt_is_save_tamplate,
        ck_free_text: getXrayByIndex?.ck_free_text,
        swt_is_image_upload: getXrayByIndex?.swt_is_image_upload,
      });
    }
  }, [props?.tabIndex]);

  const onClickAway = async () => {
    React.startTransition(async () => {
      const vValues = getValues();
      let vValue = {
        txt_caption: vValues.txt_caption ?? "",
        ddl_gender_codes: vValues.ddl_gender_codes?.join(","),
        ddl_age_from_stream: vValues.ddl_age_from_stream ?? "",
        ddl_age_to_stream: vValues.ddl_age_to_stream ?? "",
        txt_age_from: vValues.txt_age_from ?? "",
        txt_age_to: vValues.txt_age_to ?? "",
        ddl_result_type: vValues.ddl_result_type,
        swt_is_save_tamplate: vValues.swt_is_save_tamplate,
        ck_free_text: vValues?.ck_free_text,
        swt_is_image_upload: Boolean(vValues?.swt_is_image_upload),
      };
      componentMasterStore.updateXRay(props?.tabIndex, vValue);
    });
  };
  const resultType = [{ value: "Free Text" }, { value: "Text Box" }];
  const vSpecial = componentMasterStore?.getSpecialInstructionDta()[
    props?.tabIndex
  ];
  const vTextBoxData = componentMasterStore?.getXRay()[props?.tabIndex]
    ?.additionalFieldList;
  const handleOnResultType = (value: string) => {
    const vValue = getValues();
    const vFreeText = {
      swt_is_image_upload: vValue?.swt_is_image_upload,
      ck_free_text: vValue?.ck_free_text,
    };
    const vSpecialDataCheck = {
      swt_instruction: vSpecial?.swt_instruction,
      swt_print_on_report_normal: vSpecial?.swt_print_on_report_normal,
      swt_print_special_instruction_normal:
        vSpecial?.swt_print_special_instruction_normal,
      txt_description_normal: vSpecial?.txt_description_normal,
    };

    const freeTextFieldsFilled = Object.keys(vFreeText).some((key) => {
      const value = vFreeText[key as keyof typeof vFreeText];
      return (
        value !== "" && value !== null && value !== undefined && value !== false
      );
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
    if (freeTextFieldsFilled || hasSpecialFieldsFilled) {
      setRemoveLocation({
        isPopper: true,
        removeIndex: 0,
      });
      return false;
    } else if (checkTextBoxData || hasSpecialFieldsFilled) {
      setRemoveLocation({
        isPopper: true,
        removeIndex: 0,
      });
      return false;
    }
  };

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["XRayMasterKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_component_master_xray");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const segmentColValues:
    | IMasterXRayFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IMasterXRayFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_xray"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_xray"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IMasterXRayFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IMasterXRayFormTabs;
    }
  }, [formData]);
  const handleClosePopper = () => {
    setRemoveLocation({
      isPopper: false,
      removeIndex: 0,
    });
  };
  let columns = segmentColValues?.tab_xray?.columns;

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

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param1;
        await handleSubmit(
          (param: IXray) => {
            param1 = {
              ddl_gender_codes: getValues("ddl_gender_codes"),
              txt_age_from: getValues("txt_age_from"),
              txt_age_to: getValues("txt_age_to"),
              ddl_age_to_stream: getValues("ddl_age_to_stream"),
              ddl_age_from_stream: getValues("ddl_age_from_stream"),
            };
          },

          (param: FieldErrors<IXray>) => {
            isValidated = false;
            const fieldError = (Object.keys(param)[0] as unknown) as IXray;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IXray
            >;
            toast.error(param[eProperty]?.message);
          }
        )();

        return {
          isValidated,
        };
      },
      clearAll: async () => {
        reset({ ...defaultValue });
      },
    }),
    [props?.handleTabChange]
  );
  React.use;
  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <Grid container sx={{ ...containerSpacing2CSS }}>
          <Grid container xs={12}>
            <Grid container xs={12} sm={12} sx={{ ...containerSpacing2CSS }}>
              {columns?.txt_caption?.column_visibility && (
                <Grid xs={12} sm={12}>
                  <InputRF
                    name="txt_caption"
                    label={columns?.txt_caption?.column_display_name_1}
                    rules={fieldValidations("CAPTION")}
                    isRequired={columns?.txt_caption?.column_not_null}
                  />
                </Grid>
              )}
              {columns?.ddl_gender_codes?.column_visibility && (
                <Grid xs={12} sm={6} md={6} lg={4}>
                  <SelectRF
                    name={"ddl_gender_codes"}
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
                <Grid xs={12} sm={12} md={6} lg={4}>
                  <InputRF
                    name={"txt_age_from"}
                    label={columns?.txt_age_from?.column_display_name_1}
                    rules={fieldValidations("AGEFROM")}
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
                <Grid xs={12} sm={12} md={6} lg={4}>
                  <InputRF
                    name={"txt_age_to"}
                    label={columns?.txt_age_to?.column_display_name_1}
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
                <Tooltip title={`Result Type`} placement="top">
                  <Grid sm={4} xs={12} md={4} ref={refs.setReference}>
                    <SelectRF
                      name="ddl_result_type"
                      label="Result Type"
                      onChange={handleOnResultType}
                    >
                      {resultType?.map((x, index) => (
                        <Option key={index} value={x?.value}>
                          {x?.value}
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                </Tooltip>
              )}

              {columns?.ddl_result_type?.column_visibility && (
                <Grid xs={12} sm={12} md={6} lg={4}>
                  <Stack
                    direction={"column"}
                    sx={{
                      display: "flex",
                    }}
                  >
                    <FormLabelAT> Is Save Tamplate</FormLabelAT>
                    <SwitchRF
                      sx={{ display: "flex", alignSelf: "start" }}
                      size="sm"
                      name="swt_is_save_tamplate"
                    />
                  </Stack>
                </Grid>
              )}
            </Grid>
          </Grid>
          <Grid xs={12}>
            <LayoutSet1
              title={
                ddl_result_type && ddl_result_type === "Free Text"
                  ? "Free Text"
                  : "Text Box"
              }
              toolbarSx={{ flexGrow: 1 }}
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
                  {ddl_result_type === "Free Text" &&
                    columns?.ddl_result_type?.column_visibility &&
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
                        <FormLabelAT>Is Image Upload:</FormLabelAT>
                        <SwitchRF
                          sx={{ display: "flex", alignSelf: "start" }}
                          size="sm"
                          name="swt_is_image_upload"
                        />
                      </Stack>
                    )}
                  {ddl_result_type === "Text Box" &&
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
                        >
                          <FormLabelAT>Is Image Upload:</FormLabelAT>
                          <SwitchRF
                            sx={{ display: "flex", alignSelf: "start" }}
                            size="sm"
                            name="swt_is_image_upload"
                          />
                        </Stack>
                        <Button
                          size="sm"
                          onClick={() => add()}
                          sx={{ position: "absolute", right: "5px" }}
                        >
                          <Tooltip title={columns?.btn_add?.column_tool_tip}>
                            {btn_loading ? (
                              <CircularProgress thickness={1} />
                            ) : (
                              <AddIcon sx={{ ...iconSize_16px }} />
                            )}
                          </Tooltip>
                        </Button>
                      </>
                    )}
                </Box>
              }
            >
              {removeLocation.isPopper && (
                <FloatingFocusManager context={context} modal={false}>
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
                        >
                          OK
                        </Button>
                      </CardActions>
                    </Card>
                  </div>
                </FloatingFocusManager>
              )}

              {ddl_result_type === "Free Text" && (
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.ck_free_text?.column_visibility && (
                    <Grid md={12} xs={12} sm={12}>
                      <CKEditorClientRF
                        label=""
                        name="ck_free_text"
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                  {columns?.lbl_special_instruction?.column_visibility && (
                    <Grid md={12} xs={12} sm={12}>
                      <Dms_component_master_special_instruction_segment
                        showNormal={true}
                        showAbnormal={false}
                        ref={props?.specialInstruction}
                        tabIndex={props?.tabIndex}
                        testType={props.testType}
                      ></Dms_component_master_special_instruction_segment>
                    </Grid>
                  )}
                </Grid>
              )}

              {ddl_result_type === "Text Box" && (
                <Grid container>
                  <Dms_xray_textbox_component_master_seg
                    tab_xray={segmentColValues?.tab_xray}
                    metaDataList={metaDataList as []}
                    specialInstruction={props?.specialInstruction}
                    tabIndex={props?.tabIndex}
                    ref={xRayTextbox}
                    testType={props.testType}
                  ></Dms_xray_textbox_component_master_seg>
                </Grid>
              )}
            </LayoutSet1>
          </Grid>
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  );
};

export default React.memo(Dms_component_master_xray_segment);
Dms_component_master_xray_segment.displayName =
  "Dms_component_master_xray_segment";
