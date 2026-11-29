"use client";
import * as React from "react";
import { Grid, Stack } from "@mui/joy";
import { useForm } from "react-hook-form";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer, {
  buttonCodes,
} from "../../../_Containers/ButtonContainer";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { v4 as uuidv4 } from "uuid";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import { ErrorBoundary } from "react-error-boundary";
import Sym_referred_by_master_segment, {
  IReferredByMaster,
} from "./sym_referred_by_master_segment";
import Sym_referred_by_master_navigator_sgm from "./sym_referred_by_master_navigator_sgm";
import Sym_referred_by_master_address_details_segment, {
  IReferredByMasterAddress,
} from "./sym_referred_by_master_address_details_segment";
import Sym_referred_by_master_contact_details_segment, {
  IReferredByMasterContact,
} from "./sym_referred_by_master_contact_details_segment";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { IReferredByMasterTabs } from "./Isym_referred_by_master_sec";
import Loader1 from "../../../../_Layouts/Loader1";

interface IReferredByMasterRef {
  getData: () => {
    isValidated: boolean;
    param: IReferredByMaster;
  };
  clearAll(): boolean;
}
interface IReferredByAddressRef {
  getData: () => {
    isValidated: boolean;
    param: IReferredByMasterAddress;
  };
  clearAll(): boolean;
}
interface IReferredByContactRef {
  getData: () => {
    isValidated: boolean;
    param: IReferredByMasterContact;
  };
  clearAll(): boolean;
}
const SYM_referred_by_master_section = () => {
  const referredByRef = React.useRef<IReferredByMasterRef>(null);
  const referredByAddressRef = React.useRef<IReferredByAddressRef>(null);
  const referredByContactRef = React.useRef<IReferredByContactRef>(null);
  const formMethods = useForm({});
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isUpdate: false,
  });

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const handleOnSave = async () => {
    const referredByData = await referredByRef?.current?.getData();
    // console.log("vData", AddressData);
    // if (!referredByData?.isValidated) {
    //     return
    // }
    const AddressData = await referredByAddressRef?.current?.getData();
    // if (!AddressData?.isValidated) {
    //     return
    // }
    const ContactData = await referredByContactRef?.current?.getData();
    // if (!ContactData?.isValidated) {
    //     return
    // }

    const vData = referredByData?.param;
    console.log("vData", vData);

    const vAddress = AddressData?.param;
    const vContact = ContactData?.param;
    const mergedData = {
      reference_id: uuidv4(),
      referred_by_id: vData?.referred_by_id,
      isNew: vData?.isNew,
      ddl_referredBy_name_salutation_id:
        vData?.ddl_referredBy_name_salutation_id,
      ddl_referred_by_type: vData?.ddl_referred_by_type,
      txt_referred_by_code: vData?.txt_referred_by_code,
      txt_referred_by_name: vData?.txt_referred_by_name,
      txt_referred_by_display_name: vData?.txt_referred_by_display_name,
      swt_status: vData?.swt_status,
      ddl_country_id: vAddress?.ddl_country_id,
      ddl_state_id: vAddress?.ddl_state_id,
      ddl_district_id: vAddress?.ddl_district_id,
      ddl_city_id: vAddress?.ddl_city_id,
      txt_address_line_1: vAddress?.txt_address_line_1,
      txt_address_line_2: vAddress?.txt_address_line_2,
      txt_address_line_3: vAddress?.txt_address_line_3,
      txt_zip_code: vAddress?.txt_zip_code,
      txt_contact_name: vContact?.txt_contact_name,
      ddl_designation: vContact?.ddl_designation,
      txt_cell_phone_no: vContact?.txt_cell_phone_no,
      txt_alternative_cell_no: vContact?.txt_alternative_cell_no,
      txt_email_id: vContact?.txt_email_id,
    };
    const jsonObj = {
      flag_for: "string",
      json_referred_by_master: JSON.stringify(mergedData),
    };
    console.log("mergeData", mergedData);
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
    queryKey: ["ReferredByMasterFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_patient_referred_by");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "SupplierForm",
      "Pus_supplier_basic_info_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues: IReferredByMasterTabs | undefined =
    React.useMemo(() => {
      const segmentValues: IReferredByMasterTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_referred_by"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_referred_by"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IReferredByMasterTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IReferredByMasterTabs;
      }
    }, [formData]);

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "SAVE") {
      handleOnSave();
    } else if (flag === "NEW") {
      window.history.replaceState(null, "", window.location.pathname);
      referredByRef?.current?.clearAll();
      referredByAddressRef?.current?.clearAll();
      referredByContactRef?.current?.clearAll();
    }
  };

  const onHandleItemClick = React.useCallback(
    (pDiseaseID: number, index: number | null) => {
      // setDiseaseId(pDiseaseID);
      // setSelectNav(index)
    },
    [],
  );

  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  return (
    <Stack sx={{ flexDirection: "row", gap: "12px" }}>
      <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
          <ActionContainer renderFilters={undefined} renderMain={undefined}>
            <Stack about="actionstack" sx={headerStackFluid1CSS}>
              <ButtonContainer
                P_ButtonSet={{
                  isNewVisible: true,
                  isSaveVisible: true,
                  isSaveandNewVisible: true,
                }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              ></ButtonContainer>
            </Stack>
          </ActionContainer>
          <Grid
            key={sectionProperty.sectionKey}
            container
            sx={{ ...containerSpacing1CSS }}
          >
            {segmentColValues?.tab_referred_by?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Sym_referred_by_master_segment
                  ref={referredByRef}
                  tab_referred_by={segmentColValues?.tab_referred_by}
                />
              </Grid>
            )}
            {segmentColValues?.tab_referred_by_address?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Sym_referred_by_master_address_details_segment
                  ref={referredByAddressRef}
                  tab_referred_by_address={
                    segmentColValues?.tab_referred_by_address
                  }
                />
              </Grid>
            )}
            {segmentColValues?.tab_referred_by_contact?.tab_visibility && (
              <Grid sm={12} xs={12} md={12}>
                <Sym_referred_by_master_contact_details_segment
                  ref={referredByContactRef}
                  tab_referred_by_contact={
                    segmentColValues?.tab_referred_by_contact
                  }
                />
              </Grid>
            )}
          </Grid>
        </Stack>
      </ErrorBoundary>
      <NavigatorContainer>
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_referred_by_master_navigator_sgm />
        </ErrorBoundary>
      </NavigatorContainer>
    </Stack>
  );
};

export default React.memo(SYM_referred_by_master_section);
SYM_referred_by_master_section.displayName = "SYM_referred_by_master_section";
