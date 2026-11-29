"use client";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { v4 as uuidv4 } from "uuid";
import {
  AutocompleteOption,
  Grid,
  IconButton,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Typography,
  tabClasses,
  Option,
  Button,
} from "@mui/joy";
import AddIcon from "@mui/icons-material/Add";
import UpdateIcon from "@mui/icons-material/Update";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import Dms_component_master_numeric_club_list_segment from "./dms_component_master_numeric_club_list_segment";
import {
  INumericClubDefault,
  INumericClubDefaultRef,
  INumericClubList,
} from "../dms_component_master/Idms_components_master";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import { toast } from "react-toastify";
import { INumericClubFormTabs } from "./INumeric_Club";
import * as allVs from "@acutech_utils/validationSchema";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { Itypeheader } from "../dms_test_components_culture_form/IDms_test_components_culture_section";
import { GetTestComponentEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { ITestComponent } from "../dms_component_master/dms_componet_master_group_list_type_segment";
import {
  INumericClubStore,
  useComponentMasterSection,
} from "../dms_component_master/dms_component_master_store";
import Dms_component_master_numeric_club_gender_segment from "./dms_component_master_numeric_club_gender_segment";
import { GetTestComponnetGroupListEP } from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
interface IProps {
  numeric_club: React.MutableRefObject<INumericClubDefaultRef | undefined>;
  tabIndex: number | null;
  specialInstructionRef: React.Ref<unknown> | undefined;
  test_component_id: number | null | undefined;
}
export interface IGenderClub {
  txt_caption: string | undefined;
  ddl_gender_codes: string[];
  ddl_age_from_stream: string | undefined;
  ddl_age_to_stream: string | undefined;
  txt_age_from: string | number;
  txt_age_to: string | number;
}
const initValues: INumericClubDefault = {
  line_reference_id: "",
  txt_seq_no: 1,
  ddl_test_component_group: "",
  txt_group_display_name: "",
  txt_print_name: "",
  atc_test_component: null,
  txt_component_display_name: "",
  txt_component_print_name: "",
  txt_group_methodology: "",
  swt_group_methodology: false,
  txt_test_methodology: "",
  swt_test_methodology: false,
  swt_status: true,
  test_group_club_detail_id: null,
  test_group_club_id: null,
  test_component_group_club_reference_id: "",
};
type AdditionalFieldType =
  | "SEQUENCENO"
  | "TESTCOMPONENTGROUP"
  | "TESTCOMPONENTGROUPNOREQ"
  | "GROUPDISPLAYNAME"
  | "PRINTNAME"
  | "TESTCOMPONENT"
  | "COMPONENTDISPLAYNAME"
  | "COMPONENTPRINTNAME"
  | "GROUPMETHOLOGY"
  | "TESTMETHOLOGY"
  | "TESTCOMPONENTNOREQ";
const Dms_component_master_numeric_club_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  // let test_component_group_reference_id = 0;
  const componentMasterStore = useComponentMasterSection();
  const getNumericClubByIndex = React.useMemo(
    () => componentMasterStore.getNumericClub()[Number(props?.tabIndex)],
    [componentMasterStore.getNumericClub]
  );
  console.log("getNumericClub,,", getNumericClubByIndex);

  const [editIndex, setEditIndex] = React.useState<number | null>(null);
  const formMethods = useForm<INumericClubDefault>({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  // const wtcTestComponent = watch("atc_test_component")
  const wtcTestComponent = getValues("atc_test_component");
  console.log("wtcTestComponent", wtcTestComponent);

  const wtcGroup = watch("ddl_test_component_group");
  const watchComponentDisplay = watch("txt_component_display_name");
  const watchTestGroupDisplay = watch("txt_group_display_name");
  const wtcPrintName = watch("txt_print_name");
  const watchPrintName = watch("txt_component_print_name");
  const { data: testComponentData } = useQuery({
    queryKey: ["test_component_key"],
    queryFn: async () => {
      return await GetTestComponentEP(true);
    },
  });
  const { data: getTestComponentGroup } = useQuery({
    queryKey: ["testComponentGroupKey"],
    queryFn: async () => {
      return await GetTestComponnetGroupListEP(true);
    },
  });
  const wtcTestGroupComponent = watch("ddl_test_component_group");
  const TestGroupFindName = getTestComponentGroup?.data.find(
    (x: { test_component_group_id: number }) =>
      x?.test_component_group_id === wtcTestGroupComponent
  );
  console.log(
    "wtcTestGroupComponent",
    TestGroupFindName?.component_group_name,
    watchTestGroupDisplay
  );
  React.useEffect(() => {
    reset({ ...initValues });
  }, [props?.tabIndex]);
  const [check, setCheck] = React.useState(false);
  const handleEdit = (index: number) => {
    const item = getNumericClubByIndex?.numeric_club[index];

    let atc_test_component = testComponentData?.data?.find(
      (x: ITestComponent) =>
        x?.test_component_id === Number(item?.atc_test_component)
    );
    console.log("item = getNumericClubByIndex?", atc_test_component);
    reset({
      line_reference_id: item?.line_reference_id,
      txt_seq_no: item?.txt_seq_no,
      ddl_test_component_group: item?.ddl_test_component_group,
      txt_group_display_name: item?.txt_group_display_name,
      txt_print_name: item?.txt_print_name,
      txt_component_display_name: item?.txt_component_display_name,
      txt_component_print_name: item?.txt_component_print_name,
      txt_group_methodology: item?.txt_group_methodology,
      swt_group_methodology: item?.swt_group_methodology,
      txt_test_methodology: item?.txt_test_methodology,
      swt_test_methodology: item?.swt_test_methodology,
      swt_status: item?.swt_status,
      test_group_club_detail_id: item?.test_group_club_detail_id,
      test_group_club_id: item?.test_group_club_id,
      test_component_group_club_reference_id:
        item?.test_component_group_club_reference_id,
      atc_test_component: atc_test_component,
    });

    // setValue("atc_test_component", atc_test_component);
    setEditIndex(index);
  };
  const handleOnRowAdd = async () => {
    let isValid = false;
    await handleSubmit(
      (param: INumericClubDefault) => {},
      (param: FieldErrors<INumericClubDefault>) => {
        isValid = true;
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as INumericClubDefault;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          INumericClubDefault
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
    let atc_test_component = getValues("atc_test_component");

    if (editIndex === null || editIndex === undefined) {
      const vData = getValues();
      const newRowItem: INumericClubList = {
        line_reference_id: uuidv4(),
        txt_seq_no: Number(vData?.txt_seq_no),
        ddl_test_component_group: vData?.ddl_test_component_group,
        txt_group_display_name: vData?.txt_group_display_name,
        txt_print_name: vData?.txt_print_name,
        atc_test_component: atc_test_component?.test_component_id,
        txt_component_display_name: vData?.txt_component_display_name,
        txt_component_print_name: vData?.txt_component_print_name,
        txt_group_methodology: vData?.txt_group_methodology,
        txt_test_methodology: vData?.txt_test_methodology,
        swt_group_methodology: vData?.swt_group_methodology,
        swt_test_methodology: vData?.swt_test_methodology,
        swt_status: vData?.swt_status,
        test_group_club_detail_id: vData?.test_group_club_detail_id,
        test_group_club_id: 0,
        test_component_group_club_reference_id: uuidv4(),
      };
      // if (newRowItem?.txt_seq_no === undefined || newRowItem?.txt_seq_no === null || Number(newRowItem?.txt_seq_no) === 0
      // ) { toast.error("sequence no empty"); return false; }
      const vClubData = getNumericClubByIndex?.numeric_club;
      const isUnique = vClubData.every(
        (item, index) =>
          index === editIndex ||
          Number(item.txt_seq_no) !== Number(newRowItem.txt_seq_no)
      );

      if (!isUnique) {
        toast.error("Sequence number is duplicate");
        setCheck(check);
        return;
      }
      if (
        newRowItem?.ddl_test_component_group &&
        newRowItem?.atc_test_component
      ) {
        toast.error("Can't add both test component group and test component");
        return;
      }
      // setRows((prev) => [...prev, newRowItem]);
      componentMasterStore?.add_club_list(Number(props?.tabIndex), newRowItem);
      setFocus("txt_seq_no");
      reset({ ...initValues });
      setValue("txt_seq_no", "");
    }
    if (editIndex !== null) {
      const vClub = getValues();
      console.log("vClub//", vClub);

      const updatedClubList: INumericClubList = {
        line_reference_id: vClub?.line_reference_id,
        txt_seq_no: Number(vClub?.txt_seq_no),
        ddl_test_component_group: vClub?.ddl_test_component_group,
        txt_group_display_name: vClub?.txt_group_display_name,
        txt_print_name: vClub?.txt_print_name,
        atc_test_component: atc_test_component?.test_component_id,
        txt_component_display_name: vClub?.txt_component_display_name,
        txt_component_print_name: vClub?.txt_component_print_name,
        txt_group_methodology: vClub?.txt_group_methodology,
        txt_test_methodology: vClub?.txt_test_methodology,
        swt_group_methodology: vClub?.swt_group_methodology,
        swt_test_methodology: vClub?.swt_test_methodology,
        swt_status: vClub?.swt_status,
        test_group_club_detail_id: vClub?.test_group_club_detail_id,
        test_group_club_id: 0,
        test_component_group_club_reference_id: 0,
      };
      const vData = getNumericClubByIndex?.numeric_club;
      let filterdata1: INumericClubList[] = vData.filter(
        (item, index) => index === editIndex
      );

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
      if (
        updatedClubList?.ddl_test_component_group &&
        updatedClubList?.atc_test_component
      ) {
        toast.error("Can't add both test component group and test component");
        return;
      }
      componentMasterStore?.update_club_list(
        Number(props?.tabIndex),
        updatedClubList
      );
      setFocus("txt_seq_no");
      setEditIndex(null);
      reset({ ...initValues });
      setValue("txt_seq_no", "");
    }
  };

  React.useEffect(() => {
    if (
      getNumericClubByIndex?.numeric_club &&
      getNumericClubByIndex?.numeric_club.length > 0
    ) {
      let maxSequence = Math.max(
        ...getNumericClubByIndex?.numeric_club?.map((item) =>
          Number(item?.txt_seq_no)
        )
      );
      console.log("maxSeq...", maxSequence);
      if (maxSequence >= 0) {
        reset({
          txt_seq_no: maxSequence + 1,
        });
      }
    }
  }, [check, props?.tabIndex]);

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
      let res = await GetUserFormRuleEP("numeric_club");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | INumericClubFormTabs
    | undefined = React.useMemo(() => {
    const segmentValues: INumericClubFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_numeric_club"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_numeric_club"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as INumericClubFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as INumericClubFormTabs;
    }
  }, [formData]);

  let columns = segmentColValues?.tab_numeric_club?.columns;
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
        case "TESTCOMPONENTGROUP": {
          return columns?.ddl_test_component_group?.column_visibility &&
            columns?.ddl_test_component_group?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_test_component_group
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_test_component_group?.column_display_name_1,
                  columns?.ddl_test_component_group?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "TESTCOMPONENTGROUPNOREQ": {
          return columns?.ddl_test_component_group?.column_visibility &&
            columns?.ddl_test_component_group?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_test_component_group
                    ?.column_validation_schema_name as "vsCheckSelect"
                ](
                  columns?.ddl_test_component_group?.column_display_name_1,
                  false
                ),
              }
            : defaultReturn;
        }
        case "GROUPDISPLAYNAME": {
          return columns?.txt_group_display_name?.column_visibility &&
            columns?.txt_group_display_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_group_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_group_display_name?.column_display_name_1,
                  columns?.txt_group_display_name?.column_not_null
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
        case "TESTCOMPONENTNOREQ": {
          return columns?.atc_test_component?.column_visibility &&
            columns?.atc_test_component?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.atc_test_component
                    ?.column_validation_schema_name as "vsCheckAutoComplete"
                ](columns?.atc_test_component?.column_display_name_1, false),
              }
            : defaultReturn;
        }
        case "COMPONENTDISPLAYNAME": {
          return columns?.txt_component_display_name?.column_visibility &&
            columns?.txt_component_display_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_component_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_component_display_name?.column_display_name_1,
                  columns?.txt_component_display_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "COMPONENTPRINTNAME": {
          return columns?.txt_component_print_name?.column_visibility &&
            columns?.txt_component_print_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_component_print_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_component_print_name?.column_display_name_1,
                  columns?.txt_component_print_name?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "GROUPMETHOLOGY": {
          return columns?.txt_group_methodology?.column_visibility &&
            columns?.txt_group_methodology?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_group_methodology
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_group_methodology?.column_display_name_1,
                  columns?.txt_group_methodology?.column_not_null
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
    <FormProvider {...formMethods}>
      <Grid container sx={{ display: "flex" }} rowGap={1}>
        <Dms_component_master_numeric_club_gender_segment
          tabIndex={props?.tabIndex}
          columns={columns}
          ref={props?.numeric_club}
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
                spacing={1}
                sx={{ display: "flex", alignItems: "center" }}
              >
                {columns?.txt_seq_no?.column_visibility && (
                  <Grid md={2} sm={2} xs={12}>
                    <InputRF
                      label={columns?.txt_seq_no?.column_display_name_1}
                      isRequired={columns?.txt_seq_no?.column_not_null}
                      rules={fieldValidations("SEQUENCENO")}
                      name="txt_seq_no"
                    ></InputRF>
                  </Grid>
                )}
                {columns?.ddl_test_component_group?.column_visibility && (
                  <Grid md={5} sm={5} xs={12}>
                    <SelectRF
                      disabled={
                        wtcTestComponent?.test_component_code ? true : false
                      }
                      title={`${columns?.ddl_test_component_group?.column_tool_tip}`}
                      name="ddl_test_component_group"
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        const test_group_club_id =
                          getNumericClubByIndex &&
                          getNumericClubByIndex?.test_group_club_id;
                        const vData = getValues();

                        if (!test_group_club_id && !watchTestGroupDisplay) {
                          setValue(
                            "txt_group_display_name",
                            TestGroupFindName?.component_group_name
                          );
                          console.log(
                            "TestGroupFindName..",
                            test_group_club_id
                          );
                        }
                        if (!test_group_club_id && !wtcPrintName) {
                          setValue(
                            "txt_print_name",
                            TestGroupFindName?.component_group_name
                          );
                        }
                      }}
                      label={
                        columns?.ddl_test_component_group?.column_display_name_1
                      }
                    >
                      {getTestComponentGroup?.data?.map(
                        (x: {
                          test_component_group_id: number | null;
                          component_group_name: string | undefined;
                        }) => (
                          <Option
                            key={x?.test_component_group_id}
                            value={x?.test_component_group_id}
                          >
                            {x?.component_group_name}
                          </Option>
                        )
                      )}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.atc_test_component?.column_visibility && (
                  <Grid md={5} sm={5} xs={12}>
                    <AutoCompleteRF<Itypeheader>
                      disabled={wtcGroup ? true : false}
                      label={columns?.atc_test_component?.column_display_name_1}
                      name="atc_test_component"
                      onBlur={(event: React.BaseSyntheticEvent) => {
                        const vData = getValues();
                        console.log("vData??", vData);

                        if (
                          // !getNumericClubByIndex?.test_group_club_id &&
                          !vData?.txt_component_display_name
                        ) {
                          setValue(
                            "txt_component_display_name",
                            event.target.value
                          );
                        }
                        if (
                          // !getNumericClubByIndex?.test_group_club_id &&
                          !vData?.txt_component_print_name
                        ) {
                          setValue(
                            "txt_component_print_name",
                            event.target.value
                          );
                        }
                        if (
                          // getNumericClubByIndex?.test_group_club_id &&
                          !vData?.txt_test_methodology
                        ) {
                          setValue(
                            "txt_test_methodology",
                            wtcTestComponent?.test_method
                          );
                        }
                      }}
                      filterSelectedOptions={true}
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
                        option.test_component_code === value.test_component_code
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
                {wtcTestGroupComponent &&
                  columns?.txt_group_display_name?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={
                          columns?.txt_group_display_name?.column_display_name_1
                        }
                        isRequired={
                          columns?.txt_group_display_name?.column_not_null
                        }
                        rules={fieldValidations("GROUPDISPLAYNAME")}
                        name="txt_group_display_name"
                        title={`${columns?.txt_group_display_name?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}
                {wtcTestGroupComponent &&
                  columns?.txt_print_name?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={columns?.txt_print_name?.column_display_name_1}
                        isRequired={columns?.txt_print_name?.column_not_null}
                        rules={fieldValidations("PRINTNAME")}
                        name="txt_print_name"
                        title={`${columns?.txt_print_name?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}

                {wtcTestComponent &&
                  Number(wtcTestComponent?.test_component_id) > 0 &&
                  columns?.txt_component_display_name?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={
                          columns?.txt_component_display_name
                            ?.column_display_name_1
                        }
                        isRequired={
                          columns?.txt_component_display_name?.column_not_null
                        }
                        rules={fieldValidations("COMPONENTDISPLAYNAME")}
                        name="txt_component_display_name"
                        title={`${columns?.txt_component_display_name?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}

                {wtcTestComponent &&
                  Number(wtcTestComponent?.test_component_id) > 0 &&
                  columns?.txt_component_print_name?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={
                          columns?.txt_component_print_name
                            ?.column_display_name_1
                        }
                        isRequired={
                          columns?.txt_component_print_name?.column_not_null
                        }
                        rules={fieldValidations("COMPONENTPRINTNAME")}
                        name="txt_component_print_name"
                        title={`${columns?.txt_component_print_name?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}

                {wtcTestGroupComponent &&
                  columns?.txt_group_methodology?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={
                          columns?.txt_group_methodology?.column_display_name_1
                        }
                        isRequired={
                          columns?.txt_group_methodology?.column_not_null
                        }
                        rules={fieldValidations("GROUPMETHOLOGY")}
                        name="txt_group_methodology"
                        startDecorator={
                          <SwitchRF
                            size="sm"
                            name="swt_group_methodology"
                            sx={{ ...inputStartDecorator1CSS }}
                          ></SwitchRF>
                        }
                        title={`${columns?.txt_group_methodology?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}

                {wtcTestComponent &&
                  Number(wtcTestComponent?.test_component_id) > 0 &&
                  columns?.txt_test_methodology?.column_visibility && (
                    <Grid md={4} sm={4} xs={12}>
                      <InputRF
                        label={
                          columns?.txt_test_methodology?.column_display_name_1
                        }
                        isRequired={
                          columns?.txt_test_methodology?.column_not_null
                        }
                        name="txt_test_methodology"
                        rules={fieldValidations("TESTMETHOLOGY")}
                        startDecorator={
                          <SwitchRF
                            size="sm"
                            name="swt_test_methodology"
                            sx={{ ...inputStartDecorator1CSS }}
                          ></SwitchRF>
                        }
                        title={`${columns?.txt_test_methodology?.column_tool_tip}`}
                      ></InputRF>
                    </Grid>
                  )}

                {columns?.swt_status?.column_visibility && (
                  <Grid
                    xs={10}
                    sm={10}
                    md={10}
                    sx={{ display: "flex", justifyContent: "flex-start" }}
                  >
                    <Stack
                      direction={"column"}
                      sx={{
                        display: "flex",
                      }}
                    >
                      <FormLabelAT>
                        {columns?.swt_status?.column_display_name_1}
                      </FormLabelAT>
                      <SwitchRF
                        title={`${columns?.swt_status?.column_tool_tip}`}
                        sx={{ display: "flex", alignSelf: "start" }}
                        size="sm"
                        name="swt_status"
                        startDecorator={
                          columns?.swt_status?.column_display_name_2
                        }
                        endDecorator={
                          columns?.swt_status?.column_display_name_3
                        }
                      ></SwitchRF>
                    </Stack>
                  </Grid>
                )}
                {columns?.btn_add_update?.column_visibility && (
                  <Grid
                    md={1.5}
                    sm={2}
                    xs={2}
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "flex-end",
                    }}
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
                  </Grid>
                )}
                {columns?.club_list?.column_visibility && (
                  <Grid xs={12} md={12} rowGap={2}>
                    <Typography level="body-sm">
                      {columns?.club_list?.column_display_name_1}
                    </Typography>
                    <Dms_component_master_numeric_club_list_segment
                      columns={columns}
                      editIndex={editIndex}
                      onEdit={handleEdit}
                      testComponentData={testComponentData?.data}
                      tabIndex={Number(props?.tabIndex)}
                    ></Dms_component_master_numeric_club_list_segment>
                  </Grid>
                )}
              </Grid>
            </TabPanel>
          )}
          {columns?.special_instruction?.column_visibility && (
            <TabPanel value={1}>
              <Dms_component_master_special_instruction_segment
                showNormal={true}
                showAbnormal={true}
                tabIndex={Number(props?.tabIndex)}
              ></Dms_component_master_special_instruction_segment>
            </TabPanel>
          )}
        </Tabs>
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_component_master_numeric_club_segment);
Dms_component_master_numeric_club_segment.displayName =
  "Dms_component_master_numeric_club_segment";
