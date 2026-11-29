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
  Grid,
  Option,
  Tooltip,
  Typography,
} from "@mui/joy";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { IGenderListType, IInstructionform } from "./Idms_components_master";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import AddIcon from "@mui/icons-material/Add";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import Dms_numeric_text_vertical_sgm from "./dms_numeric_text_vertical_sgm";
import { iconSize_15px, iconSize_16px } from "@acutech_appearance/iconSize";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { useComponentMasterSection } from "./dms_component_master_store";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import ClickAwayListener from "react-click-away-listener";
import { v4 as uuidv4 } from "uuid";
import { IhorizontalRef, INumericText, IverticalRef } from "./INumeric_text";
import Dms_numeric_text_horizontal_sgm from "./dms_numeric_text_horizontal_sgm";

type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGEFROM"
  | "AGEFROMSELECT"
  | "AGETO"
  | "AGETOSELECT";

interface Iprop {
  tabIndex: number;
  specialInstruction: React.RefObject<IInstructionform>;
  test_component_id?: number;
}

const defaultValue: INumericText = {
  reference_id: uuidv4(),
  numerictext_header_id: null,
  txt_caption: "",
  swt_header: false,
  ddl_gender_codes: [],
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_age_from: "",
  txt_age_to: "",
  tgl_button_numeric_text: "horizontal",
};

