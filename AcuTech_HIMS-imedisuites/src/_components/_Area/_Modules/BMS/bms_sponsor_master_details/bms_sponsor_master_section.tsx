"use client";
import { Button, Grid, Stack } from "@mui/joy";
import * as React from "react";
import { SxProps } from "@mui/joy/styles/types";
import BMS_sponsor_details_segment from "./bms_sponsor_details_segment";
import BMS_sponsor_master_addinfo_segment from "./bms_sponsor_master_addinfo_segment";
import BMS_sponsor_master_location_details_segment from "./bms_sponsor_master_location_details_segment";
import {
  IAggrementTab,
  ICommodity,
  ISponsorMasterTabs,
} from "./Ibms_sponsor_master_section";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  containerSpacing2CSS,
  headerStackFluid1CSS
} from "@acutech_appearance/customStyle";
import { useSponsorSection } from "./bms_sponsor_master_section_store";
import {
  GetSponsorDetailsEP,
  InsertUpdateSponsorEP,
} from "@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB";
import { toast } from "react-toastify";
import { FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from "@mui/icons-material/Replay";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import Bms_sponsor_master_navigator_sgm from "./bms_sponsor_master_navigator_sgm";
import {
  checkTransformCode,
  FormatDateTIME,
} from "@acutech_utils/appConstants";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
export type IData = {
  isValidated: boolean;
  params: {
    txt_sponsor_code: string;
    img_sponsor_photo: string;
  };
};

export type IAddtionaldata = {
  isValidated?: boolean;
  data?: JSON;
};
export type ISponsorMasterDetailsRef = {
  getData(): IData;
  clearAll(): boolean;
};
export type ISponsorAditionalInfoRef = {
  getData(): {
    length: number;
    0: {
      data?: JSON;
      isValidated?: boolean;
    };
    1: {
      data?: JSON;
      isValidated?: boolean;
    };
    2: {
      data?: JSON;
      isValidated?: boolean;
    };
    3: {
      data?: { atc_commodity?: ICommodity[] | null | undefined };
      isValidated?: boolean;
    };
    4: {
      data?: IAggrementTab[];
      isValidated?: boolean;
    };
  };
  clearAll(): boolean;
};
export type ISponsorLocationDetailsRef = {
  getData(): {
    address: {
      isValidated: boolean;
    };
    additional: {
      isValidated: boolean;
    };
    contact: {
      isValidated: boolean;
    };
    bank: {
      isValidated: boolean;
    };
    discount: {
      isValidated: boolean;
    };
    Term: {
      isValidated: boolean;
    };
  };
  clearAll(): boolean;
};
interface Iprop {
  userPermission: IPermissionData | undefined;
  sponsor_id: number;
}

const BMS_sponsor_master_section = (props: Iprop) => {
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const sponsorSectionstore = useSponsorSection();
  const storeLocationTabList = sponsorSectionstore.getjson_bms_sponsor_location_list();
  const storeContactList = sponsorSectionstore.getjson_bms_contact_info_list();
  const storeTermlist = sponsorSectionstore.getjson_terms_note_list();
  const discountrule = sponsorSectionstore.getjson_bms_discount_rule();
  // console.log('storeContactList', storeContactList);
  const SponsorMasterDetailsRef = React.useRef<ISponsorMasterDetailsRef>(null);
  const SponsorAditionalInfoRef = React.useRef<ISponsorAditionalInfoRef>(null);
  const SponsorLocationDetailsRef = React.useRef<ISponsorLocationDetailsRef>(
    null,
  );
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isReadyForReload: false,
    isNavigator: false,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [SponsorId, setSponsorId] = React.useState(props?.sponsor_id);
  const [refersh, setRefersh] = React.useState();
  const {
    isLoading: isDetailsLoading,
    error: DetailsErrors,
    data: SponsorData,
    refetch: sponsordataref,
  } = useQuery({
    queryKey: ["SponsorDetails", SponsorId],
    enabled: SponsorId > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetSponsorDetailsEP(SponsorId, true);
    },
  });
  console.log("SponsorData", SponsorData);
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (sponsorSectionstore?.clearStoreAll) {
        await sponsorSectionstore?.clearStoreAll();
      }
      if (props?.sponsor_id > 0) {
        setSponsorId(props?.sponsor_id);
        sponsordataref();
      }
    };
    myEffectFun2();
  }, [props?.sponsor_id]);

  React.useEffect(() => {
    if (SponsorData?.data !== null && SponsorData?.data) {
      setCheckSelected(false);
    }
  }, [SponsorData?.data]);

  const formMethods = useForm({
    mode: "onBlur",
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["SponsorMasterKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      // debugger;
      let res = await GetUserFormRuleEP("bms_sponsor_master");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });
  console.log("checkSelected===1", checkSelected);
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "SponsorMasterFormDataQuery",
      "bms_sponsor_master_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues: ISponsorMasterTabs | undefined = React.useMemo(() => {
    const segmentValues: ISponsorMasterTabs = {};
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_sponsor_master_details"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_sponsor_master_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as ISponsorMasterTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as ISponsorMasterTabs;
    }
  }, [formData]);

  // console.log("SponsorData", SponsorData);

  React.useEffect(() => {
    const myEffectFun = async () => {
      debugger;
      if (sponsorSectionstore?.bulkSetJson_bms_sponsor_location_list) {
        await sponsorSectionstore.bulkSetJson_bms_sponsor_location_list(
          SponsorData?.data?.sponsor_location_list,
        );
      }
    };
    myEffectFun();
  }, [SponsorData?.data?.sponsor_location_list]);

  const handleOnClick = async (flag: string) => {
    if (flag == "SAVE") {
      handleOnSave();
    }
    if (flag === "NEW") {
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: true,
        isNavigator: false,
      }));
      setSponsorId(0);
      window.history.replaceState(null, "", window.location.pathname);
      SponsorMasterDetailsRef.current?.clearAll();
      SponsorAditionalInfoRef.current?.clearAll();
      // SponsorLocationDetailsRef.current?.clearAll();
      sponsorSectionstore.clearStoreAll();
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: false,
        isNavigator: false,
      }));
      setCheckSelected(true);
    }
  };
  const handleOnSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const sponsor_reference_id = sponsorSectionstore.getcommon_reference_id()
      .reference_id;
    const SponsorMasterDetails = await SponsorMasterDetailsRef.current?.getData();
    if (
      SponsorMasterDetails === undefined ||
      SponsorMasterDetails === null ||
      SponsorMasterDetails.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const paramData = SponsorMasterDetails.params;
    const SponsorAditionalInfo = await SponsorAditionalInfoRef.current?.getData();
    console.log("SponsorAditionalInfo", SponsorAditionalInfo);

    let cDiscriptionJson = null;
    if (SponsorAditionalInfo && SponsorAditionalInfo.length > 0) {
      console.log("SponsorAditionalInfo", SponsorAditionalInfo[0].isValidated);

      if (
        SponsorAditionalInfo[0] === undefined ||
        SponsorAditionalInfo[0] === null ||
        SponsorAditionalInfo[0].isValidated === false
      ) {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
      cDiscriptionJson = SponsorAditionalInfo[0].data;
    }
    let cReferenceJson = null;
    if (SponsorAditionalInfo && SponsorAditionalInfo.length > 0) {
      if (
        SponsorAditionalInfo[1] === undefined ||
        SponsorAditionalInfo[1] === null ||
        SponsorAditionalInfo[1].isValidated === false
      ) {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
      cReferenceJson = SponsorAditionalInfo[1].data;
    }
    let cAuthorityJson = null;
    if (SponsorAditionalInfo && SponsorAditionalInfo.length > 1) {
      if (
        SponsorAditionalInfo[2] === undefined ||
        SponsorAditionalInfo[2] === null ||
        SponsorAditionalInfo[2].isValidated === false
      ) {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }
      cAuthorityJson = SponsorAditionalInfo[2].data;
    }
    let cAggrementJson = null;
    if (SponsorAditionalInfo && SponsorAditionalInfo.length > 3) {
      cAggrementJson = SponsorAditionalInfo[4]?.data?.map((x) => ({
        ...x,
        sponsor_reference_id: sponsor_reference_id,
        dt_agreement_start_date_time: FormatDateTIME(
          x.dt_agreement_start_date_time,
        ),
        dt_agreement_end_date_time: FormatDateTIME(
          x.dt_agreement_end_date_time,
        ),
        dt_agreement_next_reneuable_date_time: FormatDateTIME(
          x.dt_agreement_next_reneuable_date_time,
        ),
      }));
    }
    console.log("cAggrementJson", cAggrementJson);

    let cCommodityJson = null;
    if (SponsorAditionalInfo && SponsorAditionalInfo.length > 2) {
      if (
        SponsorAditionalInfo[3] &&
        SponsorAditionalInfo[3]?.data?.atc_commodity
      ) {
        cCommodityJson = SponsorAditionalInfo[3].data.atc_commodity?.map(
          (x) => ({
            ...x,
            sponsor_reference_id: sponsor_reference_id,
            reference_id: uuidv4(),
          }),
        );
      }
    }
    const locationlist = sponsorSectionstore.getjson_bms_sponsor_location_list();
    console.log("locationlist", locationlist);
    let VstoreLocationTabList = [{}];
    if (storeLocationTabList && storeLocationTabList.length > 0) {
      VstoreLocationTabList = storeLocationTabList.map((x) => ({
        ...x,
        sponsor_reference_id: sponsor_reference_id,
      }));
    }
    const SponsorLocationDetails = await SponsorLocationDetailsRef?.current?.getData();
    if (
      SponsorLocationDetails?.address?.isValidated === false ||
      SponsorLocationDetails?.additional?.isValidated === false ||
      SponsorLocationDetails?.Term?.isValidated === false ||
      SponsorLocationDetails?.contact?.isValidated === false ||
      SponsorLocationDetails?.bank?.isValidated === false ||
      SponsorLocationDetails?.discount?.isValidated === false
    ) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const jsonobj = {
      flag_for: "",
      json_bms_sponsor: JSON.stringify([
        {
          ...paramData,
          txt_sponsor_code: checkTransformCode(paramData.txt_sponsor_code),
          ...cDiscriptionJson,
          ...cReferenceJson,
          ...cAuthorityJson,
          reference_id: sponsorSectionstore.getcommon_reference_id()
            .reference_id,
        },
      ]),
      json_bms_commodity: JSON.stringify(cCommodityJson ?? []),
      json_bms_agreement: JSON.stringify(cAggrementJson ?? []),
      json_bms_sponsor_location_list: JSON.stringify(locationlist ?? []),
      json_bms_contact_info_list: JSON.stringify(storeContactList ?? []),
      json_terms_note_list: JSON.stringify(storeTermlist),
      json_discount_notes: JSON.stringify(discountrule),
      sponsor_image: paramData.img_sponsor_photo ?? "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    console.log("jsonData", jsonobj);
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateSponsorEP(jsonobj);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));

      if (res.data?.sponsor_id > 0) {
        const newUrl = `/BMS/bms_sponsor_master_details?sponsor_id=${res.data?.sponsor_id}`;
        window.history.replaceState(null, "", newUrl);
      }

      // if (res.data?.sponsor_id) {
      //     if (SponsorId === res.data?.sponsor_id) {
      //         await sponsordataref();
      //         const newUrl = `/BMS/bms_sponsor_master_details?sponsor_id=${res.data?.sponsor_id}`;
      //         window.history.replaceState(null, "", newUrl);
      //     }
      //     else {
      //         setSponsorId(res.data?.sponsor_id);
      //         if (res.action && res.action === 'success') {
      //             // const a = SponsorMasterDetailsRef.current?.clearAll();
      //             // const b = SponsorAditionalInfoRef.current?.clearAll();
      //             // const c = SponsorLocationDetailsRef.current?.clearAll();
      //             // const d = sponsorSectionstore.clearStoreAll();
      //         }
      //     }
      // }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  const mSponsorDetails = React.useMemo(() => {
    if (SponsorData && SponsorData.data) {
      const vSponsor = SponsorData.data;

      return {
        sponsor_id: vSponsor.sponsor_id,
        img_sponsor_photo: vSponsor.img_sponsor_photo,
        txt_sponsor_name: vSponsor.txt_sponsor_name ?? "",
        txt_sponsor_code: vSponsor.txt_sponsor_code ?? "",
        txt_sponsor_display_name: vSponsor.txt_sponsor_display_name ?? "",
        txt_sponsor_number: vSponsor.txt_sponsor_number ?? "",
        ddl_sponsor_type_id: vSponsor.ddl_sponsor_type_id,
        txt_url: vSponsor.txt_url ?? "",
        swt_status: vSponsor.swt_status,
      };
    }
  }, [SponsorData?.data]);
  console.log("vSponsor", mSponsorDetails);

  const mAddinfo = React.useMemo(() => {
    if (SponsorData && SponsorData.data) {
      const vAddinfo = SponsorData.data;
      return {
        ddl_authorized_signatory_salutation_id:
          vAddinfo.ddl_authorized_signatory_salutation_id,
        txt_authorized_signatory_name:
          vAddinfo.txt_authorized_signatory_name ?? "",
        txt_contact_no: vAddinfo.txt_contact_no ?? "",
        txt_email: vAddinfo.txt_email ?? "",
        txt_description: vAddinfo.txt_description ?? "",
        img_bulding_logo_image: vAddinfo.img_bulding_logo_image,
        txt_sponsor_reference_number:
          vAddinfo.txt_sponsor_reference_number ?? "",
        txt_original_system_reference_number:
          vAddinfo.txt_original_system_reference_number ?? "",
        txt_addinfo_url: vAddinfo.txt_addinfo_url ?? "",
        atc_commodity: vAddinfo.atc_commodity,
        json_bms_agreement: vAddinfo.json_bms_agreement,
      };
    }
  }, [SponsorData?.data]);
  console.log("mAddinfo", mAddinfo);
  const gridItemCSS: SxProps = {
    display: "flex",
  };
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const onHandleItemClick = React.useCallback((pSponsorID: number) => {
    // setSponsorId(pSponsorID);
  }, []);
  // const refetch= React.useCallback(()) => {
  //   setRefersh()
  // }, []);
  if (
    isAuthLoading === true ||
    (isFormLoading === true && isFormError === false)
  ) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}
      ></Loader1>
    );
  }

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isSaveVisible: getPermission?.add_allowed ?? false,
                        isSaveandNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={handleOnClick}
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid
                  key={sectionProperty.sectionKey}
                  container
                  sx={{ ...containerSpacing2CSS }}
                >
                  {segmentColValues?.tab_sponsor_master_details
                    ?.tab_visibility && (
                      <Grid
                        sm={12}
                        xs={12}
                        md={12}
                        sx={{
                          order:
                            segmentColValues?.tab_sponsor_master_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <BMS_sponsor_details_segment
                          SponsorId={SponsorId}
                          SponsorData={mSponsorDetails}
                          tab_sponsor_master_details={
                            segmentColValues?.tab_sponsor_master_details
                          }
                          ref={SponsorMasterDetailsRef}
                        ></BMS_sponsor_details_segment>
                      </Grid>
                    )}
                  {segmentColValues?.tab_sponsor_aditional_info
                    ?.tab_visibility && (
                      <Grid
                        sm={12}
                        xs={12}
                        md={12}
                        sx={{
                          order:
                            segmentColValues?.tab_sponsor_aditional_info
                              ?.tab_sequence_no,
                        }}
                      >
                        <BMS_sponsor_master_addinfo_segment
                          SponsorAddData={mAddinfo}
                          tab_sponsor_aditional_info={
                            segmentColValues?.tab_sponsor_aditional_info
                          }
                          tab_sponsor_addinfo_description={
                            segmentColValues?.tab_sponsor_addinfo_description
                          }
                          tab_sponsor_addinfo_reference={
                            segmentColValues?.tab_sponsor_addinfo_reference
                          }
                          tab_sponsor_addinfo_commodity={
                            segmentColValues?.tab_sponsor_addinfo_commodity
                          }
                          tab_sponsor_addinfo_aggrement={
                            segmentColValues?.tab_sponsor_addinfo_aggrement
                          }
                          tab_sponsor_addinfo_aurthority={
                            segmentColValues?.tab_sponsor_addinfo_aurthority
                          }
                          ref={SponsorAditionalInfoRef}
                        ></BMS_sponsor_master_addinfo_segment>
                      </Grid>
                    )}
                  {/* <ErrorBoundary fallback={<div>Something went wrong...!</div>}> */}
                  {segmentColValues?.tab_sponsor_location_details
                    ?.tab_visibility && (
                      <Grid
                        sm={12}
                        xs={12}
                        md={12}
                        sx={{
                          order:
                            segmentColValues?.tab_sponsor_location_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <BMS_sponsor_master_location_details_segment
                          sponsor_id={SponsorData?.data?.sponsor_id}
                          locationTabList={
                            SponsorData?.data?.sponsor_location_list
                          }
                          tab_sponsor_location_details={
                            segmentColValues?.tab_sponsor_location_details
                          }
                          tab_sponsor_location_address={
                            segmentColValues?.tab_sponsor_location_address
                          }
                          tab_sponsor_location_addinfo={
                            segmentColValues?.tab_sponsor_location_addinfo
                          }
                          tab_sponsor_location_termcondition={
                            segmentColValues?.tab_sponsor_location_termcondition
                          }
                          tab_sponsor_termcondition_invoice={
                            segmentColValues?.tab_sponsor_termcondition_invoice
                          }
                          tab_sponsor_termcondition_tax={
                            segmentColValues?.tab_sponsor_termcondition_tax
                          }
                          tab_sponsor_termcondition_account={
                            segmentColValues?.tab_sponsor_termcondition_account
                          }
                          tab_sponsor_termcondition_termnotes={
                            segmentColValues?.tab_sponsor_termcondition_termnotes
                          }
                          tab_sponsor_location_contactinfo={
                            segmentColValues?.tab_sponsor_location_contactinfo
                          }
                          tab_sponsor_location_bankdetails={
                            segmentColValues?.tab_sponsor_location_bankdetails
                          }
                          tab_sponsor_location_discountrule={
                            segmentColValues?.tab_sponsor_location_discountrule
                          }
                          tab_sponsor_location_pricelistitem={
                            segmentColValues?.tab_sponsor_location_pricelistitem
                          }
                          ref={SponsorLocationDetailsRef}
                        ></BMS_sponsor_master_location_details_segment>
                      </Grid>
                    )}
                  {/* </ErrorBoundary> */}
                </Grid>
              </Stack>
            </ErrorBoundary>
            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Bms_sponsor_master_navigator_sgm
                  onHandleItemClick={onHandleItemClick}
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                  sec_sponsor_id={SponsorId}
                ></Bms_sponsor_master_navigator_sgm>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default BMS_sponsor_master_section;
BMS_sponsor_master_section.displayName = "BMS_sponsor_master_section";
