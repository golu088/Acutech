"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Button, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import Hcs_patient_sponsor_details_segment, {
  ICustomerData,
  ISponsorDetail,
} from "./hcs_patient_sponsor_details_segment";
import Hcs_patient_details_tab_segment from "./hcs_patient_details_tab_segment";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Hcs_sponsor_details_template_segment, {
  ISponsorDetailOneRes,
} from "../hcs_templates/hcs_sponsor_details_template_segment";
import { IPatientDetailsTabs } from "./Ihcs_patient_sponsor_details_section";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import Hcs_save_popup_segment from "./hcs_save_popup_segment";
import { v4 as uuidv4 } from "uuid";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Image from "next/image";
import HandshakeIcon from "@mui/icons-material/Handshake";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { GetEncounterBilledToDetailsEP } from "@acutech_WEP_FORMS/EMR/emr_encounter_billed_toWEB/emr_encounter_billed_toWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import PatientSearchRF, { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { useRouter } from "next/navigation";
ModuleRegistry.registerModules([AllCommunityModule]);
export type IData = {
  isValidated: boolean;
  params: ISponsorDetail;
};

export type IPatientSponsorDetailsRef = {
  getData(): Promise<IData>;
  clearAll(): boolean;
};
export type IPatientDetailsRef = {
  getData(): JSON;
  clearAll(): boolean;
};
export type IPatientDetailsTabRef = {
  getData(): JSON;
  clearAll(): boolean;
};
interface Iprop {
  patient_encounter_id: number;
  userPermission: IPermissionData | undefined;
  bill_type?: string;
}
export interface ISegmentProperty1 {
  patient_encounter_id: number;
  patient_id: number;
  admin_number: string;
  isloading: boolean;
}
export interface ISegmentProperty2 {
  isloading: boolean;
  customer_location_id: number;
  customer_id: number;
}
export interface IPatientSponsor {
  atc_search_result?: IRegistrationSearchReasult;

}
const initValues: IPatientSponsor = {
  atc_search_result: { search_flag: "admission", patient_details: null },

};
const HCS_patient_sponsor_details_section = (props: Iprop) => {
  const Sectionstore = useStoreSection();
  const router = useRouter();
  const referenceID = Sectionstore.getcommon_reference_id().reference_id;
  const PatientSponsorDetailsRef = React.useRef<IPatientSponsorDetailsRef>(
    null,
  );
  const PatientDetailsTabRef = React.useRef<IPatientDetailsTabRef>(null);
  const patient_encounter_id = React.useMemo(
    () => props?.patient_encounter_id,
    [props?.patient_encounter_id]
  );
  const [EncounterbilledId, setEncounterbilledId] = React.useState<
    number | null
  >(patient_encounter_id);
  const [segmentProperties, setSegmentProperties] = React.useState({
    issaveModelShow: false,
    reafresToken: uuidv4(),
  });
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const [segmentProperties1, setSegmentProperty] = React.useState<
    ISegmentProperty1
  >({
    patient_encounter_id: 0,
    patient_id: 0,
    admin_number: "",
    isloading: false,
  });
  const [segmentProperties2, setSegmentProperty2] = React.useState<
    ISegmentProperty2
  >({
    customer_location_id: 0,
    customer_id: 0,
    isloading: false,
  });

  const [data, setData] = React.useState<ICustomerData>({
    customer_name: "",
    tpa_reference_id: "",
    customer_id: 0,
    encounter_billed_to_id: 0,
  });
  const [location, setLocation] = React.useState<Number>();
  const [type, setType] = React.useState<string>();
  const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1 | null>(null);
  const [mpatientsSponsorDetail, setMpatientsSponsorDetail] = React.useState<any>(null);
  const [sponsordetails, setSponsorDetails] = React.useState<ISponsorDetailOneRes | null>(null)
  const userSelectedRef = React.useRef<{
    customer_id: number;
    location_id: number;
  }>({ customer_id: 0, location_id: 0 });

  const lastBoundKeyRef = React.useRef<string>("");
  const pushedUrlRef = React.useRef<string>("");

  const [isBinding, setIsBinding] = React.useState(false);

  const formMethods = useForm<IPatientSponsor>({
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
  const WatchPatient = watch("atc_search_result");
  const patient_detail = WatchPatient?.patient_details;
  React.useEffect(() => {
    if (patient_encounter_id > 0) {
      setEncounterbilledId(patient_encounter_id);
    }
  }, [patient_encounter_id]);

  const {
    data: BilledDetails,
    isFetching: isBillDataFetching,
    isLoading: isBillDataLoading,
    isRefetching: isRefechingData,
    refetch: refetchOnSearch,
  } = useQuery({
    queryKey: [
      "EncounterBilledDetails",
      EncounterbilledId,
      segmentProperties2.customer_id,
      segmentProperties2.customer_location_id,
    ],
    enabled: Number(EncounterbilledId) > 0 || props?.patient_encounter_id > 0,
    queryFn: async () => {
      const json_filter = {
        customer_id: Number(segmentProperties2.customer_id) || Number(data?.customer_id),
        customer_location_id: Number(location) || Number(segmentProperties2.customer_location_id),
      };
      return await GetEncounterBilledToDetailsEP(
        Number(EncounterbilledId) || Number(props?.patient_encounter_id) || "",
        "",
        true,
        5,
        1,
        JSON.stringify(json_filter) ?? '',
      );
    },
  });
  React.useEffect(() => {
    if (isBillDataFetching || isBillDataLoading || isRefechingData) {
      setIsBinding(true);
    }
  }, [isBillDataFetching, isBillDataLoading, isRefechingData]);

  React.useEffect(() => {

    if (Number(EncounterbilledId) && Number(EncounterbilledId) > 0 && patientDetail) {
      const vPatient =
      {
        "patient_id": patientDetail?.patient_id ?? 0,
        "registation_no": "",
        "patient_name": "",
        "gender": "",
        "age": "",
        "avtar": "",
        "patient_encounter_id": EncounterbilledId || patientDetail?.patient_encounter_id || 0,
        "admission_number": patientDetail?.admission_number ?? "",
        "patient_bed_id": 0,
        "billing_header_id": patientDetail?.billing_header_id ?? 0
      }


      setValue("atc_search_result", {
        search_flag: "admission",
        patient_details: vPatient as any,
      });


    }
  }, [Number(EncounterbilledId), patientDetail, setValue]);
  React.useEffect(() => {
    const bindData = async () => {
      if (!BilledDetails?.data?.length) {
        setIsBinding(false);
        return;
      }

      setIsBinding(true);

      const billedDetail = BilledDetails.data[0];

      const apiCustomerId =
        billedDetail?.ddl_sponsor_name_id?.[0]?.customer_id ??
        billedDetail?.ddl_tpa_id?.[0]?.customer_id ??
        0;

      const apiLocationId = billedDetail?.ddl_location_id ?? 0;

      const selectedCustomerId = userSelectedRef.current.customer_id;
      const selectedLocationId = userSelectedRef.current.location_id;

      const sponsorKey = `${EncounterbilledId}-${apiCustomerId}-${apiLocationId}`;

      // Sponsor bind only first time
      if (lastSponsorBindIdRef.current !== sponsorKey) {
        lastSponsorBindIdRef.current = sponsorKey;

        setMpatientsSponsorDetail({
          billing_header_id: billedDetail?.billing_header_id,
          ddl_location_id: billedDetail?.ddl_location_id,
          ddl_sponsor_name_id: billedDetail?.ddl_sponsor_name_id,
          ddl_tpa_id: billedDetail?.ddl_tpa_id,
          ddl_type_id: billedDetail?.ddl_type_id,
        });

        // -------- Plan Reference Bind (First Time Only) --------
        if (billedDetail.ddl_tpa_id?.length > 0) {
          if (billedDetail.ddl_tpa_id[0]?.customer_id === null) {
            const sponsorList = (billedDetail.ddl_sponsor_name_id ?? [])
              .filter((item: ICustomer) => item != null)
              .map((item: ICustomer) => ({
                ...item,
                customer_name: item.customer_name ?? "",
                tpa_reference_id: uuidv4(),
                patient_sponsor_detail_reference_id: referenceID,
                encounter_billed_to_id: 0,
              }));

            Sectionstore.setjson_plan_reference_id(0, sponsorList);
          } else {
            const tpaList = (billedDetail.ddl_tpa_id ?? [])
              .filter((item: ICustomer) => item != null)
              .map((item: ICustomer) => ({
                ...item,
                customer_name: item.customer_name ?? "",
                tpa_reference_id: uuidv4(),
                patient_sponsor_detail_reference_id: referenceID,
                encounter_billed_to_id: 0,
              }));

            Sectionstore.setjson_plan_reference_id(0, tpaList);
          }
        } else {
          Sectionstore.setjson_plan_reference_id(0, []);
        }
      }

      const isMatched =
        selectedCustomerId === 0 ||
        (selectedCustomerId === apiCustomerId &&
          selectedLocationId === apiLocationId);

      if (isMatched) {
        Sectionstore.deletejson_authorized_detail_list();

        await Sectionstore.bulkSetAllPlanDetail(
          billedDetail?.json_plan_details ?? []
        );
      } else {
        await Sectionstore.bulkSetAllPlanDetail([]);

        Sectionstore.deletejson_authorized_detail_list();

        // Plan Reference ko clear mat karo.
        // Ye first bind wala hi rahega.
      }

      setIsBinding(false);
    };

    bindData();
  }, [BilledDetails?.data, EncounterbilledId]);

  const mPlandetail = React.useMemo(() => {
    if (BilledDetails?.data?.length > 0) {
      const billedDetail = BilledDetails.data[0];

      const apiCustomerId =
        billedDetail?.ddl_sponsor_name_id?.[0]?.customer_id
        ?? billedDetail?.ddl_tpa_id?.[0]?.customer_id
        ?? 0;
      const apiLocationId = billedDetail?.ddl_location_id ?? 0;


      const isMatched =
        userSelectedRef.current.customer_id === 0 ||
        (
          userSelectedRef.current.customer_id === apiCustomerId &&
          userSelectedRef.current.location_id === apiLocationId
        );

      return isMatched
        ? billedDetail?.json_plan_details
        : [];

    }
    return null;
  }, [BilledDetails, props?.patient_encounter_id]);


  const lastSponsorBindIdRef = React.useRef<string>("");

  React.useEffect(() => {
    setMpatientsSponsorDetail(null);
    lastSponsorBindIdRef.current = "";
    lastBoundKeyRef.current = "";
  }, [patient_encounter_id]);

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const handleOnNew = (async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      sectionKey: uuidv4(),
    }));
    await PatientSponsorDetailsRef.current?.clearAll();
    setPatientsDetail(null);
    setSponsorDetails(null);
    reset(initValues);
    setSegmentProperty({
      patient_encounter_id: 0,
      patient_id: 0,
      admin_number: "",
      isloading: false,
    });
    setSegmentProperty2({
      customer_location_id: 0,
      customer_id: 0,
      isloading: false,
    });
    setData({
      customer_name: "",
      tpa_reference_id: "",
      customer_id: 0,
      encounter_billed_to_id: 0,
    });
    setLocation(undefined);
    setType(undefined);
    setEncounterbilledId(null);
    setMpatientsSponsorDetail(null);
    setIsBinding(false);
    userSelectedRef.current = { customer_id: 0, location_id: 0 };


    lastBoundKeyRef.current = "";
    pushedUrlRef.current = "";
    await Sectionstore.clearStoreAll();


    if (Sectionstore?.bulkSetAllPlanDetail) {
      await Sectionstore.bulkSetAllPlanDetail([]);
    }

    setSectionProperties((prevState) => ({
      ...prevState,
      sectionKey: uuidv4(),
      isNewLoading: false,
    }));

  });
  const handleOnClick = async (flag: string) => {
    if (flag == "SAVE") {
      PatientSponsorDetailsRef.current?.getData().then((result: IData) => {
        if (result && result.isValidated) {
          setSegmentProperties({ ...segmentProperties, issaveModelShow: true });
        }
      });
    } else if (flag == "NEW") {
      handleOnNew()
      window.history.replaceState(null, "", window.location.pathname);
    }

  };
  const OnhandleData = React.useCallback(async () => {
    const data = await PatientSponsorDetailsRef.current?.getData();
    return data ? { isValidated: data.isValidated, params: data.params } : null;
  }, []);

  const onHandlePopupClose = React.useCallback((refresh?: string) => {
    setSegmentProperties({ ...segmentProperties, issaveModelShow: false });
    if (refresh !== '') {
      setSegmentProperties({ ...segmentProperties, issaveModelShow: false, reafresToken: uuidv4(), });
    }
  }, [segmentProperties.issaveModelShow]);

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["SponsorDetailsKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_patient_sponsor_details");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues:
    | IPatientDetailsTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IPatientDetailsTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_patient_sponsor_master_details"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_patient_sponsor_master_details"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IPatientDetailsTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IPatientDetailsTabs;
      }
    }, [formData]);
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "SponsorDetailDataQuery",
      "HCS_patient_sponsor_details_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const handleGetpatientDetail = React.useCallback(
    (vPatientData: IPatientTemplateRes1) => {
      setPatientsDetail(vPatientData);
      setSegmentProperty((prev) => ({
        ...prev,
        patient_encounter_id: vPatientData.patient_encounter_id,
        patient_id: vPatientData.patient_id,
      }));
    },
    [],
  );


  const previousEncounterRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (!patient_detail) return;
    if (
      !patient_detail.patient_encounter_id ||
      !patient_detail.billing_header_id
    ) {
      handleOnNew();
      router.replace("/HCS/hcs_patient_sponsor_details", {
        scroll: false,
      });
      previousEncounterRef.current = null;
      return;
    }
    if (previousEncounterRef.current !== patient_detail.patient_encounter_id) {

      previousEncounterRef.current = patient_detail.patient_encounter_id;

      router.replace(
        `/HCS/hcs_patient_sponsor_details?patient_encounter_id=${patient_detail.patient_encounter_id}&bill_type=IPD`,
        { scroll: false }
      );
    }

  }, [
    patient_detail?.patient_encounter_id,
    patient_detail?.billing_header_id,
  ]);

  React.useEffect(() => {
    if (!patient_detail) return;
    if (Number(EncounterbilledId) === Number(patient_detail.patient_encounter_id)) {
      return;
    }
    setEncounterbilledId(Number(patient_detail.patient_encounter_id));
    setSegmentProperty((prev) => ({
      ...prev,
      patient_encounter_id: Number(patient_detail?.patient_encounter_id),
      patient_id: Number(patient_detail?.patient_id ?? 0),
    }));
  }, [patient_detail?.patient_encounter_id, patient_detail?.patient_id])

  const handleGetsponsorDetail = React.useCallback(
    (sponsordetail: ISponsorDetailOneRes) => {
      setSponsorDetails(sponsordetail)
      setSegmentProperty2((prev) => ({
        ...prev,
        customer_id: sponsordetail?.customer_id ?? 0,
        customer_location_id: Number(sponsordetail?.customer_location_id) ?? 0,
      }));
    },
    [segmentProperties2, sponsordetails],

  );
  const tpaData = React.useCallback(async (tpaData: ICustomerData) => {
    if (tpaData !== null) {
      userSelectedRef.current.customer_id = tpaData.customer_id ?? 0;
      return setData(tpaData);
    }
  }, [data]);

  const customerlocation = React.useCallback(async (location: Number) => {
    userSelectedRef.current.location_id = Number(location) ?? 0;
    return setLocation(Number(location) ?? 0);
  }, [location]);

  const typeData = React.useCallback(async (TypeData: string) => {
    return setType(TypeData);
  }, [type]);


  const isSectionDataLoading =
    isBillDataFetching || isBillDataLoading || isRefechingData || isBinding;

  if (isAuthLoading === true || (isFormLoading === true && isFormError === false)) {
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
              <Stack sx={{ flexDirection: "column", gap: "12px", flex: 1 }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid container sx={{ ...containerSpacing2CSS }} md={7} >

                      <Grid sm={8} xs={12} md={6}>

                        <PatientSearchRF
                          apiFn={() => {
                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=FOR_ADMISSION`;
                          }}
                          name="atc_search_result"
                          label="Admission No"
                          showmsg={"Admisission Number"}
                          startdisabled={true}
                          Flag="FOR_ADDMITTED_ADMISSION"
                        // disabled={Number(paymentId) ? true : false}
                        />

                      </Grid>


                    </Grid>
                    <ButtonContainer
                      P_ButtonSet={{
                        isSaveVisible: getPermission?.add_allowed,
                        isNewVisible: true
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
                  {segmentColValues?.tab_patient_details?.tab_visibility && (
                    <Grid
                      xs={12}
                      sx={{
                        order:
                          segmentColValues?.tab_patient_details
                            ?.tab_sequence_no,
                      }}
                    >
                      {/* <LayoutSet1
                                                title={segmentColValues?.tab_patient_details?.tab_display_name_1}
                                                widgetIcon={<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg"></Image>}> */}
                      <LayoutSet2
                        sx={{ height: "unset", margin: "unset" }}
                        title={
                          Number(patientDetail?.patient_id) > 0
                            ? patientDetail?.patient_name
                            : segmentColValues?.tab_patient_details
                              ?.tab_display_name_1
                        }
                        subtitle={
                          <>
                            {patientDetail?.admission_number && (
                              <React.Fragment>
                                <Tooltip arrow title={"Admission Number"}>
                                  <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_number}</span>
                                </Tooltip>
                                {" "}
                                ( <Tooltip arrow title={"Admission Date"}>
                                  <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_date}</span>
                                </Tooltip>)
                              </React.Fragment>
                            )}

                            {patientDetail?.customer_number && (
                              <>
                                {" | "}
                                <Tooltip arrow title={"Company Name"}>
                                  <Typography>
                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.customer_name}</span>
                                    {" "}
                                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.customer_number}</span>)
                                  </Typography>
                                </Tooltip>

                              </>
                            )}

                            {patientDetail?.bed_number && (
                              <>
                                {" | "}
                                <Tooltip arrow title={"Bed Number ( Category )"}>
                                  <Typography>
                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.bed_number}</span>
                                    {" "}
                                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.facility_name}</span>)
                                  </Typography>

                                </Tooltip>

                              </>
                            )}

                          </>
                        }
                        widgetIcon={
                          patientDetail?.gender?.toUpperCase() == "MALE" ? (
                            <SVG_Male_Icon fontColor="#077263" />
                          ) : patientDetail?.gender?.toUpperCase() ==
                            "FEMALE" ? (
                            <SVG_Female_Icon fontColor="#077263" />
                          ) : !patientDetail?.gender ? (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          ) : (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          )
                        }
                      >
                        <Fds_patient_admitted_details_segment1
                          handleGetpatientDetail={handleGetpatientDetail}
                          patient_id={0}
                          patient_encounter_id={
                            segmentProperties1.patient_encounter_id
                              ? Number(segmentProperties1.patient_encounter_id)
                              : Number(EncounterbilledId)
                          }
                          reafresToken={segmentProperties?.reafresToken}
                        ></Fds_patient_admitted_details_segment1>
                      </LayoutSet2>
                    </Grid>
                  )}
                  {segmentColValues?.tab_patient_sponsor_master_details
                    ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_patient_sponsor_master_details
                              ?.tab_sequence_no,
                        }}
                      >
                        <Hcs_patient_sponsor_details_segment
                          segmentProperties1={segmentProperties1}
                          tpaData={tpaData}
                          customerlocation={customerlocation}
                          typeData={typeData}
                          patientsSponsorDetail={mpatientsSponsorDetail}
                          setSegmentProperty2={setSegmentProperty2}
                          setData={setData}
                          setLocation={setLocation}
                          tab_patient_sponsor_master_details={
                            segmentColValues?.tab_patient_sponsor_master_details
                          }
                          patient_encounter_id={props?.patient_encounter_id}
                          ref={PatientSponsorDetailsRef}
                        ></Hcs_patient_sponsor_details_segment>
                      </Grid>
                    )}
                  {segmentColValues?.tab_sponsor_details_template
                    ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_sponsor_details_template
                              ?.tab_sequence_no,
                        }}
                      >
                        <LayoutSet2
                          title="Sponsor Details"

                          subtitle={
                            <>


                              {sponsordetails?.customer_name && (
                                <>

                                  <Tooltip arrow title={"Company Name"}>
                                    <Typography>
                                      <span style={{ fontWeight: "bold" }}>{sponsordetails?.customer_name}</span>
                                      {" "}
                                      (<span style={{ fontWeight: "bold" }}>{sponsordetails?.customer_type}</span>)
                                    </Typography>
                                  </Tooltip>

                                </>
                              )}

                              {sponsordetails?.customer_location_name && (
                                <>
                                  {" | "}
                                  <Tooltip arrow title={"Location"}>
                                    <Typography>
                                      <span style={{ fontWeight: "bold" }}>{sponsordetails?.customer_location_name}</span>

                                    </Typography>

                                  </Tooltip>

                                </>
                              )}

                            </>
                          }
                          widgetIcon={
                            <HandshakeIcon
                              sx={{ color: "#007475" }}
                            ></HandshakeIcon>
                          }
                        >
                          <Hcs_sponsor_details_template_segment
                            customer_id={
                              Number(segmentProperties2.customer_id) > 0
                                ? Number(segmentProperties2.customer_id)
                                : Number(data?.customer_id) > 0
                                  ? Number(data?.customer_id)
                                  : 0
                            }
                            customer_location_id={
                              Number(segmentProperties2.customer_location_id) > 0
                                ? Number(segmentProperties2.customer_location_id)
                                : Number(location) > 0
                                  ? Number(location)
                                  : 0
                            }
                            handleGetsponsorDetail={handleGetsponsorDetail}

                          ></Hcs_sponsor_details_template_segment>
                        </LayoutSet2>
                      </Grid>
                    )}
                  {segmentColValues?.tab_patient_details_tab
                    ?.tab_visibility && (
                      <Grid
                        xs={12}
                        sx={{
                          order:
                            segmentColValues?.tab_patient_details_tab
                              ?.tab_sequence_no,
                        }}
                      >
                        <Hcs_patient_details_tab_segment
                          isLoading={isBillDataFetching || isBillDataLoading}
                          type={type}
                          billing_header_id={
                            mpatientsSponsorDetail?.billing_header_id
                          }
                          planDetail={mPlandetail}
                          data={data?.customer_name}
                          segmentProperties1={segmentProperties1}
                          tab_patient_plan_details={
                            segmentColValues?.tab_patient_plan_details
                          }
                          tab_patient_authorization_details={
                            segmentColValues?.tab_patient_authorization_details
                          }
                          tab_sponsor_authorization_popup={
                            segmentColValues?.tab_sponsor_authorization_popup
                          }
                          tab_receipt_details={
                            segmentColValues?.tab_receipt_details
                          }
                          tab_return_details={
                            segmentColValues?.tab_return_details
                          }
                          ref={PatientDetailsTabRef}
                          patient_encounter_id={props?.patient_encounter_id}
                        ></Hcs_patient_details_tab_segment>
                      </Grid>
                    )}
                </Grid>
                {segmentColValues?.tab_save_popup?.tab_visibility && (
                  <Grid xs={12}>
                    {segmentProperties?.issaveModelShow && (
                      <Hcs_save_popup_segment
                        billing_header_id={
                          mpatientsSponsorDetail?.billing_header_id
                        }
                        patient_encounter_id={EncounterbilledId}
                        data={data?.customer_id}
                        location={Number(location)}
                        OnhandleData={OnhandleData}
                        onHandlePopupClose={onHandlePopupClose}
                        segmentProperties1={segmentProperties1}
                        tab_save_popup={segmentColValues?.tab_save_popup}
                        setEncounterbilledId={setEncounterbilledId}
                        refetchOnSearch={refetchOnSearch}
                        patientDetailentry={patientDetail ?? null}
                      ></Hcs_save_popup_segment>
                    )}
                  </Grid>
                )}
              </Stack>
            </ErrorBoundary>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(HCS_patient_sponsor_details_section);
HCS_patient_sponsor_details_section.displayName =
  "HCS_patient_sponsor_details_section";