"use client";
import {
  AutocompleteOption,
  Button,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Option,
  Stack,
} from "@mui/joy";
import * as React from "react";
import * as allVs from "@acutech_utils/validationSchema";
import InputRF from "@acutech_lib/InputRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import ClickAwayListener from "react-click-away-listener";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { IGenderListType } from "./Idms_components_master";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import Dms_echo_test_measurement_table_seg from "./dms_echo_test_measurement_table_seg";
import Dms_echo_test_value_table_seg from "./dms_echo_test_value_table_seg";
import Dms_echo_test_summary_table_seg from "./dms_echo_test_summary_table_seg";
import AddIcon from "@mui/icons-material/Add";
import Dms_component_test_echo_impression_popup_seg from "./dms_component_test_echo_impression_popup_seg";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";
import { useComponentMasterSection } from "./dms_component_master_store";
import { v4 as uuidv4 } from "uuid";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IDoctorIDS,
  IEchoComponentsFormTabs,
  IEchoTestType,
  IMeasureData,
  IMeasureTableRef,
  ISummaryData,
  ISummaryTableRef,
  IValueData,
  IValueTableRef,
} from "./IDms_test_type_echo";
import { toast } from "react-toastify";

const initValue: IEchoTestType = {
  reference_id: uuidv4(),
  txt_caption: "",
  ddl_age_to_stream: "",
  ddl_age_from_stream: "",
  ddl_gender_codes: [],
  txt_age_to: "",
  txt_age_from: "",
  atc_doctor_ids: [],
  ddl_impression: "",
  txt_pap: "",
  ck_impression: "",
};

interface IProps {
  tabIndex: number;
}
type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGE_TO"
  | "AGE_FROM"
  | "AGE_TO_STREAM"
  | "AGE_FROM_STREAM";

