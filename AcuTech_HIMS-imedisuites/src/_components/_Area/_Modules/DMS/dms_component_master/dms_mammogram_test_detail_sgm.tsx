import * as React from "react";
import {
  containerSpacing2CSS,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { Button, Grid, Option, Sheet, Stack, Table } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { useComponentMasterSection } from "./dms_component_master_store";
import ClickAwayListener from "react-click-away-listener";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IFieldList,
  IMammogram_table,
  IMammography,
  IMammographyFormTabs,
} from "./IMammography_type";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import Dms_mammogram_entry_panel_sgm from "./dms_mammogram_entry_panel_sgm";
import { v4 as uuidv4 } from "uuid";
import { IGenderListType } from "./Idms_components_master";

const defaultValue: IMammography = {
  reference_id: uuidv4(),
  mammography_header_id: 0,
  txt_caption: "",
  ddl_gender_codes: [],
  ddl_age_from_stream: "",
  ddl_age_to_stream: "",
  txt_age_from: "",
  txt_age_to: "",
  ddl_direction: "",
  ddl_direction_level: "",
  swt_mammogram_tabel_image_uploader: true,
  txt_clinical: "",
  txt_breast_composition: "",
  ck_impression: "",
  txt_technique: "",
  txt_breast_issue: "",
  mammogram_table: [
    {
      header_reference_id: "",
      mammography_header_id: 0,
      mammography_line_id: 0,
      id: "",
      show_direction: true,
      field: [],
      value: [],
      parent_index: 0,
    },
  ],
};
interface Iprop {
  tabIndex: number;
}
const directionlevel = [
  { id: 0, value: "Header" },
  { id: 1, value: "Line Right->Left" },
  { id: 2, value: "Line Left->Right" },
];
const directionData = [
  { id: 0, value: "Right(Bilateral)" },
  { id: 1, value: "Left(Unilateral)" },
  { id: 2, value: "Both(Bilateral/Unilateral)" },
];
type AdditionalFieldType =
  | "CAPTION"
  | "GENDER"
  | "AGEFROM"
  | "AGEFROMSELECT"
  | "AGETO"
  | "AGETOSELECT"
  | "DIRECTION_LEVEL"
  | "DIRECTION"
  | "CLINICAL"
  | "BREAST_COMPOSITION"
  | "TECHNIQUE"
  | "BREAST_ISSUE";
