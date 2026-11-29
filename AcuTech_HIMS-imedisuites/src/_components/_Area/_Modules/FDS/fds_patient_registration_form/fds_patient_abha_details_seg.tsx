"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  DialogContent,
  DialogTitle,
  Divider,
  FormLabel,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Radio,
  radioClasses,
  RadioGroup,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  containerSpacing2CSS,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";

import { IPatientIds, IPhoneInput } from "./IRegistrationForm";
import CreateIcon from "@mui/icons-material/Create";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import Stepper from "@mui/joy/Stepper";
import Step from "@mui/joy/Step";
import StepButton from "@mui/joy/StepButton";
import StepIndicator from "@mui/joy/StepIndicator";
import Check from "@mui/icons-material/Check";
import Fds_patient_abha_search_by_abha_seg from "./fds_patient_abha_search_by_abha_seg";
import Fds_patient_abha_search_by_mobile_sgm from "./fds_patient_abha_search_by_mobile_sgm";
import Fds_patient_abha_search_by_aadhar_seg from "./fds_patient_abha_search_by_aadhar_seg";
import Fds_patient_abha_search_by_aadhar_biometric_seg from "./fds_patient_abha_search_by_aadhar_biometric_seg";
import Fds_patient_abdm_details_form_seg, {
  IABDMForm,
} from "./fds_patient_abdm_details_form_seg";
import { useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IAbdmFormTabs, IAbhaProfile } from "./IAbdm_form_rules";
import Fds_update_ABHA_address_sgm from "./fds_update_ABHA_address_sgm";
import Loader2 from "../../../../_Layouts/Loader2";
import CountTimerCircleAT from "@acutech_lib/CountTimerCircleAT";
import Fds_patient_admitted_details_segment1 from "../fds_templates/fds_patient_admitted_details_segment1";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { useMediaQuery, useTheme } from "@mui/material";
import OtpInputRF from "@acutech_lib/OtpInputRF";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import RadioGroupRF from "@acutech_lib/RadioGroupRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Fds_patient_abha_search_by_abha_address_seg from "./fds_patient_abha_search_by_abha_address_seg";
import { GetAbhaAddressSuggestionEP } from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/create_abha_numberWEB";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import Fds_patient_registration_details_segment2 from "../fds_templates/fds_patient_registration_details_segment2";
interface IFilter {
  tgl_filter: string;
  txt_check_aadhar: string;
  txt_check_mobile: IPhoneInput;
  txt_check_abha: string;
  // txt_otp_value?: number | string;
}
interface IProps {
  patientDetailsData?: any;
  handleAbhaClose: () => void;
  abhaModelOpen: boolean;
  patientIds: IPatientIds;
  handleABDMData: (data: IABDMForm) => void;
}
interface IAbhaByData {
  getData(): Promise<any>;
}
interface IABDMRef {
  getData(): Promise<IABDMForm>;
}
const Fds_patient_abha_details_seg = (props: IProps) => {
  const initValue: IFilter = {
    tgl_filter: "ABHA",
    txt_check_aadhar: "",
    txt_check_abha: "",
    txt_check_mobile: {
      type: "PHONE",
      value: "",
      dialingCode: "+91",
    },
  };
  const formMethods = useForm<IFilter>({
    defaultValues: initValue,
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
  const abhaByRef = React.useRef<IAbhaByData>(null);
  const abdmDetails = React.useRef<IABDMRef>(null);
  const [jsnAbData, setJsnAbData] = React.useState<IAbhaProfile>();
  console.log("jsnAbData--", jsnAbData);
  const filterData = [
    {
      code: "ABHA",
      value: "ABHA",
      title: "ABHA No.",
    },
    {
      code: "ABHA_ADDRESS",
      value: "ABHA_ADDRESS",
      title: "ABHA Add.",
    },
    {
      code: "AADHAR",
      value: "AADHAR",
      title: "Aadhaar",
    },
    {
      code: "MOBILE",
      value: "MOBILE",
      title: "Mobile",
    },
    {
      code: "AADHAR_BIO",
      value: "BIOMETRIC",
      title: "Aadhaar Biometric",
    },
  ];
  const [activeStep, setActiveStep] = React.useState(0);
  const [verifyLoading, setVerifyLoading] = React.useState(false);

  const steps =
    props?.patientIds?.patient_id > 0 ? ["0", "1"] : ["0", "1", "2"];

  const filtWatch = watch("tgl_filter");
  // console.log("txt_otp_value", getValues("txt_otp_value"), filtWatch)
  const {
    data: abdmData,
    isError: isAbdmError,
    isFetching: isAbdmFetching,
    isRefetching: isAbdmRefetching,
    isLoading: isAbdmLoading,
  } = useQuery({
    queryKey: ["abdmDetails"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("fds_abdm_details");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IAbdmFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IAbdmFormTabs = {};
    if (!isAbdmError && abdmData) {
      for (const [, value] of Object.entries(abdmData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_abha_details_sec"
            ] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              let ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_abha_details_sec"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }
      return {
        ...(segmentValues as IAbdmFormTabs),
        column_form_rule_id: abdmData?.column_form_rule_id as Number,
        form_name: abdmData?.form_name as string,
        display_name: abdmData?.display_name as string,
      } as IAbdmFormTabs;
    }
  }, [abdmData]);
  const handleVerfy = async () => {
    setActiveStep(1);
  };
  const [isNew, setIsNew] = React.useState(false);
  const [patientdata, setPatientData] = React.useState<IABDMForm>();
  const [transactionId, setTransactionID] = React.useState<string>();
  const [fetchSuggestion, setFetchSuggestion] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  console.log("patientdata", fetchSuggestion, transactionId, patientdata);

  const [tokenNumber, setTokenNumber] = React.useState("");

  const tokenCallback = (token: string) => {
    setTokenNumber(token);
  };

  const abhaLoading = React.useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);
  const abhaDetailCallback = React.useCallback(
    (data: IAbhaProfile, txnId: string) => {
      setJsnAbData(data);
      setTransactionID(txnId);
    },
    [],
  );
  const isNewCallback = React.useCallback((isNew: boolean) => {
    setIsNew(isNew);
  }, []);
  console.log("segmentColValues==1", props?.patientDetailsData);

  const {
    isLoading: isSuggestionLoading,
    error: SuggestionError,
    data: SuggestionData,
    isFetching: isSuggestionFetching,
  } = useQuery({
    queryKey: ["suggestion", transactionId],
    queryFn: async () => {
      return await GetAbhaAddressSuggestionEP(String(transactionId));
    },
    enabled: fetchSuggestion,
  });

  React.useEffect(() => {
    if (isSuggestionLoading || isSuggestionFetching) {
      setVerifyLoading(true);
      setActiveStep(2);
    } else {
      setVerifyLoading(false);
    }
  }, [isSuggestionLoading, isSuggestionFetching]);
  const [submitLoading, setSubmitLoading] = React.useState<boolean>(false);
  const submitHandle = async () => {
    setSubmitLoading(true);
    const data = (await abdmDetails?.current?.getData()) as IABDMForm;
    console.log("abdmDetails", data);

    if (props?.patientIds?.patient_id > 0) {
      props?.handleABDMData(data);
      props?.handleAbhaClose();
    }

    setPatientData(data);
    setFetchSuggestion(true);
    setSubmitLoading(false);
  };

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [checkOption, setCheckOption] = React.useState("");
  const filteredData =
    checkOption === "CREATE_ABHA"
      ? filterData?.filter(
        (x) =>
          x?.code !== "ABHA_ADDRESS" &&
          x?.code !== "ABHA" &&
          x?.code !== "MOBILE",
      )
      : filterData;
  // props?.patientIds?.patient_id === 0
  //   ? filterData?.filter((item) => item?.code !== "MOBILE")
  //   : filterData;
  React.useEffect(() => {
    if (props?.patientIds?.patient_id === 0) {
      setValue("tgl_filter", "AADHAR");
    } else {
      setValue("tgl_filter", "ABHA");
    }
  }, [props?.patientIds?.patient_id]);
  console.log("isLoading--", isLoading);
  React.useEffect(() => {
    if (jsnAbData === undefined || jsnAbData === null) {
      setIsLoading(true);
    }
    if (jsnAbData !== undefined || jsnAbData !== null) {
      setIsLoading(false);
    }
  }, [jsnAbData]);
  React.useEffect(() => {
    if (checkOption === "CREATE_ABHA") {
      setValue("tgl_filter", "AADHAR");
    }
  }, [checkOption]);

  const createABHACallback = React.useCallback(() => {
    setCheckOption("CREATE_ABHA");
    setValue("tgl_filter", "AADHAR");
  }, []);
  const [beneficaryName, setBeneficaryName] = React.useState("");
  const beneficaryCallback = React.useCallback((name: string) => {
    setBeneficaryName(name);
  }, []);
  React.useEffect(() => {
    if (checkOption === "VERIFY_ABHA") {
      setBeneficaryName("");
    }
  }, [checkOption]);
  return (
    <FormProvider {...formMethods}>
      <Modal
        open={props?.abhaModelOpen}
        slotProps={{
          root: {
            id: "modal_play",
          },
        }}
      >
        <ModalDialog
          size="sm"
          layout={fullScreen ? "fullscreen" : "center"}
          sx={{
            paddingLeft: 0,
          }}
        >
          <LayoutSet1
            title={
              checkOption === "CREATE_ABHA"
                ? "Create Your ABHA"
                : checkOption === "VERIFY_ABHA"
                  ? "Verify Your ABHA"
                  : (segmentColValues?.tab_abha_details_sec
                    ?.tab_display_name_1 ?? "")
            }
            toolbar={
              <ModalClose onClick={() => props?.handleAbhaClose()} size="lg" />
            }
          >
            {/* <DialogTitle
              sx={{
                paddingRight: { xs: "6px", md: "10px" },
                paddingLeft: { xs: "4px", md: "15px" },
                color: "#20a6bb",
                fontSize: "1rem",
              }}
            >
             
            </DialogTitle> */}
            <DialogContent
              sx={{
                width: { xs: "100vw", md: "80vw", lg: "65vw" },
                overflowX: "hidden",
                paddingRight: { xs: "6px", md: "10px" },
                paddingLeft: { xs: "4px", md: "15px" },
              }}
            >
              {checkOption === "" ? (
                <Grid xs={12} container sx={containerSpacing2CSS}>
                  <Grid xs={6}>
                    <Stack
                      onClick={() => setCheckOption("CREATE_ABHA")}
                      sx={{ cursor: "pointer" }}
                    >
                      <Card>
                        <CardContent sx={{ p: 0, width: "100%" }}>
                          <Stack
                            direction="row"
                            alignItems="start"
                            sx={{
                              px: 2,
                              width: "100%",
                              height: "40px",
                              gap: 1,
                            }}
                          >
                            {/* <Typography> */}
                            <BorderColorIcon color="primary" />
                            {/* </Typography> */}
                            <Stack
                              direction="column"
                              alignItems="start"
                              justifyContent="space-evenly"
                            >
                              <Typography
                                level="title-sm"
                                sx={{
                                  whiteSpace: "nowrap",
                                  display: "flex",
                                }}
                              >
                                {"  "}
                                Create ABHA
                              </Typography>
                              <Typography level="body-xs">
                                Create your ABHA using your Aadhaar Number.
                              </Typography>
                            </Stack>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Stack>
                  </Grid>
                  <Grid xs={6}>
                    <Stack
                      onClick={() => setCheckOption("VERIFY_ABHA")}
                      sx={{ cursor: "pointer" }}
                    >
                      {" "}
                      <Card>
                        <CardContent sx={{ p: 0, width: "100%" }}>
                          <Stack
                            direction="row"
                            alignItems="start"
                            sx={{
                              px: 2,
                              width: "100%",
                              height: "40px",
                              gap: 1,
                            }}
                          >
                            <VerifiedUserIcon color="primary" />
                            <Stack
                              direction="column"
                              alignItems="start"
                              justifyContent="space-between"
                            >
                              <Typography
                                level="title-sm"
                                sx={{
                                  whiteSpace: "nowrap",
                                  display: "flex",
                                }}
                              >
                                ABHA Verification
                              </Typography>
                              <Typography level="body-xs">
                                Verify your ABHA using your ABHA Number / ABHA
                                Address / Aadhaar Number / Mobile Number.
                              </Typography>
                            </Stack>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Stack>
                  </Grid>
                </Grid>
              ) : (
                <Grid xs={12}>
                  {props?.patientIds?.patient_id > 0 && (
                    <LayoutSet1
                      title={
                        props?.patientDetailsData
                          ? props?.patientDetailsData?.[0]?.full_name
                          : "Patients Detail"
                      }
                      subtitle={
                        <Typography>
                          {" "}
                          <Tooltip arrow title={"UHID"}>
                            <span>
                              {props?.patientDetailsData?.[0]?.txt_reg_no}
                            </span>
                          </Tooltip>
                        </Typography>
                      }
                      widgetIcon={
                        props?.patientDetailsData ? (
                          props?.patientDetailsData?.[0]?.ddl_gender_code?.toUpperCase() ===
                            "MALE" ? (
                            <SVG_Male_Icon fontColor="#077263" />
                          ) : props?.patientDetailsData?.[0]?.ddl_gender_code?.toUpperCase() ===
                            "FEMALE" ? (
                            <SVG_Female_Icon fontColor="#077263" />
                          ) : (
                            <Image
                              width={20}
                              height={20}
                              alt="Patient"
                              src="/images/patient_img.svg"
                            />
                          )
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
                      <Fds_patient_registration_details_segment2
                        patient_id={Number(props?.patientIds?.patient_id) ?? 0}
                      ></Fds_patient_registration_details_segment2>
                    </LayoutSet1>
                  )}
                  <LayoutSet1
                    sx={LayoutBorderRemove}
                    title={
                      ""
                      // segmentColValues?.tab_abha_details_sec?.tab_display_name_1 ?? ""
                    }
                    isLoading={isAbdmLoading}
                    showDivider={false}
                  >
                    <Grid container sx={containerSpacing2CSS}>
                      {segmentColValues?.tab_abha_details_sec?.columns
                        ?.stepper_view.column_visibility && (
                          <Grid
                            xs={12}
                            display={"flex"}
                            justifyContent={"center"}
                          >
                            <Stepper sx={{ width: "100%" }}>
                              {steps?.map((step, index) => (
                                <Step
                                  key={step}
                                  indicator={
                                    <StepIndicator
                                      variant={
                                        activeStep <= index ? "soft" : "solid"
                                      }
                                      color={
                                        activeStep < index ? "neutral" : "primary"
                                      }
                                    >
                                      {activeStep <= index ? (
                                        index + 1
                                      ) : (
                                        <Check />
                                      )}
                                    </StepIndicator>
                                  }
                                  sx={[
                                    activeStep > index &&
                                    index !== 2 && {
                                      "&::after": {
                                        bgcolor: "primary.solidBg",
                                      },
                                    },
                                  ]}
                                >
                                  <StepButton
                                    onClick={() => {
                                      index !== 1 && setActiveStep(index);
                                    }}
                                  ></StepButton>
                                </Step>
                              ))}
                            </Stepper>
                          </Grid>
                        )}

                      {segmentColValues?.tab_abha_details_sec?.columns
                        ?.tgl_search_abha_by.column_visibility &&
                        activeStep === 0 && (
                          <Grid xs={12} sm={6}>
                            <RadioGroupRF
                              name="tgl_filter"
                              label={
                                segmentColValues?.tab_abha_details_sec?.columns
                                  ?.tgl_search_abha_by.column_display_name_1 ??
                                ""
                              }
                              title={
                                segmentColValues?.tab_abha_details_sec?.columns
                                  ?.tgl_search_abha_by.column_tool_tip ?? ""
                              }
                            >
                              {filteredData?.map((x, index) => (
                                <Sheet
                                  key={x?.code}
                                  variant={"outlined"}
                                  sx={
                                    filtWatch === x?.value
                                      ? {
                                        borderRadius: "md",
                                        boxShadow: "sm",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: "6px",
                                        p: 2,
                                        minWidth: 70,
                                        paddingBlock: "4px",

                                        backgroundColor: "#188293",
                                      }
                                      : {
                                        borderRadius: "md",
                                        boxShadow: "sm",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        gap: "6px",
                                        p: 2,
                                        paddingBlock: "4px",
                                        minWidth: 70,
                                      }
                                  }
                                >
                                  <Radio
                                    // sx={{ display: "none" }}
                                    id={x?.value}
                                    value={x?.value}
                                  />
                                  <Avatar variant="soft" size="sm">
                                    {x?.value === "MOBILE" ? (
                                      <LocalPhoneIcon fontSize="small" />
                                    ) : x?.value === "AADHAR" ? (
                                      <FingerprintIcon fontSize="small" />
                                    ) : x?.value === "ABHA" ? (
                                      <PermIdentityIcon fontSize="small" />
                                    ) : x?.value === "ABHA_ADDRESS" ? (
                                      "@"
                                    ) : (
                                      ""
                                    )}
                                  </Avatar>
                                  <FormLabelAT
                                    // htmlFor={x?.value}
                                    // sx={
                                    //   filtWatch === x?.value && { color: "white" }
                                    // }
                                    sx={
                                      filtWatch === x?.value
                                        ? { color: "white" }
                                        : { color: "black" }
                                    }
                                  >
                                    {x?.title}
                                  </FormLabelAT>
                                </Sheet>
                              ))}
                            </RadioGroupRF>
                          </Grid>
                        )}

                      {segmentColValues?.tab_abha_by_abha_num?.tab_visibility &&
                        filtWatch === "ABHA" &&
                        activeStep === 0 && (
                          <Grid xs={12} sm={6} sx={{ margin: "auto" }}>
                            <Fds_patient_abha_search_by_abha_seg
                              ref={abhaByRef}
                              abhaDetailCallback={abhaDetailCallback}
                              columns={
                                segmentColValues?.tab_abha_by_abha_num?.columns
                              }
                              handleVerfy={handleVerfy}
                              abhaLoading={abhaLoading}
                              checkOption={checkOption}
                              createABHACallback={createABHACallback}
                              tokenCallback={tokenCallback}
                            />
                          </Grid>
                        )}
                      {segmentColValues?.tab_abha_by_aadhar_num
                        ?.tab_visibility &&
                        filtWatch === "AADHAR" &&
                        activeStep === 0 && (
                          <Grid xs={12} sm={6} sx={{ margin: "auto" }}>
                            <Fds_patient_abha_search_by_aadhar_seg
                              columns={
                                segmentColValues?.tab_abha_by_aadhar_num
                                  ?.columns
                              }
                              handleVerfy={handleVerfy}
                              abhaDetailCallback={abhaDetailCallback}
                              patientIds={props?.patientIds}
                              isNewCallback={isNewCallback}
                              checkOption={checkOption}
                              createABHACallback={createABHACallback}
                              beneficaryCallback={beneficaryCallback}
                              tokenCallback={tokenCallback}
                            />
                          </Grid>
                        )}
                      {segmentColValues?.tab_abha_by_aadhar_num
                        ?.tab_visibility &&
                        filtWatch === "BIOMETRIC" &&
                        activeStep === 0 && (
                          <Grid xs={12} sm={6} sx={{ margin: "auto" }}>
                            <Fds_patient_abha_search_by_aadhar_biometric_seg
                              columns={
                                segmentColValues?.tab_abha_by_aadhar_num
                                  ?.columns
                              }
                              handleVerfy={handleVerfy}
                              abhaDetailCallback={abhaDetailCallback}
                              patientIds={props?.patientIds}
                              isNewCallback={isNewCallback}
                              checkOption={checkOption}
                              createABHACallback={createABHACallback}
                              beneficaryCallback={beneficaryCallback}
                              tokenCallback={tokenCallback}
                            />
                          </Grid>
                        )}
                      {segmentColValues?.tab_abha_by_mobile_num
                        ?.tab_visibility &&
                        filtWatch === "MOBILE" &&
                        activeStep === 0 && (
                          <Grid xs={12} sm={6} sx={{ margin: "auto" }}>
                            <Fds_patient_abha_search_by_mobile_sgm
                              columns={
                                segmentColValues?.tab_abha_by_mobile_num
                                  ?.columns
                              }
                              handleVerfy={handleVerfy}
                              abhaDetailCallback={abhaDetailCallback}
                              patientIds={props?.patientIds}
                              checkOption={checkOption}
                              createABHACallback={createABHACallback}
                              tokenCallback={tokenCallback}
                            />
                          </Grid>
                        )}

                      {filtWatch === "ABHA_ADDRESS" && activeStep === 0 && (
                        <Grid xs={12} sm={6} sx={{ margin: "auto" }}>
                          {" "}
                          <Fds_patient_abha_search_by_abha_address_seg
                            ref={abhaByRef}
                            abhaDetailCallback={abhaDetailCallback}
                            handleVerfy={handleVerfy}
                            abhaLoading={abhaLoading}
                            checkOption={checkOption}
                            createABHACallback={createABHACallback}
                            tokenCallback={tokenCallback}
                          />
                        </Grid>
                      )}
                      {activeStep === 0 && (
                        <Grid xs={12}>
                          <Button
                            startDecorator={<ArrowBackIcon fontSize="small" />}
                            onClick={() => setCheckOption("")}
                            variant="soft"
                            color="danger"
                          >
                            Back
                          </Button>
                        </Grid>
                      )}
                      {segmentColValues?.tab_abdm_details_form
                        ?.tab_visibility &&
                        activeStep === 1 && (
                          <Grid xs={12} container sx={containerSpacing2CSS}>
                            <Loader2
                              sx={{
                                display: Boolean(
                                  isLoading || jsnAbData === undefined,
                                )
                                  ? "flex"
                                  : "none",
                              }}
                              msg={`Loading's data ..`}
                            ></Loader2>
                            <Grid
                              xs={12}
                              sx={{
                                ...containerSpacing2CSS,
                                visibility: Boolean(
                                  isLoading || jsnAbData === undefined,
                                )
                                  ? "hidden"
                                  : "visible",
                              }}
                            >
                              <Fds_patient_abdm_details_form_seg
                                ref={abdmDetails}
                                columns={
                                  segmentColValues?.tab_abdm_details_form
                                }
                                patientDetailsData={props?.patientDetailsData}
                                jsnAbData={jsnAbData}
                                patientIds={props?.patientIds}
                                isNew={isNew}
                                beneficaryName={beneficaryName}
                                tokenNumber={tokenNumber}
                                filtWatch={filtWatch}
                                checkOption={checkOption}
                              />
                            </Grid>
                            {segmentColValues?.tab_abdm_details_form?.columns
                              ?.btn_close?.column_visibility && (
                                <Grid xs={6}>
                                  <Stack>
                                    <Button
                                      variant="soft"
                                      color="danger"
                                      startDecorator={
                                        <CloseIcon fontSize="small" />
                                      }
                                      title={
                                        segmentColValues?.tab_abdm_details_form
                                          ?.columns?.btn_close?.column_tool_tip ??
                                        ""
                                      }
                                      onClick={() => props?.handleAbhaClose()}
                                    >
                                      {
                                        segmentColValues?.tab_abdm_details_form
                                          ?.columns?.btn_close
                                          ?.column_display_name_1
                                      }
                                    </Button>
                                  </Stack>
                                </Grid>
                              )}
                            {segmentColValues?.tab_abdm_details_form?.columns
                              ?.btn_save?.column_visibility && (
                                <Grid xs={6}>
                                  <Stack>
                                    <Button
                                      startDecorator={
                                        <SaveIcon fontSize="small" />
                                      }
                                      //SaveIcon
                                      loading={submitLoading}
                                      title={
                                        segmentColValues?.tab_abdm_details_form
                                          ?.columns?.btn_save?.column_tool_tip ??
                                        ""
                                      }
                                      onClick={() => {
                                        submitHandle();
                                        // props?.handleAbhaClose();
                                      }}
                                    >
                                      {segmentColValues?.tab_abdm_details_form
                                        ?.columns?.btn_save
                                        ?.column_display_name_1 ?? ""}
                                    </Button>
                                  </Stack>
                                </Grid>
                              )}
                          </Grid>
                        )}
                      {/* {(activeStep === 2 && (isSuggestionFetching || isSuggestionLoading)) && (
                <Grid xs={12}>
                  <Fds_update_ABHA_address_sgm SuggestionData={Suggestion} />
                </Grid>
              )} */}
                      {activeStep === 2 &&
                        props?.patientIds?.patient_id === 0 && (
                          <Box>
                            <Loader2
                              sx={{
                                display: Boolean(
                                  isSuggestionLoading || isSuggestionFetching,
                                )
                                  ? "flex"
                                  : "none",
                              }}
                              msg={`Loading's data ..`}
                            ></Loader2>
                            <Grid
                              xs={12}
                              container
                              sx={{
                                ...containerSpacing2CSS,
                                visibility: Boolean(
                                  isSuggestionLoading || isSuggestionFetching,
                                )
                                  ? "hidden"
                                  : "visible",
                              }}
                            >
                              <Grid xs={12}>
                                <Fds_update_ABHA_address_sgm
                                  transactionId={transactionId}
                                  SuggestionData={JSON.parse(
                                    SuggestionData?.data ?? "{}",
                                  )}
                                  handleABDMData={props?.handleABDMData}
                                  handleAbhaClose={props?.handleAbhaClose}
                                  patientdata={patientdata}
                                />
                              </Grid>
                            </Grid>

                            {/* </Grid> */}
                          </Box>
                        )}
                    </Grid>
                  </LayoutSet1>
                </Grid>
              )}
            </DialogContent>
          </LayoutSet1>
          {/* )} */}
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(Fds_patient_abha_details_seg);
Fds_patient_abha_details_seg.displayName = "Fds_patient_abha_details_seg";