const Dms_component_master_echo_test_type_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const getEchoDataListByIndex = React.useMemo(
    () => componentMasterStore?.getEchoTypeDataList()[props?.tabIndex],
    [componentMasterStore?.getEchoTypeDataList]
  );

  const formMethods = useForm<IEchoTestType>({
    defaultValues: initValue,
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
    queryKey: ["echoAgeKey"],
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
    queryKey: ["echoGenderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("gender", true, 5, 1);
    },
  });

  const measureTableRef = React.useRef<IMeasureTableRef>(null);
  const valueTableRef = React.useRef<IValueTableRef>(null);
  const summaryTableRef = React.useRef<ISummaryTableRef>(null);

  React.useEffect(() => {
    if (getEchoDataListByIndex) {
      reset({
        reference_id: getEchoDataListByIndex.reference_id,
        ddl_age_from_stream: getEchoDataListByIndex?.ddl_age_from_stream,
        ddl_age_to_stream: getEchoDataListByIndex?.ddl_age_to_stream,
        txt_caption: getEchoDataListByIndex?.txt_caption,
        txt_age_to: getEchoDataListByIndex?.txt_age_to,
        txt_age_from: getEchoDataListByIndex?.txt_age_from,
        ddl_gender_codes: [...getEchoDataListByIndex?.ddl_gender_codes],
        ddl_impression: getEchoDataListByIndex?.ddl_impression,
        atc_doctor_ids: [...getEchoDataListByIndex?.atc_doctor_ids],
        txt_pap: getEchoDataListByIndex.txt_pap,
        ck_impression: getEchoDataListByIndex.ck_impression,
      });
    }
  }, [props?.tabIndex]);

  const [impressionModelOpen, setImpressionModelOpen] = React.useState<boolean>(
    false
  );

  const onClickAway = async () => {
    console.log("clickaway", "success");
    const measureData = (await measureTableRef?.current?.getData()) as IMeasureData;
    const valueData = (await valueTableRef?.current?.getData()) as IValueData;
    const summaryData = (await summaryTableRef?.current?.getData()) as ISummaryData;
    React.startTransition(async () => {
      const vValues = getValues();

      let vValue = {
        reference_id: vValues.reference_id,
        txt_caption: vValues.txt_caption,
        ddl_age_to_stream: vValues.ddl_age_to_stream,
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        ddl_gender_codes: vValues.ddl_gender_codes,
        txt_age_to: vValues.txt_age_to,
        txt_age_from: vValues.txt_age_from,
        atc_doctor_ids: vValues.atc_doctor_ids,
        ddl_impression: vValues.ddl_impression,
        txt_pap: vValues.txt_pap,
        ck_impression: vValues.ck_impression,

        swt_measurement_table_image_uploader:
          measureData?.swt_measurement_table_image_uploader,
        txt_no_of_rows_measurement_table:
          measureData?.txt_no_of_rows_measurement_table,
        txt_no_of_columns_measurement_table:
          measureData?.txt_no_of_columns_measurement_table,
        txt_table_caption_measurement_table:
          measureData?.txt_table_caption_measurement_table,
        txt_seq_no_measurement_table: measureData?.txt_seq_no_measurement_table,
        measurement_table: measureData?.measurement_table,

        swt_value_table_image_uploader:
          valueData?.swt_value_table_image_uploader,
        txt_table_caption_value_table: valueData?.txt_table_caption_value_table,
        txt_no_of_rows_value_table: valueData?.txt_no_of_rows_value_table,
        txt_no_of_columns_value_table: valueData?.txt_no_of_columns_value_table,
        txt_seq_no_value_table: valueData?.txt_seq_no_value_table,
        value_table: valueData?.value_table,

        swt_summary_table_image_uploader:
          summaryData?.swt_summary_table_image_uploader,
        txt_table_caption_summary_table:
          summaryData?.txt_table_caption_summary_table,
        txt_no_of_rows_summary_table: summaryData?.txt_no_of_rows_summary_table,
        txt_no_of_columns_summary_table:
          summaryData?.txt_no_of_columns_summary_table,
        txt_seq_no_summary_table: summaryData?.txt_seq_no_summary_table,
        summary_table: summaryData?.summary_table,
      };
      componentMasterStore.updateEchoTypeDataList(props.tabIndex, vValue);
    });
  };

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["ComponentDetailsEchoFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_component_master_test_type_echo");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  const { data: fontList } = useQuery({
    queryKey: ["fontstyleKey"],
    queryFn: async () => {
      let font = await GetQuickCodesEP("REPORT_FONT_STYLE", true, 5, 1);
      return font;
    },
  });

  const segmentColValues:
    | IEchoComponentsFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IEchoComponentsFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_dms_component_test_type_echo"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_dms_component_test_type_echo"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IEchoComponentsFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IEchoComponentsFormTabs;
    }
  }, [formData]);
  console.log("formData==1", formData);
  const impeRef = React.useRef(null);
  const ImpressionPopup = (
    <Grid container sx={{ ...containerSpacing1CSS }}>
      <Grid sm={12} xs={12} md={12}>
        <Dms_component_test_echo_impression_popup_seg
          ref={impeRef}
          columns={segmentColValues?.tab_echo_test_type_impression?.columns}
        />
      </Grid>
      {segmentColValues?.tab_echo_test_type_impression?.columns?.btn_close
        ?.column_visibility && (
        <Grid xs={6}>
          <Stack>
            <Button
              variant="soft"
              color="danger"
              onClick={() => setImpressionModelOpen(false)}
              startDecorator={<CloseIcon fontSize="small" />}
              title={
                segmentColValues?.tab_echo_test_type_impression?.columns
                  ?.btn_close?.column_tool_tip ?? ""
              }
            >
              {
                segmentColValues?.tab_echo_test_type_impression?.columns
                  ?.btn_close?.column_display_name_1
              }
            </Button>
          </Stack>
        </Grid>
      )}
      {segmentColValues?.tab_echo_test_type_impression?.columns?.btn_save
        ?.column_visibility && (
        <Grid xs={6}>
          <Stack>
            <Button
              startDecorator={<SaveIcon fontSize="small" />}
              //SaveIcon
              title={
                segmentColValues?.tab_echo_test_type_impression?.columns
                  ?.btn_save?.column_tool_tip ?? ""
              }
            >
              {
                segmentColValues?.tab_echo_test_type_impression?.columns
                  ?.btn_save?.column_display_name_1
              }
            </Button>
          </Stack>
        </Grid>
      )}
    </Grid>
  );
  const columns = segmentColValues?.tab_dms_component_test_type_echo?.columns;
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

        case "GENDER": {
          return columns?.ddl_gender?.column_visibility &&
            columns?.ddl_gender?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gender
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gender?.column_display_name_1,
                  columns?.ddl_gender?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_FROM": {
          return columns?.ddl_age_from?.column_visibility &&
            columns?.ddl_age_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_from
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_from?.column_display_name_1,
                  columns?.ddl_age_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "AGE_TO": {
          return columns?.ddl_age_to?.column_visibility &&
            columns?.ddl_age_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_age_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_age_to?.column_display_name_1,
                  columns?.ddl_age_to?.column_not_null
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
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = { data: initValue, isValidated: false };
        await handleSubmit(
          (param1: IEchoTestType) => {
            param = {
              data: param1,
              isValidated: true,
            };
          },
          (param: FieldErrors<IEchoTestType>) => {
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IEchoTestType;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IEchoTestType
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return param;
      },
      clearAll: async () => {
        reset({ ...initValue });
      },
    }),
    [props?.tabIndex]
  );

  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS}>
          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.txt_caption?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.txt_caption?.column_sequence_no
                  ) + 1,
              }}
            >
              <InputRF
                name="txt_caption"
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_caption?.column_display_name_1
                }
                isRequired={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_caption?.column_not_null
                }
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_caption?.column_place_holder ?? ""
                }
                rules={fieldValidations("CAPTION")}
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_caption?.column_tool_tip ?? ""
                }
              ></InputRF>
            </Grid>
          )}
          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.ddl_gender?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.ddl_gender?.column_sequence_no
                  ) + 1,
              }}
            >
              <SelectRF
                isRequired={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_gender?.column_not_null
                }
                name={"ddl_gender_codes"}
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_gender.column_display_name_1
                }
                rules={fieldValidations("GENDER")}
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_gender.column_place_holder ?? ""
                }
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_gender.column_tool_tip ?? ""
                }
                multiple
              >
                {!isGenderLoading && genderList?.data
                  ? genderList?.data.map((data: IGenderListType) => (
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

          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.ddl_age_from?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.ddl_age_from?.column_sequence_no
                  ) + 1,
              }}
            >
              <InputRF
                // onChange={() => handleOnChange()}
                name={"txt_age_from"}
                rules={fieldValidations("AGE_FROM")}
                isRequired={false}
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_from?.column_display_name_1
                }
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_from?.column_place_holder ?? ""
                }
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_from?.column_tool_tip ?? ""
                }
                type="number"
                endDecorator={
                  columns?.ddl_age_from_stream?.column_visibility && (
                    <SelectRF
                      name={"ddl_age_from_stream"}
                      alignSelf="center"
                      title={
                        columns?.ddl_age_from_stream?.column_tool_tip ?? ""
                      }
                      // rules={fieldValidations("AGEFROMSTREAM")}
                      isRequired={false}
                      // onChange={() => handleOnChange()}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | null | undefined;
                          uom_desc: string;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {" "}
                            {ageitem.uom_desc}{" "}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  )
                }
              ></InputRF>
            </Grid>
          )}

          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.ddl_age_to?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.ddl_age_to?.column_sequence_no
                  ) + 1,
              }}
            >
              <InputRF
                // onChange={() => handleOnChange()}
                // rules={fieldValidations("AGETO")}
                isRequired={false}
                name={"txt_age_to"}
                rules={fieldValidations("AGE_TO")}
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_to?.column_display_name_1
                }
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_to?.column_place_holder ?? ""
                }
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_age_to?.column_tool_tip ?? ""
                }
                type="number"
                endDecorator={
                  columns?.ddl_age_to_stream?.column_visibility && (
                    <SelectRF
                      name={"ddl_age_to_stream"}
                      variant="outlined"
                      alignSelf="center"
                      title={columns?.ddl_age_to_stream?.column_tool_tip ?? ""}
                      // rules={fieldValidations("AGETOSTREAM")}
                      isRequired={false}
                      // onChange={() => handleOnChange()}
                    >
                      {ageList?.data?.map(
                        (ageitem: {
                          uom_id: number | string | null | undefined;
                          uom_desc: string | undefined;
                          uom_code: string;
                        }) => (
                          <Option key={ageitem.uom_id} value={ageitem.uom_code}>
                            {ageitem.uom_desc}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  )
                }
              ></InputRF>
            </Grid>
          )}
          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.atc_doctor?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.atc_doctor?.column_sequence_no
                  ) + 1,
              }}
            >
              <AutoCompleteRF<IDoctorIDS>
                filterSelectedOptions={true}
                multiple
                name="atc_doctor_ids"
                //rules={fieldValidations("COMMODITY")}
                isRequired={false}
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.atc_doctor.column_display_name_1
                }
                apiFn={() => {}}
                optionList={[]}
                getOptionLabel={(option: IDoctorIDS) => `${option.doctor_id}`}
                isOptionEqualToValue={(option: IDoctorIDS, value: IDoctorIDS) =>
                  option.doctor_id === value.doctor_id
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: IDoctorIDS
                ) => (
                  <AutocompleteOption {...propss} key={option.doctor_id}>
                    {option.doctor_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              ></AutoCompleteRF>
            </Grid>
          )}
          {segmentColValues?.tab_dms_component_test_type_echo?.columns?.txt_pap
            ?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.txt_pap?.column_sequence_no
                  ) + 1,
              }}
            >
              <InputRF
                name={"txt_pap"}
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_pap?.column_display_name_1
                }
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_pap?.column_place_holder ?? ""
                }
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.txt_pap?.column_tool_tip ?? ""
                }
                isRequired={false}
              ></InputRF>
            </Grid>
          )}
          {segmentColValues?.tab_echo_measurement_table?.tab_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_echo_measurement_table
                      ?.tab_sequence_no
                  ) + 1,
              }}
            >
              <Dms_echo_test_measurement_table_seg
                ref={measureTableRef}
                tabIndex={props.tabIndex}
                columns={segmentColValues.tab_echo_measurement_table.columns}
                fontList={fontList.data}
                displayName={
                  segmentColValues.tab_echo_measurement_table.tab_display_name_1
                }
              />
            </Grid>
          )}
          {segmentColValues?.tab_echo_value_table?.tab_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_echo_value_table?.tab_sequence_no
                  ) + 1,
              }}
            >
              <Dms_echo_test_value_table_seg
                ref={valueTableRef}
                tabIndex={props.tabIndex}
                columns={segmentColValues.tab_echo_value_table.columns}
                fontList={fontList.data}
                displayName={
                  segmentColValues.tab_echo_value_table.tab_display_name_1
                }
              />
            </Grid>
          )}

          {segmentColValues?.tab_echo_summary_table?.tab_visibility && (
            <Grid
              xs={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_echo_summary_table?.tab_sequence_no
                  ) + 1,
              }}
            >
              <Dms_echo_test_summary_table_seg
                ref={summaryTableRef}
                tabIndex={props.tabIndex}
                columns={segmentColValues.tab_echo_summary_table.columns}
                fontList={fontList.data}
                displayName={
                  segmentColValues.tab_echo_summary_table.tab_display_name_1
                }
              />
            </Grid>
          )}

          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.ddl_impression?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.ddl_impression?.column_sequence_no
                  ) + 1,
              }}
            >
              <SelectRF
                name="ddl_impression"
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_impression?.column_display_name_1
                }
                isRequired={false}
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_impression?.column_place_holder ?? ""
                }
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.ddl_impression?.column_tool_tip ?? ""
                }
                endDecorator={
                  <IconButton
                    sx={inputEndDecorator2CSS}
                    onClick={() => setImpressionModelOpen(true)}
                  >
                    <AddIcon fontSize="small"></AddIcon>
                  </IconButton>
                }
              ></SelectRF>
            </Grid>
          )}
          {segmentColValues?.tab_dms_component_test_type_echo?.columns
            ?.chk_impression?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              sx={{
                order:
                  Number(
                    segmentColValues?.tab_dms_component_test_type_echo?.columns
                      ?.chk_impression?.column_sequence_no
                  ) + 1,
              }}
            >
              <CKEditorClientRF
                label={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.chk_impression?.column_display_name_1
                }
                name="ck_impression"
                title={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.chk_impression?.column_tool_tip ?? ""
                }
                placeholder={
                  segmentColValues?.tab_dms_component_test_type_echo?.columns
                    ?.chk_impression?.column_place_holder ?? ""
                }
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
          {segmentColValues?.tab_echo_test_type_impression?.tab_visibility && (
            <Modal
              open={impressionModelOpen}
              onClose={() => setImpressionModelOpen(false)}
            >
              <ModalDialog
                layout="center"
                sx={{ width: "60vw", overflow: "auto" }}
              >
                <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
                  {
                    segmentColValues.tab_echo_test_type_impression
                      .tab_display_name_1
                  }
                </DialogTitle>
                <Divider />
                {ImpressionPopup}
              </ModalDialog>
            </Modal>
          )}
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_component_master_echo_test_type_seg);
Dms_component_master_echo_test_type_seg.displayName =
  "Dms_component_master_echo_test_type_seg";