const Dms_mammogram_test_detail_sgm = ({
  ref,
  ...props
}: Iprop & {
  ref: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const getMammographyListByIndex = React.useMemo(
    () => componentMasterStore?.getMammographyDetailList()[props.tabIndex],
    [componentMasterStore?.getMammographyDetailList, props.tabIndex]
  );

  const formMethods = useForm({
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const direction = watch("ddl_direction_level");
  const { data: genderList } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("gender", true, 5, 1),
  });
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeKey"],
    queryFn: async () => await GetUomEP("AGE_STREAM"),
  });
  const { fields: mammogram_table, append, update, prepend } = useFieldArray({
    control,
    name: "mammogram_table",
  });

  const handleOnAddClick = async () => {
    append({
      parent_index: Number(props?.tabIndex),
      id: "",
      show_direction: true,
      field: [],
      value: [],
    });
  };
  React.useEffect(() => {
    if (getMammographyListByIndex) {
      reset({
        reference_id: getMammographyListByIndex?.reference_id,
        mammography_header_id: getMammographyListByIndex?.mammography_header_id,
        txt_caption: getMammographyListByIndex?.txt_caption,
        txt_age_from: getMammographyListByIndex?.txt_age_from,
        txt_age_to: getMammographyListByIndex?.txt_age_to,
        ddl_gender_codes: getMammographyListByIndex?.ddl_gender_codes?.split(
          ","
        ),
        ddl_age_from_stream: getMammographyListByIndex?.ddl_age_from_stream,
        ddl_age_to_stream: getMammographyListByIndex?.ddl_age_to_stream,
        ddl_direction: getMammographyListByIndex?.ddl_direction,
        swt_mammogram_tabel_image_uploader:
          getMammographyListByIndex?.swt_mammogram_tabel_image_uploader,
        txt_clinical: getMammographyListByIndex?.txt_clinical,
        txt_breast_composition:
          getMammographyListByIndex?.txt_breast_composition,
        ck_impression: getMammographyListByIndex?.ck_impression,
        txt_technique: getMammographyListByIndex?.txt_technique,
        txt_breast_issue: getMammographyListByIndex?.txt_breast_issue,
        ddl_direction_level: getMammographyListByIndex?.ddl_direction_level,
        mammogram_table: getMammographyListByIndex?.mammogram_table as IMammogram_table[],
      });
    }
  }, [props?.tabIndex]);

  const onClickAway = async () => {
    React.startTransition(async () => {
      const vValues: IMammography = getValues();
      let vValue = {
        reference_id: vValues.reference_id,
        mammography_header_id: vValues.mammography_header_id,
        txt_caption: vValues.txt_caption,
        ddl_gender_codes: vValues?.ddl_gender_codes?.toString(),
        ddl_age_from_stream: vValues.ddl_age_from_stream,
        ddl_age_to_stream: vValues.ddl_age_to_stream,
        txt_age_from: vValues.txt_age_from,
        txt_age_to: vValues.txt_age_to,
        ddl_direction: vValues.ddl_direction,
        swt_mammogram_tabel_image_uploader:
          vValues.swt_mammogram_tabel_image_uploader,
        txt_clinical: vValues.txt_clinical,
        txt_breast_composition: vValues.txt_breast_composition,
        ck_impression: vValues.ck_impression,
        txt_technique: vValues.txt_technique,
        txt_breast_issue: vValues.txt_breast_issue,
        ddl_direction_level: vValues.ddl_direction_level ?? "",
        mammogram_table: mammogram_table,
      };
      componentMasterStore.updateMammographyDetailList(props?.tabIndex, vValue);
    });
  };

  const onHandleSaveFieldList = ({
    index,
    formData,
  }: {
    index: number;
    formData: IFieldList;
  }) => {
    let obj: IMammogram_table = (mammogram_table &&
      mammogram_table?.length > 0 &&
      mammogram_table[index]) as IMammogram_table;
    // TODO Please Change  reference_id to table primary key
    let prevField = obj?.field?.findIndex(
      (x: IFieldList) => x.reference_id === formData?.reference_id
    ) as number;
    if (obj) {
      if (Boolean(prevField === 0 || prevField > 0)) {
        const field = obj?.field;
        if (field) {
          field[prevField] = formData;

          obj = {
            ...obj,
            field: [...field],
          };
        }
      } else {
        obj = {
          ...obj,
          field: [...(obj?.field as IFieldList[]), formData],
        };
      }
      update(index, obj);
    }
  };

  const onHandleSaveValueList = React.useCallback(
    ({ index, formData }: { index: number; formData: IFieldList }) => {
      let obj: IMammogram_table = (mammogram_table &&
        mammogram_table?.length > 0 &&
        mammogram_table[index] &&
        mammogram_table[index]) as IMammogram_table;
      // TODO Please Change  reference_id to table primary key
      let prevField = obj?.value?.findIndex(
        (x: IFieldList) => x.reference_id === formData?.reference_id
      ) as number;

      if (obj) {
        if (Boolean(prevField === 0 || prevField > 0)) {
          const value = obj?.value;
          if (value) {
            value[prevField] = formData;

            obj = {
              ...obj,
              value: [...value],
            };
          }
        } else {
          obj = {
            ...obj,
            value: [...(obj?.value as IFieldList[]), formData],
          };
        }

        update(index, obj);
      }
    },
    [mammogram_table]
  );

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = { data: defaultValue, isValidated: false };
        await handleSubmit(
          (param1: IMammography) => {
            param = {
              data: param1,
              isValidated: true,
            };
          },
          (param: FieldErrors<IMammography>) => {
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IMammography;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IMammography
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return param;
      },
      clearAll: async () => {
        reset({ ...defaultValue });
      },
    }),
    [props?.tabIndex]
  );
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["MammographyFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_component_type_mammography");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IMammographyFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: IMammographyFormTabs = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_mammography"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_mammography"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IMammographyFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IMammographyFormTabs;
    }
  }, [formData]);
  let columns = segmentColValues?.tab_mammography?.columns;
  let columns1 = segmentColValues?.tab_mammogram_table_list?.columns;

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
        case "DIRECTION_LEVEL": {
          return columns?.ddl_direction_level?.column_visibility &&
            columns?.ddl_direction_level?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_direction_level
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_direction_level?.column_display_name_1,
                  columns?.ddl_direction_level?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DIRECTION": {
          return columns?.ddl_direction?.column_visibility &&
            columns?.ddl_direction?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_direction
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_direction?.column_display_name_1,
                  columns?.ddl_direction?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CLINICAL": {
          return columns?.txt_clinical?.column_visibility &&
            columns?.txt_clinical?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_clinical
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_clinical?.column_display_name_1,
                  columns?.txt_clinical?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BREAST_COMPOSITION": {
          return columns?.txt_breast_composition?.column_visibility &&
            columns?.txt_breast_composition?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_breast_composition
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_breast_composition?.column_display_name_1,
                  columns?.txt_breast_composition?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TECHNIQUE": {
          return columns?.txt_technique?.column_visibility &&
            columns?.txt_technique?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_technique
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_technique?.column_display_name_1,
                  columns?.txt_technique?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "BREAST_ISSUE": {
          return columns?.txt_breast_issue?.column_visibility &&
            columns?.txt_breast_issue?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_breast_issue
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_breast_issue?.column_display_name_1,
                  columns?.txt_breast_issue?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  return (
    <ClickAwayListener onClickAway={() => onClickAway()}>
      <FormProvider {...formMethods}>
        <Grid container sx={{ ...containerSpacing2CSS }}>
          {columns?.txt_caption?.column_visibility && (
            <Grid xs={12} sm={12}>
              <InputRF
                name="txt_caption"
                label={columns?.txt_caption?.column_display_name_1}
                autoComplete="off"
              />
            </Grid>
          )}
          {columns?.ddl_gender_codes?.column_visibility && (
            <Grid xs={12} sm={6} md={6} lg={4}>
              <SelectRF
                name={"ddl_gender_codes"}
                label={columns?.ddl_gender_codes?.column_display_name_1}
                multiple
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
                type="number"
                endDecorator={
                  <SelectRF name={"ddl_age_from_stream"} variant="outlined">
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
                endDecorator={
                  <SelectRF name={"ddl_age_to_stream"} variant="outlined">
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
                }
              />
            </Grid>
          )}
          {/* <Grid xs={12}>
                            <LayoutSet1
                                toolbarSx={{ flexGrow: 1 }}
                                titleContainerSx={{ display: "none" }}>
                                <Grid container sx={{ ...containerSpacing2CSS }}> */}
          {columns?.ddl_direction_level?.column_visibility && (
            <Grid xs={12} sm={6} md={4}>
              <SelectRF
                name="ddl_direction_level"
                rules={fieldValidations("DIRECTION_LEVEL")}
                isRequired={columns?.ddl_direction_level?.column_not_null}
                label={columns?.ddl_direction_level?.column_display_name_1}
              >
                {directionlevel.map((x) => (
                  <Option key={x.id} value={x.value}>
                    {x.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {direction === "Header" && columns?.ddl_direction?.column_visibility && (
            <Grid xs={12} sm={6} md={4}>
              <SelectRF
                name="ddl_direction"
                label={columns?.ddl_direction?.column_display_name_1}
              >
                {directionData.map((x) => (
                  <Option key={x.id} value={x.value}>
                    {x.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.swt_mammogram_tabel_image_uploader?.column_visibility && (
            <Grid xs={12} sm={6} md={4}>
              <Stack
                direction={"column"}
                sx={{
                  justifyContent: "flex-end",
                  alignItems: "flex-end",
                }}
              >
                <FormLabelAT>
                  {
                    columns?.swt_mammogram_tabel_image_uploader
                      ?.column_display_name_1
                  }
                </FormLabelAT>
                <SwitchRF
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "flex-end",
                  }}
                  size="sm"
                  name="swt_mammogram_tabel_image_uploader"
                  endDecorator={"Active"}
                  startDecorator={"Inactive"}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
          {columns?.txt_clinical?.column_visibility && (
            <Grid xs={12} sm={6} md={6}>
              <InputRF
                name="txt_clinical"
                label={columns?.txt_clinical?.column_display_name_1}
                autoComplete="off"
              />
            </Grid>
          )}
          {columns?.txt_breast_composition?.column_visibility && (
            <Grid xs={12} sm={6} md={6}>
              <InputRF
                name="txt_breast_composition"
                label={columns?.txt_breast_composition?.column_display_name_1}
                autoComplete="off"
              />
            </Grid>
          )}
          {columns?.ck_impression?.column_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <CKEditorClientRF
                label={columns?.ck_impression?.column_display_name_1}
                name="ck_impression"
              ></CKEditorClientRF>
            </Grid>
          )}
          {columns?.txt_technique?.column_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <InputRF
                label={columns?.txt_technique?.column_display_name_1}
                name="txt_technique"
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_breast_issue?.column_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <InputRF
                label={columns?.txt_breast_issue?.column_display_name_1}
                name="txt_breast_issue"
                autoComplete="off"
              ></InputRF>
            </Grid>
          )}
          {segmentColValues?.tab_mammogram_table_list?.tab_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <LayoutSet2
                title={
                  segmentColValues?.tab_mammogram_table_list?.tab_display_name_1
                }
                sx={{
                  boxShadow: "rgba(0, 0, 0)",
                }}
              >
                {columns1?.btn_add_field?.column_visibility && (
                  <Stack
                    direction={"column"}
                    sx={{
                      justifyContent: "flex-end",
                      alignItems: "flex-end",
                    }}
                  >
                    <Button onClick={handleOnAddClick}>
                      {columns1?.btn_add_field?.column_display_name_1}
                    </Button>
                  </Stack>
                )}
                <Sheet sx={{ overflowX: "auto", p: 1 }}>
                  <Table
                    className="list_table"
                    stickyHeader
                    // stripe={stripe}
                    sx={CSSTableHeader1}
                    borderAxis="both"
                  >
                    <thead>
                      <tr>
                        {columns1?.lbl_sl_no?.column_visibility && (
                          <th style={{ width: "10vh" }}>
                            {columns1?.lbl_sl_no?.column_display_name_1}
                          </th>
                        )}
                        {columns1?.lbl_show_direction?.column_visibility &&
                          direction !== "Header" && (
                            <th style={{ width: "20vh" }}>
                              {
                                columns1?.lbl_show_direction
                                  ?.column_display_name_1
                              }
                            </th>
                          )}
                        {columns1?.lbl_field?.column_visibility && (
                          <th style={{ width: "50vh" }}>
                            {columns1?.lbl_field?.column_display_name_1}
                          </th>
                        )}
                        {columns1?.lbl_value?.column_visibility && (
                          <th style={{ width: "50vh" }}>
                            {columns1?.lbl_value?.column_display_name_1}
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {/* filter((x: any) => x?.parent_index === props?.tabIndex)? */}
                      {mammogram_table?.map(
                        (row: IMammogram_table, index: number) => {
                          return (
                            <tr key={row.id}>
                              <td>
                                <Stack
                                  sx={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                  }}
                                >
                                  {index + 1}
                                </Stack>
                              </td>
                              {direction !== "Header" && (
                                <td>
                                  <SwitchRF
                                    name={`mammogram_table.${index}.show_direction`}
                                    size="sm"
                                    checked={true}
                                  />
                                </td>
                              )}
                              <td>
                                {segmentColValues?.tab_entry_panel
                                  ?.tab_visibility && (
                                  <Dms_mammogram_entry_panel_sgm
                                    tab_entry_panel={
                                      segmentColValues?.tab_entry_panel
                                    }
                                    index={index}
                                    onHandleSaveListData={onHandleSaveFieldList}
                                    default_list={row?.field}
                                  />
                                )}
                              </td>
                              <td>
                                {segmentColValues?.tab_entry_panel
                                  ?.tab_visibility && (
                                  <Dms_mammogram_entry_panel_sgm
                                    tab_entry_panel={
                                      segmentColValues?.tab_entry_panel
                                    }
                                    index={index}
                                    onHandleSaveListData={onHandleSaveValueList}
                                    default_list={row?.value}
                                  />
                                )}
                              </td>
                            </tr>
                          );
                        }
                      )}
                    </tbody>

                    {/* <tbody>
                                                        {rows.map((row) => (
                                                            <tr key={row.id}>
                                                                <td>
                                                                    <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
                                                                        {row.id}
                                                                    </Stack>
                                                                </td>
                                                                <td>{row.show_direction}</td>
                                                                <td>{row.field}</td>
                                                                <td>{row.value}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody> */}
                  </Table>
                </Sheet>
              </LayoutSet2>
            </Grid>
          )}
        </Grid>
        {/* </LayoutSet1>
                        </Grid>
                    </Grid> */}
      </FormProvider>
    </ClickAwayListener>
  );
};
export default React.memo(Dms_mammogram_test_detail_sgm);
Dms_mammogram_test_detail_sgm.displayName = "Dms_mammogram_test_detail_sgm";
