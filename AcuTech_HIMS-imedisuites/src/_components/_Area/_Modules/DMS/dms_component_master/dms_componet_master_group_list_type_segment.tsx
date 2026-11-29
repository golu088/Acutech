"use client";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import {
  AutocompleteOption,
  Grid,
  IconButton,
  Option,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  Typography,
  tabClasses,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Dms_componet_master_group_list_type_list_segment from "./dms_componet_master_group_list_type_list_segment";
import AddIcon from "@mui/icons-material/Add";
import UpdateIcon from "@mui/icons-material/Update";
import { toast } from "react-toastify";
import Dms_component_master_special_instruction_segment from "./dms_component_master_special_instruction_segment";
import { IGroupTypeFormTabs } from "./IGroup_type";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { IGenderListType, IInstructionform, IlistRef } from "./Idms_components_master";
import * as allVs from "@acutech_utils/validationSchema";
import { v4 as uuidv4 } from "uuid";
import { Itypeheader } from "../dms_test_components_culture_form/IDms_test_components_culture_section";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetTestComponentEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
// import { GetMultipleGroupDetails_GM } from "@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { useComponentMasterSection } from "./dms_component_master_store";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import SelectRF from "@acutech_lib/SelectRF";
import ClickAwayListener from "react-click-away-listener";
import Dms_multiple_group_type_gender_seg from "./dms_multiple_group_type_gender_seg";
import Dms_multiple_group_type_tab_seg from "./dms_multiple_group_type_tab_seg";
type AdditionalFieldType =
  | "SEQUENCENO"
  | "TESTCOMPONENT"
  | "METHOLOGY"
  | "DISPLAYNAME";
export interface IGroupList {
  txt_test_methodology_name?: string,
  atc_test_component_id?: number | null,
  test_component_reference_id: string | number;
  group_type_header_id?: number | null | undefined;
  header_reference_id?: string | number | null;
  line_reference_id?: string | undefined;
  txt_sequence_no_list?: string | number | null;
  txt_test_display_name?: string;
  txt_test_methology_name?: string;
  atc_test_component?: ITestComponent | null;
  swt_status?: boolean;
}
export interface IGroupListType {
  header_reference_id: string,
  test_component_reference_id: string | number;
  line_reference_id: string | undefined;
  txt_sequence_no_list: string | number | null;
  txt_test_display_name: string;
  txt_test_methodology_name: string;
  atc_test_component_id: string | number | null;
  // group_type_line_id: number;
  swt_status: boolean;
  "group_type_header_id"?: number,
  "group_type_line_id"?: number,
}
export interface IGroupeTypeList {
  sequence_no: number | null;
  test_component: string | null;
  status: boolean;
  txt_test_display_name: string;
  txt_test_methology_name: string;
}

export const DefaultValue: IGroupList = {
  txt_sequence_no_list: 1,
  txt_test_display_name: "",
  txt_test_methology_name: "",
  atc_test_component: null,
  swt_status: true,
  line_reference_id: undefined,
  test_component_reference_id: uuidv4(),
  group_type_header_id: undefined,
  header_reference_id: null,
};
export interface ITestComponent {
  test_component_id: number | null;
  test_component_code: string;
  item_id: number | null;
  test_component_print_name: string;
  test_method?: string
}
interface IProps {
  tabIndex: number,
  handleOnTab: (event: React.SyntheticEvent | null, newIndex: number) => Promise<false | undefined>,
  test_component_id: number | null | undefined;
  specialInstruction: React.RefObject<IInstructionform>;
}
export interface IGender {
  getData(): boolean;
}
const Dms_componet_master_group_list_type_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const componentMasterStore = useComponentMasterSection();
  const genderRef = React.useRef<IGender>(null);
  const tabRef = React.useRef(null);

  const formMethods = useForm<IGroupList>({
    defaultValues: DefaultValue,
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
  } = useQuery({
    queryKey: ["groupTypeListFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("group_list_type");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IGroupTypeFormTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IGroupTypeFormTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_group_type_list"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_group_type_list"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }
        return {
          ...(segmentValues as IGroupTypeFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IGroupTypeFormTabs;
      }
    }, [formData]);

  let columns = segmentColValues?.tab_group_type_list?.columns;
  React.useImperativeHandle(
    ref,
    () => ({

      getData: async () => {
        let isValidated = await genderRef?.current?.getData();
        return isValidated;
      },

    }),
    []
  );
  return (
    <Grid container sx={{ display: "flex" }}>
      <Grid
        container
        xs={12}
        sm={12}
        md={12}
        sx={{ ...containerSpacing2CSS }}
      >
        <Dms_multiple_group_type_gender_seg handleOnTab={props?.handleOnTab} tabIndex={props?.tabIndex} ref={genderRef} />

      </Grid>
      <Stack sx={{ mt: 0.5 }}>
        <Dms_multiple_group_type_tab_seg segmentColValues={segmentColValues} tabIndex={props?.tabIndex} columns={columns} ref={tabRef} test_component_id={props?.test_component_id} specialInstruction={props?.specialInstruction} />
      </Stack>
    </Grid>

  );
};
export default React.memo(Dms_componet_master_group_list_type_segment);
Dms_componet_master_group_list_type_segment.displayName =
  "Dms_componet_master_group_list_type_segment";
