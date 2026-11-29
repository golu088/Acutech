"use client";
import * as React from "react";
import { Button, Grid, Stack } from "@mui/joy";
import Pus_supplier_basic_info_segment, {
  ISupplierBasicInfoDefault,
} from "./pus_supplier_basic_info_segment";
import Pus_supplier_aditional_info_segment from "./pus_supplier_aditional_info_segment";
import { QueryObserverResult, useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { ISupplierFormTabs } from "./ISupplier_from_section";
import { toast } from "react-toastify";
import {
  GetSupplierDetailsEP,
  InsertUpdateSupplierEP,
} from "@acutech_WEP_MASTER/HCS/pus_suppliersWEB/pus_suppliersWEB";
import Pus_supplier_location_tabs_segment from "./pus_supplier_location_tabs_segment";
import { v4 as uuidv4 } from "uuid";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { useSupplierSection } from "./pus_supplier_form_section_store";
import { FormProvider, useForm } from "react-hook-form";
import ReplayIcon from "@mui/icons-material/Replay";
import ButtonContainer, {
  buttonCodes,
} from "../../../_Containers/ButtonContainer";
import Pus_supplier_form_navigator_sgm from "./pus_supplier_form_navigator_sgm";
import Loader1 from "../../../../_Layouts/Loader1";
import NavigatorContainer from "@acutech_CONTAINTER/NavigatorContainer";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import {
  checkTransformCode,
  isParseISODate,
} from "@acutech_utils/appConstants";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { ISupplierLocationAddessDefault } from "./pus_supplier_location_address_segment";
import { ISupplierLocationBankDefault } from "./pus_supplier_location_bank_details_segment";
import { ISupplierLocationTermNotesDefault } from "./pus_supplier_location_term_segment";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
interface IProps {
  supplier_id: number;
  userPermission: IPermissionData | undefined;
}
export type IData = {
  isValidated: boolean;
  params: ISupplierBasicInfoDefault;
};
type ISupplierBasicInfoRef = {
  getData(): IData;
  clearAll(): boolean;
};
type ISupplierAditionalInfoRef = {
  getData(): IData;
  clearAll(): boolean;
};

interface ISupplierList {
  supplier_location_id: number;
  txt_supplier_name: string;
  swt_is_primary: boolean;
}
interface IRefetchListRef {
  getData: () => Promise<void>;
}
interface chechLocationVailidateRef {
  getData(): {
    termNotesValide: {
      data: ISupplierLocationTermNotesDefault;
      isValidated: boolean;
      valid: boolean;
    };
    valideAddress: {
      isValidated: boolean;
      data: ISupplierLocationAddessDefault;
    };
    termConditionValide: {
      isValidated: boolean;
    };
    valideContact: {
      isValidated: boolean;
    };
    valideBank: {
      data: ISupplierLocationBankDefault;
      isValidated: boolean;
    };
  };
}

const Pus_supplier_basic_info_section = (props: IProps) => {
  const [editIndex, setEditIndex] = React.useState<number | null>(null);
  const chechLocationVailidateRef = React.useRef<chechLocationVailidateRef>(
    null,
  );
  const refetchListRef = React.useRef<IRefetchListRef>(null);
  // const locationFocusRef = React.useRef()
  const supplierSectionStore = useSupplierSection();
  const storeLocationTabList = supplierSectionStore.getlocationList();
  console.log("storeLocationTabList..", storeLocationTabList);

  const SupplierBasicInfoRef = React.useRef<ISupplierBasicInfoRef>(null);
  const SupplierAditionalInfoRef = React.useRef<ISupplierAditionalInfoRef>(
    null,
  );
  const [supplierId, setSupplierId] = React.useState(props?.supplier_id);
  const formMethods = useForm({});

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

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
    isNavigator: false,
  });
  const {
    data: GetSupplierDetails,
    refetch: refetchSupplierDetails,
  } = useQuery({
    queryKey: ["supplierIdKey", supplierId],
    enabled: supplierId > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetSupplierDetailsEP(supplierId, true);
    },
  });
  console.log("GetSupplierDetails*", GetSupplierDetails?.data);
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  React.useEffect(() => {
    const myEffectFun = async () => {
      if (
        GetSupplierDetails?.data &&
        GetSupplierDetails?.data[0].supplier_location_list &&
        supplierSectionStore?.bulkSetLocationTabList
      ) {
        await supplierSectionStore.bulkSetLocationTabList(
          GetSupplierDetails?.data[0].supplier_location_list,
        );
      }
    };
    myEffectFun();
  }, [GetSupplierDetails?.data]);

  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (supplierSectionStore?.clearStoreAll) {
        await supplierSectionStore?.clearStoreAll();
      }
      if (props?.supplier_id > 0) {
        setSupplierId(props?.supplier_id);
        refetchSupplierDetails();
      }
    };
    myEffectFun2();
  }, [props?.supplier_id]);

  const mBasicDetails = React.useMemo(() => {
    if (
      GetSupplierDetails &&
      GetSupplierDetails.data &&
      GetSupplierDetails?.data[0]
    ) {
      const vBasic = GetSupplierDetails?.data[0];
      return {
        txt_supplier_id: vBasic.txt_supplier_id,
        txt_supplier_name: vBasic.txt_supplier_name,
        txt_supplier_number: vBasic.txt_supplier_number,
        ddl_supplier_type_id: vBasic.ddl_supplier_type_id,
        txt_supplier_code: vBasic.txt_supplier_code,
        txt_supplier_display_name: vBasic.txt_supplier_display_name,
        swt_status: vBasic.swt_status,
      };
    }
  }, [GetSupplierDetails?.data]);

  const mAdditionalDetails = React.useMemo(() => {
    if (
      GetSupplierDetails &&
      GetSupplierDetails.data &&
      GetSupplierDetails?.data[0]
    ) {
      const vAdditional = GetSupplierDetails?.data[0];
      return {
        txt_description: vAdditional.txt_description,
        ddl_related_customer_name_id: vAdditional.ddl_related_customer_name_id,
        ddl_related_employee_name_id: vAdditional.ddl_related_employee_name_id,
        ddl_parent_supplier_name_id: vAdditional.ddl_parent_supplier_name_id,
        txt_no_of_employee: vAdditional.txt_no_of_employee,
        dt_year_of_establishment: isParseISODate(
          vAdditional.dt_year_of_establishment,
        ),
        txt_revenue: vAdditional.txt_revenue,
        txt_bussiness_details: vAdditional.txt_bussiness_details,
        txt_url: vAdditional.txt_url,
        txt_original_system_reference:
          vAdditional.txt_original_system_reference,
        txt_supplier_reference_number:
          vAdditional.txt_supplier_reference_number,
        img_supplier_photo: vAdditional.img_supplier_photo,
        atc_commodity: vAdditional.atc_commodity
          ? vAdditional.atc_commodity
          : [],
      };
    }
  }, [GetSupplierDetails?.data]);

  const mLocationTabList = React.useMemo(() => {
    if (
      GetSupplierDetails &&
      GetSupplierDetails.data &&
      GetSupplierDetails?.data[0].supplier_location_list
    ) {
      const vLocationTabList =
        GetSupplierDetails?.data[0].supplier_location_list;
      return vLocationTabList;
    }
  }, [GetSupplierDetails?.data]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["SupplierFormKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("pus_supplier_form");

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
  const segmentColValues: ISupplierFormTabs | undefined = React.useMemo(() => {
    const segmentValues: ISupplierFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_supplier_basic_info"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_supplier_basic_info"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as ISupplierFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as ISupplierFormTabs;
    }
  }, [formData]);

  const [tabIndex, setTabIndex] = React.useState<number>(0);

  const handleTabChange = React.useCallback(
    async (
      event: React.SyntheticEvent | null,
      newValue: number | string | null,
    ) => {
      let formData = await SupplierAditionalInfoRef?.current?.getData();
      console.log("isValidate", newValue);

      if (!formData?.isValidated) {
        return false;
      } else {
        if (typeof newValue === "number") {
          setTabIndex(newValue);
        }
      }
    },
    [],
  );

  const handleOnSave = async () => {
    console.log(
      "chechLocationVailidateRef",
      chechLocationVailidateRef?.current?.getData(),
    );
    let resData = { action: "error", data: null };

    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const supplierBasicInfoDetails = await SupplierBasicInfoRef.current?.getData();
    // if (!supplierBasicInfoDetails?.isValidated) {
    //     return
    // }
    if (
      supplierBasicInfoDetails === undefined ||
      supplierBasicInfoDetails === null ||
      supplierBasicInfoDetails.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const paramData = supplierBasicInfoDetails.params;

    const supplierAditionalInfoDetails = await SupplierAditionalInfoRef.current?.getData();
    if (!supplierAditionalInfoDetails?.isValidated) {
      return;
    }
    const additionalParamData = supplierAditionalInfoDetails.params;
    const vValideLocation = await chechLocationVailidateRef?.current?.getData();
    if (
      vValideLocation?.valideAddress?.isValidated === false ||
      vValideLocation?.termConditionValide?.isValidated === false ||
      vValideLocation?.termNotesValide?.isValidated === false ||
      vValideLocation?.valideContact?.isValidated === false ||
      vValideLocation?.valideBank?.isValidated === false
    ) {
      return;
    }
    const jsonObj = {
      flag_for: "string",
      json_pus_supplier: JSON.stringify([
        {
          reference_id: uuidv4(),
          txt_supplier_id: supplierId,
          // ...paramData,
          txt_supplier_name: paramData.txt_supplier_name,
          txt_supplier_number: paramData.txt_supplier_number,
          ddl_supplier_type_id: paramData.ddl_supplier_type_id,
          txt_supplier_code: checkTransformCode(paramData.txt_supplier_code),
          txt_supplier_display_name: paramData.txt_supplier_display_name,
          swt_status: paramData.swt_status,
          isNew: paramData.isNew,
          ...additionalParamData,
          supplier_location_list: [...storeLocationTabList],
        },
      ]),
      supplier_image: paramData.img_supplier_image
        ? paramData.img_supplier_image
        : "",
      web_page_url: "PUS/pus_supplier",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "string",
    };
    console.log("jsonObj", jsonObj);

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateSupplierEP(jsonObj);
      toast[res.action as "success"](res?.title);
      // if (res.action as 'success') {
      // locationFocusRef?.current?.getFocus()
      // }

      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
      if (res.data.supplier_id) {
        if (supplierId === res.data?.supplier_id) {
          await refetchSupplierDetails();
        } else {
          setSupplierId(res.data?.supplier_id);
        }
      }

      resData = { ...res };
    } catch (error) {
      toast.error("something went wrong");
      resData = { action: "error", data: null };
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
    return resData;
  };

  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string,
  ) => {
    if (flag === "SAVE") {
      const cResSaveData = await handleOnSave();
      if (cResSaveData && cResSaveData.action === "success") {
        await refetchListRef?.current?.getData();
      }

      // locationFocusRef?.current?.getFocus()
      // console.log('locationFocusRef?.current?.getFocus()', locationFocusRef?.current?.getFocus());
    }
    if (flag === "NEW") {
      setSectionProperties((prev) => ({ ...prev, isNewLoading: true }));
      window.history.replaceState(null, "", window.location.pathname);
      SupplierBasicInfoRef.current?.clearAll();
      SupplierAditionalInfoRef.current?.clearAll();
      supplierSectionStore.clearStoreAll();
      setSupplierId(0);
      setEditIndex(null);
      setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
    }
  };

  const onHandleItemClick = React.useCallback(
    (pSupplierID: number, index: number | null) => {
      // setSupplierId(pSupplierID);
      setEditIndex(index);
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
    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer renderFilters={undefined} renderMain={undefined}>
                {/* <Divider></Divider> */}

                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer
                    P_ButtonSet={{
                      isNewVisible: true,
                      isSaveVisible: getPermission?.add_allowed,
                      isSaveandNewVisible: true,
                      isNewLoading: sectionProperty.isNewLoading,
                      // isSaveLoading: sectionProperty.isSavingLoading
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
                {segmentColValues?.tab_supplier_basic_info?.tab_visibility && (
                  <Grid
                    xs={12}
                    md={12}
                    sm={12}
                    sx={{
                      order:
                        segmentColValues?.tab_supplier_basic_info
                          ?.tab_sequence_no,
                    }}
                  >
                    <Pus_supplier_basic_info_segment
                      tab_supplier_basic_info={
                        segmentColValues?.tab_supplier_basic_info
                      }
                      supplier_id={supplierId}
                      ref={SupplierBasicInfoRef}
                      supplierBasicDetails={mBasicDetails}
                    ></Pus_supplier_basic_info_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_supplier_aditional_info
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    md={12}
                    sm={12}
                    sx={{
                      order:
                        segmentColValues?.tab_supplier_aditional_info
                          ?.tab_sequence_no,
                    }}
                  >
                    <Pus_supplier_aditional_info_segment
                      tab_supplier_aditional_info={
                        segmentColValues?.tab_supplier_aditional_info
                      }
                      ref={SupplierAditionalInfoRef}
                      tabIndex={tabIndex}
                      handleTabChange={handleTabChange}
                      additionalDetails={mAdditionalDetails}
                      supplier_id={supplierId}
                    ></Pus_supplier_aditional_info_segment>
                  </Grid>
                )}
                {segmentColValues?.tab_supplier_location_info
                  ?.tab_visibility && (
                  <Grid
                    xs={12}
                    md={12}
                    sm={12}
                    sx={{
                      order:
                        segmentColValues?.tab_supplier_location_info
                          ?.tab_sequence_no,
                    }}
                  >
                    <Pus_supplier_location_tabs_segment
                      locationTabList={mLocationTabList}
                      tab_supplier_location_info={
                        segmentColValues?.tab_supplier_location_info
                      }
                      supplier_id={supplierId}
                      ref={chechLocationVailidateRef}
                    ></Pus_supplier_location_tabs_segment>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
          <NavigatorContainer>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Pus_supplier_form_navigator_sgm
                onHandleItemClick={onHandleItemClick}
                ref={refetchListRef}
                editIndex={editIndex}
              ></Pus_supplier_form_navigator_sgm>
            </ErrorBoundary>
          </NavigatorContainer>
        </Stack>
      )}
    </FormProvider>
  );
};
export default React.memo(Pus_supplier_basic_info_section);

Pus_supplier_basic_info_section.displayName = "Pus_supplier_basic_info_section";