const Dms_numeric_text_sgm = ({
  ref,
  ...props
}: Iprop & {
  ref: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const getNumericTextDataListByIndex = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList()[props.tabIndex],
    [componentMasterStore?.getNumericTextDataList, props.tabIndex]
  );
  const [moveToggle, setMoveToggle] = React.useState("");
  const [removeLocation, setRemoveLocation] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });
  const horizontalRef = React.useRef<IhorizontalRef>(null);
  const verticalDataRef = React.useRef<IverticalRef>(null);
  const formMethods = useForm<INumericText>({ defaultValues: defaultValue });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
  } = formMethods;

  const tgl_button = watch("tgl_button_numeric_text");
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeKey"],
    queryFn: async () => await GetUomEP("AGE_STREAM"),
  });

  const { data: genderList } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("gender", true, 5, 1),
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["NumericTextKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("numeric_text");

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
              (f_tabs.tab_internal_control_id as unknown) as "tab_numeric_text"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_numeric_text"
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

  const getNumericTextData = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList(),
    [componentMasterStore?.getNumericTextDataList]
  );
  React.useImperativeHandle(ref, () => ({
    getGender: async () => {
      let params;
      let isValidated = true;
      const newGenders = getValues("ddl_gender_codes");
      const newAgeFrom = parseInt(getValues("txt_age_from") ?? "");
      const newAgeTo = parseInt(getValues("txt_age_to") ?? "");
      const newAgeFromStream = getValues("ddl_age_from_stream");
      const newAgeToStream = getValues("ddl_age_to_stream");
      const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
      const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
      await handleSubmit(
        (param: INumericText) => {
          const valid = ageValidation();
          if (valid === false) {
            isValidated = false;
            return false;
          }
          const isOverlapping = getNumericTextData
            ?.toSpliced(Number(props?.tabIndex), 1)
            .some((data) => {
              const existingGender = data.ddl_gender_codes;
              const existingAgeFrom = parseInt(data?.txt_age_from ?? "");
              const existingAgeTo = parseInt(data?.txt_age_to ?? "");
              const existingAgeFromStream = data?.ddl_age_from_stream;
              const existingAgeToStream = data?.ddl_age_to_stream;
              const existingAgeFromInYears = convertToYears(
                existingAgeFrom,
                existingAgeFromStream as string
              );
              const existingAgeToInYears = convertToYears(
                existingAgeTo,
                existingAgeToStream as string
              );
              return (
                newGenders?.some((gender) =>
                  existingGender?.includes(gender)
                ) &&
                newAgeFromInYears <= existingAgeToInYears &&
                newAgeToInYears >= existingAgeFromInYears
              );
            });
          // if (isOverlapping) {
          //   isValidated = false;
          //   toast.error("Same Gender and Age Group Existing!");
          //   setFocus("ddl_gender_codes");

          //   return;
          // }
          isValidated = true;
          params = param;
        },
        (param: FieldErrors<INumericText>) => {
          isValidated = false;
          params = param;
          const fieldError = (Object.keys(param)[0] as unknown) as INumericText;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            INumericText
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated };
    },
  }));

  const add = () => {
    if (tgl_button === "horizontal") {
      horizontalRef?.current?.AddData();
    }
    if (tgl_button === "vertical") {
      verticalDataRef.current?.addAdditionField();
    }
  };

  let columns = segmentColValues?.tab_numeric_text?.columns;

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
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  const IsData = async (vtgl?: string) => {
    let data = false;
    if (vtgl === "horizontal") {
      let rowData = await horizontalRef?.current?.rowData();
      rowData?.map((item) => {
        if (item?.swt_investigation !== "") {
          data = true;
        }
        if (item?.swt_methodology !== "") {
          data = true;
        }
        if (item?.swt_postfix !== "") {
          data = true;
        }
        if (item?.swt_ref_range !== "") {
          data = true;
        }
        if (item?.swt_result !== "") {
          data = true;
        }
        if (item?.swt_sl !== "") {
          data = true;
        }
        if (item?.swt_uom !== "") {
          data = true;
        }
      });
    }

    return data;
  };

  const handleonRemove = async () => {
    const vtgl = getValues("tgl_button_numeric_text");

    if (vtgl === "horizontal") {
      setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 });
      if (moveToggle === "vertical") {
        setValue("tgl_button_numeric_text", "vertical");
      }
    }
    if (vtgl === "vertical") {
      setRemoveLocation({ ...removeLocation, isPopper: false, removeIndex: 0 });
      if (moveToggle === "horizontal") {
        setValue("tgl_button_numeric_text", "horizontal");
      }
    }
  };

  const toggleOnchange = async (
    e: React.MouseEvent<HTMLElement, MouseEvent>
  ) => {
    const vtgl = getValues("tgl_button_numeric_text");
    let confirmation = await IsData(vtgl);
    setMoveToggle((e.target as HTMLInputElement).value);
    if (confirmation) {
      if (vtgl === "horizontal") {
        if ((e.target as HTMLInputElement).value === "vertical") {
          setRemoveLocation({ ...removeLocation, isPopper: true });
        }
      }
      if (vtgl === "vertical") {
        if ((e.target as HTMLInputElement).value === "horizontal") {
          setRemoveLocation({ ...removeLocation, isPopper: true });
        }
      }
    } else {
      if (vtgl === "horizontal") {
        if ((e.target as HTMLInputElement).value === "vertical") {
          setValue("tgl_button_numeric_text", "vertical");
        }
      }
      if (vtgl === "vertical") {
        if ((e.target as HTMLInputElement).value === "horizontal") {
          setValue("tgl_button_numeric_text", "horizontal");
        }
      }
    }
  };

  React.useEffect(() => {
    // setFocus("txt_caption");
    if (getNumericTextDataListByIndex) {
      reset({
        reference_id: getNumericTextDataListByIndex.reference_id,
        numerictext_header_id:
          getNumericTextDataListByIndex?.numerictext_header_id ?? null,
        txt_caption: getNumericTextDataListByIndex.txt_caption,
        txt_age_from: getNumericTextDataListByIndex.txt_age_from,
        txt_age_to: getNumericTextDataListByIndex.txt_age_to,
        ddl_gender_codes: getNumericTextDataListByIndex?.ddl_gender_codes?.split(
          ","
        ),
        ddl_age_from_stream: getNumericTextDataListByIndex.ddl_age_from_stream,
        ddl_age_to_stream: getNumericTextDataListByIndex.ddl_age_to_stream,
        tgl_button_numeric_text:
          getNumericTextDataListByIndex.tgl_button_numeric_text,
      });
    }
  }, [
    props?.tabIndex,
    getNumericTextDataListByIndex?.txt_caption,
    props?.test_component_id,
  ]);

  const onClickAway = async () => {
    React.startTransition(async () => {
      const vValues: INumericText = getValues();
      const rowData = await horizontalRef?.current?.rowData();
      const vertical = await verticalDataRef?.current?.getData();
      const columnsData = await horizontalRef?.current?.columnsData();
      const vValue = {
        reference_id: vValues?.reference_id,
        numerictext_header_id: vValues?.numerictext_header_id ?? null,
        txt_caption: vValues.txt_caption,
        ddl_gender_codes: vValues.ddl_gender_codes.toString(),
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        ddl_age_to_stream: vValues.ddl_age_to_stream,
        txt_age_from: vValues.txt_age_from,
        txt_age_to: vValues.txt_age_to,
        tgl_button_numeric_text: vValues.tgl_button_numeric_text,
        horizontal_data: rowData,
        columnsData: columnsData,
        ...vertical,
      };
      componentMasterStore.updateNumericTextDetailsList(
        props?.tabIndex,
        vValue
      );
    });
  };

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
                            uom_display_name: string;
                          }) => (
                            <Option
                              key={ageitem.uom_id}
                              value={ageitem.uom_code}
                            >
                              {ageitem.uom_display_name}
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
                            uom_display_name: string;
                          }) => (
                            <Option
                              key={ageitem.uom_id}
                              value={ageitem.uom_code}
                            >
                              {ageitem.uom_display_name}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    }
                  />
                </Grid>
              )}
            </Grid>
          </Grid>
          <Grid xs={12}>
            <LayoutSet1
              toolbarSx={{ flexGrow: 1 }}
              titleContainerSx={{ display: "none" }}
              toolbar={
                <Box
                  about="toolbar_test_com"
                  sx={{
                    flexGrow: "1",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  {columns?.btn_horizontal?.column_visibility && (
                    <ToggleButtonGroupRF
                      ref={tgl_button ? refs.setReference : null}
                      name={"tgl_button_numeric_text"}
                      defaultValue={"horizontal"}
                      onChange={(e) => toggleOnchange(e)}
                    >
                      <Button
                        ref={
                          tgl_button === "horizontal" ? refs.setReference : null
                        }
                        value="horizontal"
                      >
                        {columns?.btn_horizontal?.column_display_name_1}
                      </Button>
                      <Button
                        value="vertical"
                        ref={
                          tgl_button === "vertical" ? refs.setReference : null
                        }
                      >
                        {columns?.btn_vertical?.column_display_name_1
                          ? columns?.btn_vertical?.column_display_name_1
                          : "Vertical"}
                      </Button>
                    </ToggleButtonGroupRF>
                  )}
                  {columns?.btn_add?.column_visibility && (
                    <Button size="sm" onClick={() => add()}>
                      <Tooltip title={columns?.btn_add?.column_tool_tip}>
                        <AddIcon sx={{ ...iconSize_16px }} />
                      </Tooltip>
                    </Button>
                  )}
                </Box>
              }
            >
              {/* applie floating ui */}

              {removeLocation.isPopper && (
                <FloatingFocusManager context={context} modal={false}>
                  <FloatingPortal root={document.body}>
                    <div
                      style={{ zIndex: 9999, ...floatingStyles }}
                      ref={refs.setFloating}
                      {...getFloatingProps()}
                    >
                      <Card
                        variant="soft"
                        color="primary"
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <FloatingArrow
                          fill="#c7dff7"
                          ref={arrowRef}
                          context={context}
                          width={ARROW_WIDTH}
                          height={ARROW_HEIGHT}
                        />
                        <CardContent orientation="vertical">
                          <CardContent>
                            <Typography level="body-sm">
                              {"Are you sure want to change?."}
                            </Typography>
                            <Typography level="body-sm">
                              {" Your data will  loss after change"}
                            </Typography>
                          </CardContent>
                        </CardContent>
                        <CardActions
                          sx={{ display: "flex", justifyContent: "flex-end" }}
                        >
                          <Button
                            size="sm"
                            onClick={() =>
                              setRemoveLocation({
                                ...removeLocation,
                                isPopper: false,
                                removeIndex: 0,
                              })
                            }
                            color="danger"
                            variant="soft"
                            startDecorator={
                              <CloseIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            No
                          </Button>
                          <Button
                            size="sm"
                            onClick={handleonRemove}
                            startDecorator={
                              <DoneIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            Yes
                          </Button>
                        </CardActions>
                      </Card>
                    </div>
                  </FloatingPortal>
                </FloatingFocusManager>
              )}

              {tgl_button === "vertical" && (
                <Grid container>
                  <Dms_numeric_text_vertical_sgm
                    tab_numeric_text={segmentColValues?.tab_numeric_text}
                    specialInstruction={props?.specialInstruction}
                    ref={verticalDataRef}
                    tabIndex={Number(props?.tabIndex)}
                  ></Dms_numeric_text_vertical_sgm>
                </Grid>
              )}

              {tgl_button === "horizontal" && (
                <Grid>
                  <Dms_numeric_text_horizontal_sgm
                    tab_numeric_text={segmentColValues?.tab_numeric_text}
                    ref={horizontalRef}
                    specialInstruction={props?.specialInstruction}
                    tabIndex={props.tabIndex}
                    header_reference_id={
                      getNumericTextDataListByIndex?.reference_id
                    }
                  />
                </Grid>
              )}
            </LayoutSet1>
          </Grid>
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  );
};

export default React.memo(Dms_numeric_text_sgm);
Dms_numeric_text_sgm.displayName = "Dms_numeric_text_sgm";
