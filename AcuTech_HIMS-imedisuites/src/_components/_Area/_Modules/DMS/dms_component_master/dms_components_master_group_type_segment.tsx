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
import Dms_group_type_gender_seg from "./dms_group_type_gender_seg";
import Dms_group_type_tab_seg from "./dms_group_type_tab_seg";
type AdditionalFieldType =
  | "SEQUENCENO"
  | "TESTCOMPONENT"
  | "METHOLOGY"
  | "DISPLAYNAME";


export interface ITestComponent {
  test_component_id: number | null;
  test_component_code: string;
  item_id: number | null;
  test_component_print_name: string;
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
const Dms_components_master_group_type_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {

  const genderRef = React.useRef<IGender>(null);
  const tabRef = React.useRef(null);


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
      let res = await GetUserFormRuleEP("group_type");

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
                (f_tabs.tab_internal_control_id as unknown) as "tab_group_type"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_group_type"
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

  let columns = segmentColValues?.tab_group_type?.columns;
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

        <Dms_group_type_gender_seg handleOnTab={props?.handleOnTab} tabIndex={props?.tabIndex} ref={genderRef} />

      </Grid>
      <Stack sx={{ mt: 0.5 }}>
        <Dms_group_type_tab_seg segmentColValues={segmentColValues} tabIndex={props?.tabIndex} columns={columns} ref={tabRef} test_component_id={props?.test_component_id} specialInstruction={props?.specialInstruction} />
      </Stack>
    </Grid>

  );
};
export default React.memo(Dms_components_master_group_type_segment);
Dms_components_master_group_type_segment.displayName =
  "Dms_components_master_group_type_segment";
