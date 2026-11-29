"use client";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import InputRF from "@acutech_lib/InputRF";
import {
  AutocompleteOption,
  Button,
  Grid,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  tabClasses,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import Dms_component_master_numeric_group_list_segment from "./dms_component_master_numeric_group_list_segment";
import AddIcon from "@mui/icons-material/Add";
import UpdateIcon from "@mui/icons-material/Update";
import CalculateIcon from "@mui/icons-material/Calculate";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import Dms_component_master_numeric_group_formula_popup_segment from "./dms_component_master_numeric_group_formula_popup_segment";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import {
  INumericGroupDefault,
  INumericGroupDefaultRef,
  INumericGroupList,
  ISpecialIns,
} from "../dms_component_master/Idms_components_master";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import { useQuery } from "@tanstack/react-query";
import { INumericGroupFormTabs } from "./INumeric_Group";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { Itypeheader } from "../dms_test_components_culture_form/IDms_test_components_culture_section";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetTestComponentEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { ITestComponent } from "../dms_component_master/dms_componet_master_group_list_type_segment";
import { v4 as uuidv4 } from "uuid";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import Dms_component_master_numeric_group_gender_segment from "./dms_component_master_numeric_group_gender_segment";
import Loader2 from "../../../../_Layouts/Loader2";
interface IProps {
  formula?: boolean;
  isLoading?: boolean;
  numeric_group: React.MutableRefObject<INumericGroupDefaultRef>;
  tabIndex: number | null;
  test_component_id: number | null | undefined;
  specialInstructionRef: React.Ref<unknown> | undefined;
}
interface ISpecialInsRef {
  getData(): { param: ISpecialIns; isValidated: boolean };
}
const initValues: INumericGroupDefault = {
  txt_seq_no: 1,
  atc_test_component: null,
  txt_print_name: "",
  txt_display_name: "",
  txt_test_methodology: "",
  test_component_group_component_id: 0,
  test_component_group_id: 0,
  line_reference_id: "",
  test_component_group_reference_id: "",
};
type AdditionalFieldType =
  | "SEQUENCENO"
  | "TESTCOMPONENT"
  | "PRINTNAME"
  | "DISPLAYNAME"
  | "TESTMETHOLOGY";
interface IFormulaDataRef {
  getData(): {
    txt_display_formula: string;
    txt_display_formula_id: string;
  };
}
const Dms_component_master_numeric_group_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [editIndex, setEditIndex] = React.useState<number | null>(null);
  const [open, setOpen] = React.useState<boolean>(false);
  const [formula, setFormula] = React.useState("");
  const [formulaId, setFormulaId] = React.useState("");
  const handleClickOnOK = async () => {
    const formulaData = await formulaDataRef.current?.getData();
    console.log("formulaData", formulaData);
    setFormula(formulaData?.txt_display_formula as string);
    setFormulaId(formulaData?.txt_display_formula_id as string);
    setOpen(false);
  };
  console.log("formula--..", formulaId);
  const componentMasterStore = useComponentMasterSection();
  const getNumericGroupByIndex = React.useMemo(
    () => componentMasterStore.getNumericGroup()[Number(props?.tabIndex)],
    [componentMasterStore.getNumericGroup]
  );
  console.log("getNumericGroup,,", getNumericGroupByIndex);

  const formulaDataRef = React.useRef<IFormulaDataRef>(null);

  const formMethods = useForm<INumericGroupDefault>({
    defaultValues: initValues,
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
  const wtcPrintName = watch("txt_print_name");
  const wtcDisplayName = watch("txt_display_name");
  const wtcTestComponent = watch("atc_test_component");
  console.log("atc_test_component", getValues("atc_test_component"));
  const { data: testComponentData } = useQuery({
    queryKey: ["testcomponentKey"],
    queryFn: async () => {
      return await GetTestComponentEP(true);
    },
  });
  console.log(
    "testComponentData",
    testComponentData,
    getValues("atc_test_component")
  );
  const [check, setCheck] = React.useState(false);
  const handleOnRowAdd = async () => {
    let isValid = false;
    await handleSubmit(
      (param: INumericGroupDefault) => {},
      (param: FieldErrors<INumericGroupDefault>) => {
        isValid = true;
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as INumericGroupDefault;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          INumericGroupDefault
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
    if (isValid) {
      return false;
    }
    if (!isValid) {
      setCheck(!check);
    }
    if (editIndex === null || editIndex === undefined) {
      const vData = getValues();
      const newRowItem: INumericGroupList = {
        line_reference_id: uuidv4(),
        txt_seq_no: vData?.txt_seq_no,
        atc_test_component: vData?.atc_test_component?.test_component_id,
        txt_print_name: vData?.txt_print_name,
        txt_display_name: vData?.txt_display_name,
        txt_test_methodology: vData?.txt_test_methodology,
        test_component_group_component_id:
          vData?.test_component_group_component_id,
        test_component_group_id: 0,
        test_component_group_reference_id: uuidv4(),
        txt_formula: "",
        formula_id: "",
      };
      if (
        newRowItem?.txt_seq_no === undefined ||
        newRowItem?.txt_seq_no === null ||
        Number(newRowItem?.txt_seq_no) === 0
      ) {
        toast.error("sequence no empty");
        return false;
      }
      const vGroupData = getNumericGroupByIndex?.numeric_group;
      const isUnique = vGroupData.every(
        (item, index) =>
          index === editIndex ||
          Number(item.txt_seq_no) !== Number(newRowItem.txt_seq_no)
      );

      if (!isUnique) {
        setCheck(check);
        toast.error("Sequence number is duplicate");
        return;
      }
      // setRows((prev) => [...prev, newRowItem]);
      componentMasterStore?.add_numeric_group_list(
        Number(props?.tabIndex),
        newRowItem
      );
      setFocus("txt_seq_no");
      reset({ ...initValues });
      setValue("txt_seq_no", "");
    }
    if (editIndex !== null) {
      const vGroup = getValues();
      console.log("vGroup//", vGroup);

      const updatedClubList: INumericGroupList = {
        line_reference_id: vGroup?.line_reference_id,
        txt_seq_no: vGroup?.txt_seq_no,
        atc_test_component: vGroup?.atc_test_component?.test_component_id,
        txt_print_name: vGroup?.txt_print_name,
        txt_display_name: vGroup?.txt_display_name,
        txt_test_methodology: vGroup?.txt_test_methodology,
        txt_formula: formula,
        formula_id: encodeURIComponent(formulaId),
        test_component_group_component_id:
          vGroup?.test_component_group_component_id,
        test_component_group_id: vGroup?.test_component_group_id,
        test_component_group_reference_id: uuidv4(),
      };
      const vData = getNumericGroupByIndex?.numeric_group;
      let filterdata1 = vData.filter((item, index) => index === editIndex);

      if (
        Number(updatedClubList?.txt_seq_no) !==
        Number(filterdata1[0]?.txt_seq_no)
      ) {
        let filterdata = vData.filter(
          (item) =>
            Number(item.txt_seq_no) !== Number(filterdata1[0]?.txt_seq_no)
        );

        const isUnique = filterdata.every(
          (item) =>
            Number(item.txt_seq_no) !== Number(updatedClubList.txt_seq_no)
        );
        if (!isUnique) {
          setCheck(check);
          toast.error("Sequence number is duplicate");
          return;
        }
      }
      componentMasterStore?.update_numeric_group_list(
        Number(props?.tabIndex),
        updatedClubList
      );
      setFocus("txt_seq_no");
      setEditIndex(null);
      reset({ ...initValues });
      setValue("txt_seq_no", "");
    }
  };
  const handleEdit = (index: number) => {
    const vData = getNumericGroupByIndex?.numeric_group;
    const item = vData[index];
    let atc_test_component = testComponentData?.data?.find(
      (x: ITestComponent) =>
        x?.test_component_id === Number(item?.atc_test_component)
    );
    reset({
      line_reference_id: item?.line_reference_id,
      txt_seq_no: item?.txt_seq_no,
      txt_print_name: item?.txt_print_name,
      txt_display_name: item?.txt_display_name,
      txt_test_methodology: item?.txt_test_methodology,
      test_component_group_component_id: Number(
        item?.test_component_group_component_id
      ),
      test_component_group_id: Number(item?.test_component_group_id),
      test_component_group_reference_id: uuidv4(),
    });
    setValue("atc_test_component", atc_test_component);
    setEditIndex(index);
  };
  React.useEffect(() => {
    reset({ ...initValues });
  }, [props?.tabIndex]);
  React.useEffect(() => {
    if (
      getNumericGroupByIndex?.numeric_group &&
      getNumericGroupByIndex?.numeric_group.length > 0
    ) {
      let maxSequence = Math.max(
        ...getNumericGroupByIndex?.numeric_group?.map((item) =>
          Number(item?.txt_seq_no)
        )
      );
      console.log("maxSeq...", maxSequence);
      if (maxSequence >= 0) {
        reset({ txt_seq_no: maxSequence + 1 });
      }
    }
  }, [check, props?.tabIndex]);

  const speciaInsRef = React.useRef<ISpecialInsRef>(null);
  // React.useImperativeHandle(
  //   ref,
  //   () => ({
  //     getData: async () => {
  //       return { rows };
  //     },
  //   }),
  //   []
  // );

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["NumericGroupFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("numeric_group");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | INumericGroupFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: INumericGroupFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_numeric_group"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_numeric_group"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as INumericGroupFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as INumericGroupFormTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_numeric_group?.columns;

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "SEQUENCENO": {
          return columns?.txt_seq_no?.column_visibility &&
            columns?.txt_seq_no?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_seq_no
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_seq_no?.column_display_name_1,
                  columns?.txt_seq_no?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TESTCOMPONENT": {
          return columns?.atc_test_component?.column_visibility &&
            columns?.atc_test_component?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_test_component
                    ?.column_validation_schema_name as "vsCheckAutoComplete"
                ](
                  columns?.atc_test_component?.column_display_name_1,
                  columns?.atc_test_component?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PRINTNAME": {
          return columns?.txt_print_name?.column_visibility &&
            columns?.txt_print_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_print_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_print_name?.column_display_name_1,
                  columns?.txt_print_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DISPLAYNAME": {
          return columns?.txt_display_name?.column_visibility &&
            columns?.txt_display_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_display_name?.column_display_name_1,
                  columns?.txt_display_name?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "TESTMETHOLOGY": {
          return columns?.txt_test_methodology?.column_visibility &&
            columns?.txt_test_methodology?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_test_methodology
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_test_methodology?.column_display_name_1,
                  columns?.txt_test_methodology?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  return (
    <React.Fragment>
      {segmentColValues?.tab_numeric_group?.tab_visibility && (
        <FormProvider {...formMethods}>
          {/* <Loader2 sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }} msg={`Loading 's data ..`}></Loader2> */}
          <Grid container sx={{ display: "flex" }} rowGap={1}>
            <Dms_component_master_numeric_group_gender_segment
              tabIndex={props?.tabIndex}
              columns={columns}
              ref={props?.numeric_group}
            />
            <Tabs
              variant="outlined"
              aria-label="Pricing plan"
              defaultValue={0}
              sx={{
                width: "100%",
                borderRadius: "lg",
                boxShadow: "sm",
                overflow: "auto",
              }}
            >
              <TabList
                disableUnderline
                tabFlex={1}
                sx={{
                  [`& .${tabClasses.root}`]: {
                    fontSize: "sm",
                    fontWeight: "lg",
                    [`&[aria-selected="true"]`]: {
                      color: "primary.500",
                      bgcolor: "background.surface",
                    },
                    [`&.${tabClasses.focusVisible}`]: {
                      outlineOffset: "-4px",
                    },
                  },
                }}
              >
                {columns?.entry_panel?.column_visibility && (
                  <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                    {columns?.entry_panel?.column_display_name_1}
                  </Tab>
                )}
                {columns?.special_instruction?.column_visibility && (
                  <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                    {columns?.special_instruction?.column_display_name_1}
                  </Tab>
                )}
              </TabList>
              {columns?.entry_panel?.column_visibility && (
                <TabPanel value={0}>
                  <Grid
                    container
                    sx={containerSpacing2CSS}
                    // direction="row"
                    // justifyContent="center"
                    // alignItems="flex-end"
                  >
                    {columns?.txt_seq_no?.column_visibility && (
                      <Grid
                        md={3}
                        sm={3}
                        xs={12}
                        order={columns?.txt_seq_no?.column_sequence_no}
                      >
                        <InputRF
                          label={columns?.txt_seq_no?.column_display_name_1}
                          isRequired={columns?.txt_seq_no?.column_not_null}
                          rules={fieldValidations("SEQUENCENO")}
                          name="txt_seq_no"
                          title={`${columns?.txt_seq_no?.column_tool_tip}`}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.atc_test_component?.column_visibility && (
                      <Grid
                        md={9}
                        sm={9}
                        xs={12}
                        order={columns?.atc_test_component?.column_sequence_no}
                      >
                        <AutoCompleteRF<Itypeheader>
                          isRequired={
                            columns?.atc_test_component?.column_not_null
                          }
                          rules={fieldValidations("TESTCOMPONENT")}
                          filterSelectedOptions={true}
                          name="atc_test_component"
                          onBlur={(event: React.BaseSyntheticEvent) => {
                            const vData = getValues();
                            const test_component_group_id =
                              getNumericGroupByIndex &&
                              getNumericGroupByIndex?.test_component_group_id;
                            // const vFind = testComponentData?.data?.find((x: ITestComponent) => x?.item_id
                            //   === getValues("atc_test_component")?.item_id);
                            if (!test_component_group_id && !wtcDisplayName) {
                              setValue(
                                "txt_display_name",
                                vData?.atc_test_component?.test_component_code
                              );
                            }
                            if (!test_component_group_id && !wtcPrintName) {
                              setValue(
                                "txt_print_name",
                                vData?.atc_test_component?.test_component_code
                              );
                            }
                            if (
                              !test_component_group_id &&
                              !vData?.txt_test_methodology
                            ) {
                              setValue(
                                "txt_test_methodology",
                                vData?.atc_test_component?.test_method
                              );
                            }
                          }}
                          label={
                            columns?.atc_test_component?.column_display_name_1
                          }
                          optionList={[]}
                          apiFn={() => {
                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/DMS/dms_test_components/GetTestComponent?status=${"true"}`;
                          }}
                          getOptionLabel={(option: Itypeheader) =>
                            `${option.test_component_code}`
                          }
                          isOptionEqualToValue={(
                            option: Itypeheader,
                            value: Itypeheader
                          ) =>
                            option.test_component_code ===
                            value.test_component_code
                          }
                          renderOption={(
                            propss: Omit<
                              React.HTMLAttributes<HTMLLIElement>,
                              "color"
                            >,
                            option: Itypeheader
                          ) => (
                            <AutocompleteOption
                              {...propss}
                              key={option.test_component_id}
                            >
                              {option.test_component_code}
                            </AutocompleteOption>
                          )}
                          defaultValue={null}
                        ></AutoCompleteRF>
                      </Grid>
                    )}

                    {columns?.txt_print_name?.column_visibility && (
                      <Grid
                        md={12}
                        sm={12}
                        xs={12}
                        order={columns?.txt_print_name?.column_sequence_no}
                      >
                        <InputRF
                          label={columns?.txt_print_name?.column_display_name_1}
                          isRequired={columns?.txt_print_name?.column_not_null}
                          rules={fieldValidations("PRINTNAME")}
                          name="txt_print_name"
                          title={`${columns?.txt_print_name?.column_tool_tip}`}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.txt_display_name?.column_visibility && (
                      <Grid
                        md={12}
                        sm={12}
                        xs={12}
                        order={columns?.txt_display_name?.column_sequence_no}
                      >
                        <InputRF
                          label="Display Name"
                          isRequired={
                            columns?.txt_display_name?.column_not_null
                          }
                          rules={fieldValidations("DISPLAYNAME")}
                          name="txt_display_name"
                          title={`${columns?.txt_display_name?.column_tool_tip}`}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.txt_test_methodology?.column_visibility && (
                      <Grid
                        md={8}
                        sm={8}
                        xs={12}
                        order={
                          columns?.txt_test_methodology?.column_sequence_no
                        }
                      >
                        <InputRF
                          label={
                            columns?.txt_test_methodology?.column_display_name_1
                          }
                          isRequired={
                            columns?.txt_test_methodology?.column_not_null
                          }
                          rules={fieldValidations("TESTMETHOLOGY")}
                          name="txt_test_methodology"
                          title={`${columns?.txt_test_methodology?.column_tool_tip}`}
                        ></InputRF>
                      </Grid>
                    )}
                    {columns?.btn_formula?.column_visibility && (
                      <Grid
                        md={3}
                        sm={3}
                        xs={4}
                        gap={1}
                        order={columns?.btn_formula?.column_sequence_no}
                        sx={{
                          display: "flex",
                          // justifyContent: "flex-end",
                          alignItems: "flex-end",
                        }}
                      >
                        {props?.formula === true && (
                          <Button
                            onClick={() => setOpen(true)}
                            size="sm"
                            startDecorator={
                              <CalculateIcon
                                sx={{ ...iconSize_13px }}
                              ></CalculateIcon>
                            }
                          >
                            Formula
                          </Button>
                        )}

                        <Tooltip
                          title={
                            editIndex !== null
                              ? columns?.btn_add_update?.column_display_name_2
                              : columns?.btn_add_update?.column_display_name_1
                          }
                        >
                          <Button
                            size="sm"
                            variant="solid"
                            color="primary"
                            onClick={() => handleOnRowAdd()}
                            startDecorator={
                              editIndex !== null ? (
                                <UpdateIcon fontSize="small"></UpdateIcon>
                              ) : (
                                <AddIcon fontSize="small" />
                              )
                            }
                          >
                            {editIndex !== null ? "Update" : "Add"}
                          </Button>
                        </Tooltip>
                      </Grid>
                    )}
                    {columns?.numeric_list?.column_visibility && (
                      <Grid
                        md={12}
                        xs={12}
                        sm={12}
                        order={columns?.numeric_list?.column_sequence_no}
                      >
                        <Dms_component_master_numeric_group_list_segment
                          columns={columns}
                          editIndex={editIndex}
                          testComponentData={testComponentData?.data}
                          segmentColValues={segmentColValues}
                          onEdit={handleEdit}
                          tabIndex={Number(props?.tabIndex)}
                        ></Dms_component_master_numeric_group_list_segment>
                      </Grid>
                    )}
                  </Grid>
                </TabPanel>
              )}

              {columns?.special_instruction?.column_visibility && (
                <TabPanel value={1}>
                  <Dms_component_master_special_instruction_segment
                    ref={speciaInsRef}
                    showNormal={true}
                    showAbnormal={true}
                    tabIndex={Number(props?.tabIndex)}
                  ></Dms_component_master_special_instruction_segment>
                </TabPanel>
              )}
            </Tabs>

            {open && (
              <Dms_component_master_numeric_group_formula_popup_segment
                editIndex={editIndex}
                segmentColValues={segmentColValues}
                open={open}
                setOpen={setOpen}
                ref={formulaDataRef}
                testComponentData={testComponentData?.data}
                handleClickOnOK={handleClickOnOK}
                tabIndex={Number(props?.tabIndex)}
              ></Dms_component_master_numeric_group_formula_popup_segment>
            )}
          </Grid>
        </FormProvider>
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_component_master_numeric_group_segment);
Dms_component_master_numeric_group_segment.displayName =
  "Dms_component_master_numeric_group_segment";
