"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import {
  Alert,
  Button,
  Card,
  Grid,
  IconButton,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import parse from "html-react-parser";
import {
  IAbhaByAadharFormColumnDetails,
  IAbhaProfile,
} from "./IAbdm_form_rules";
import * as allVs from "@acutech_utils/validationSchema";

import { toast } from "react-toastify";
import { IPatientIds } from "./IRegistrationForm";
import CountTimerCircleAT from "@acutech_lib/CountTimerCircleAT";
import OtpInputRF from "@acutech_lib/OtpInputRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import {
  GetProfileDetailsAgainstAbhaEP,
  SendOTPForLoginAadhaarEP,
  VerifyOTPForLoginAadhaarEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";
import {
  CreateAbhaNumberViaAadhaarEP,
  SendOTPForCreateAbhaNumberEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/create_abha_numberWEB";
import SelectRF from "@acutech_lib/SelectRF";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import MaskInputRF from "@acutech_lib/MaskInputRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
interface IDefault {
  txt_aadhar_num: string;
  txt_adhar_otp: string;
  txt_mobile_no: string;
  txt_beneficiary_name: string;
  chk_agree: boolean;
  ddl_language: string;
  chk_agree1: boolean;
  chk_agree2: boolean;
  chk_agree3: boolean;
  chk_agree4: boolean;
  chk_agree5: boolean;
  chk_agree6: boolean;
  chk_agree7: boolean;
}
type AdditionalFieldType = "AADHAAR_NO";
interface IProps {
  columns?: IAbhaByAadharFormColumnDetails;
  handleVerfy: () => Promise<void>;
  abhaDetailCallback: (data: IAbhaProfile, txnId: string) => void;
  patientIds: IPatientIds;
  isNewCallback: (isNew: boolean) => void;
  checkOption: string;
  createABHACallback: () => void;
  beneficaryCallback: (name: string) => void;
  tokenCallback: (token: string) => void;
}
const Fds_patient_abha_search_by_aadhar_seg = (props: IProps) => {
  const initValue: IDefault = {
    txt_aadhar_num: "",
    txt_beneficiary_name: "",
    txt_adhar_otp: "",
    txt_mobile_no: "",
    chk_agree: false,
    ddl_language: "ENGLISH",
    chk_agree1: false,
    chk_agree2: false,
    chk_agree3: false,
    chk_agree4: false,
    chk_agree5: false,
    chk_agree6: false,
    chk_agree7: false,
  };
  const formMethods = useForm<IDefault>({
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
  const columns = props?.columns;
  //SendOTPForLoginAadhaarEP
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "AADHAAR_NO": {
          return columns?.txt_enter_aadhar_no?.column_visibility &&
            columns?.txt_enter_aadhar_no?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_enter_aadhar_no
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_enter_aadhar_no?.column_display_name_1,
                columns?.txt_enter_aadhar_no?.column_not_null,
              ),
            }
            : defaultReturn;
        }
      }
    },
    [columns],
  );
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [verifyLoading, setVerifyLoading] = React.useState(false);
  const [txnId, setTxnId] = React.useState("");
  const [responseId, setResponseId] = React.useState(0);
  const [abhaNo, setAbhaNo] = React.useState("");
  const [showResend, setShowResend] = React.useState(false);
  const [tapSend, setTapSend] = React.useState<number>(0);
  const [createNew, setCreateNew] = React.useState(false);
  const [sendOTP, setSendOTP] = React.useState({ count: 0, id: "" });
  const [checkValid, setCheckValid] = React.useState("");
  const [massage, setMassage] = React.useState("");
  console.log("checkValid--", checkValid);
  const ClickInSearch = async () => {
    setTxnId("");
    setValue("txt_adhar_otp", "");
    setSearchLoading(true);
    await handleSubmit(
      async (param: IDefault) => {
        const vValues = getValues("txt_aadhar_num");

        const request = {
          loginHint: "aadhaar",
          loginId: vValues,
          otpSystem: "aadhaar",
        };
        try {
          await SendOTPForLoginAadhaarEP(request).then(async (res) => {
            setTapSend((prev) => prev + 1);
            const chData = JSON.parse(res.data);
            if (chData && chData?.loginId) {
              setCheckValid(chData?.loginId ?? "");
            }
            setSearchLoading(true);
            if (res?.action === "success") {
              const data = JSON.parse(res?.data);
              setSendOTP((prev) =>
                prev?.id === vValues
                  ? { count: prev?.count + 1, id: vValues }
                  : { count: 1, id: vValues },
              );
              setTxnId(data?.txnId);
              setShowResend(false);
              setTimeout(() => {
                setShowResend(true);
              }, 60000);
              toast[res?.action as "success"](res?.title);
              setMassage(res.title);
            } else if (res?.action == "error") {
              setTxnId("");
              setShowResend(false);
              toast.error(res?.title);
              // await SendOTPForCreateAbhaNumberEP(request).then(async (res) => {
              //   setTapSend((prev) => prev + 1);
              //   setSearchLoading(true);
              //   if (res.action === "success") {
              //     const data = JSON.parse(res?.data);
              //     setTxnId(data?.txnId);
              //     toast[res.action as "success"](res.title);
              //     setFocus("txt_mobile_no");
              //   } else if (res.action === "error") {
              //     toast.error(res.title);
              //   }
              //   setSearchLoading(false);
              // });
            } else {
              setShowResend(false);
              toast.error("Something went wrong!");
            }
            setSearchLoading(false);
          });
          // } else {

          // }
        } finally {
          setSearchLoading(false);
        }
      },
      (param: FieldErrors<IDefault>) => {
        const fieldError = Object.keys(param)[0] as keyof FieldErrors<IDefault>;
        toast.error(param[fieldError]?.message);
        setSearchLoading(false);
      },
    )();
  };

  const handleCreateNew = async () => {
    setTxnId("");
    setValue("txt_adhar_otp", "");
    setSearchLoading(true);
    await handleSubmit(
      async (param: IDefault) => {
        const vValues = getValues("txt_aadhar_num");

        const request = {
          loginHint: "aadhaar",
          loginId: vValues,
          otpSystem: "aadhaar",
        };
        try {
          await SendOTPForCreateAbhaNumberEP(request).then(async (res) => {
            setTapSend((prev) => prev + 1);

            setSearchLoading(true);
            if (res.action === "success") {
              const data = JSON.parse(res?.data);
              setTxnId(data?.txnId);
              setSendOTP((prev) =>
                prev?.id === vValues
                  ? { count: prev?.count + 1, id: vValues }
                  : { count: 1, id: vValues },
              );
              toast[res.action as "success"](res.title);
              setMassage(res.title);
              setFocus("txt_mobile_no");
              setShowResend(false);
              setTimeout(() => {
                setShowResend(true);
              }, 60000);
            } else if (res.action === "error") {
              setTxnId("");
              toast.error(res.title);
            }
            setSearchLoading(false);
          });

          // } else {

          // }
        } finally {
          setSearchLoading(false);
        }
      },
      (param: FieldErrors<IDefault>) => {
        const fieldError = Object.keys(param)[0] as keyof FieldErrors<IDefault>;
        toast.error(param[fieldError]?.message);
        setSearchLoading(false);
      },
    )();
  };
  const handleClear = () => {
    reset({ ...initValue });
    setTxnId("");
    setFocus("txt_aadhar_num");
  };

  const handleCreateNewVerify = async () => {
    setVerifyLoading(true);

    const vValues = getValues();
    if (vValues?.txt_mobile_no == "") {
      setFocus("txt_aadhar_num");
      toast.error("Please Enter Mobile Number.");
      setVerifyLoading(false);
      return;
    }
    if (!/^[6-9]\d{9}$/.test(vValues?.txt_mobile_no || "")) {
      setFocus("txt_aadhar_num");
      toast.error(
        "Incorrect Mobile Number! Please Enter Correct Mobile Number.",
      );
      setVerifyLoading(false);
      return;
    }
    if (massage.match(/(\d{4})$/)?.[1] !== vValues?.txt_mobile_no.slice(-4)) {
      setFocus("txt_aadhar_num");
      toast.error(
        "Mobile number does not match with Aadhaar registered number.",
      );

      setVerifyLoading(false);
      return;
    }
    if (vValues?.txt_adhar_otp == "") {
      setFocus("txt_adhar_otp");
      toast.error("Please Enter OTP.");
      setVerifyLoading(false);
      return;
    }
    const request1 = {
      OTP: vValues.txt_adhar_otp,
      transaction_id: txnId,
      mobile: vValues?.txt_mobile_no,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      await CreateAbhaNumberViaAadhaarEP(request1).then(async (res) => {
        setVerifyLoading(true);
        if (res.action === "success") {
          props?.beneficaryCallback(vValues?.txt_beneficiary_name);
          let action = res.action;
          props?.isNewCallback(res?.data?.is_new);
          //ABHANumber
          setAbhaNo(res.data?.ABHANumber);

          setResponseId(res.data?.abha_transaction_response_id);
          toast[action as "success"](res?.title);
        } else if (res.action === "error") {
          toast.error(res.title);
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };
  const handleVerify = async () => {
    setVerifyLoading(true);
    const vValues = getValues();

    // if (vValues?.txt_mobile_no == "") {
    //   toast.error("Please Enter Mobile Number.");
    //   setFocus("txt_mobile_no");
    //   setVerifyLoading(false);
    //   return;
    // }
    // if (!/^[6-9]\d{9}$/.test(vValues?.txt_mobile_no || "")) {
    //   setFocus("txt_mobile_no");
    //   toast.error(
    //     "Incorrect Mobile Number! Please Enter Correct Mobile Number.",
    //   );
    //   setVerifyLoading(false);
    //   return;
    // }
    // if (massage?.match(/(\d{4})$/)?.[1] !== vValues?.txt_mobile_no.slice(-4)) {
    //   setFocus("txt_mobile_no");
    //   toast.error(
    //     "Mobile number does not match with Aadhaar registered number.",
    //   );

    //   setVerifyLoading(false);
    //   return;
    // }
    if (vValues?.txt_adhar_otp == "") {
      setFocus("txt_adhar_otp");
      toast.error("Please Enter OTP.");
      setVerifyLoading(false);
      return;
    }
    const request = {
      OTP: vValues.txt_adhar_otp,
      transaction_id: txnId,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };

    try {
      // if (Number(props?.patientIds?.patient_id) > 0) {
      await VerifyOTPForLoginAadhaarEP(request).then(async (res) => {
        setVerifyLoading(true);

        if (res.action == "success") {
          setCreateNew(false);
          let action = res.action;
          setResponseId(res?.data[0]?.abha_profile_response_id);
          setAbhaNo(res.data[0]?.ABHANumber);
          props?.tokenCallback(res.data[0]?.token);
          toast[action as "success"](res?.title);
        } else if (res?.action === "error") {
          toast.error(res.title);
          const chData = JSON.parse(res.data);
          console.log("chdata==", chData);
          if (chData && chData?.error?.message) {
            setCheckValid(chData?.error?.message ?? "");
          }

          if (
            res?.title == "No ABHA user registered with this Aadhaar number."
          ) {
            setValue("txt_adhar_otp", "");
          }
        } else {
          toast.error("Something went wrong!");
        }
        setVerifyLoading(false);
      });
    } finally {
      setVerifyLoading(false);
    }
  };

  const [items, setItems] = React.useState<
    { code: string; description: string }[]
  >([]);
  const [itemsHindi, setItemsHindi] = React.useState<
    { code: string; description: string }[]
  >([]);

  React.useEffect(() => {
    fetch("/Content/abha_declaration_01_en-us.json")
      .then((response) => response.json())
      .then((data) => setItems(data?.data))
      .catch((error) => console.error("Error fetching the data:", error));
  }, []);

  React.useEffect(() => {
    fetch("/Content/abha_declaration_01_hi-ind.json")
      .then((response) => response.json())
      .then((data) => setItemsHindi(data?.data))
      .catch((error) => console.error("Error fetching the data:", error));
  }, []);
  console.log("sendOTP----", sendOTP);
  React.useEffect(() => {
    if (txnId && abhaNo && responseId && responseId > 0) {
      ss();
      props?.handleVerfy();
    }
  }, [txnId, abhaNo, responseId, props?.handleVerfy]);

  const [showPassword, setShowPassword] = React.useState(false);
  const [showPhone, setShowPhone] = React.useState(false);
  const checkAgree = watch("chk_agree");
  const bName = watch("txt_beneficiary_name");
  React.useEffect(() => {
    if (bName === "" && checkAgree) {
      setValue("chk_agree", false);
      setFocus("txt_beneficiary_name");
      toast.error("Please Enter Patient Name!");
    } else if (checkAgree) {
      setValue("chk_agree1", true);
      setValue("chk_agree2", true);
      setValue("chk_agree3", true);
      setValue("chk_agree4", true);
      setValue("chk_agree5", true);
      setValue("chk_agree6", true);
      setValue("chk_agree7", true);
    } else if (checkAgree === false) {
      setValue("chk_agree1", false);
      setValue("chk_agree2", false);
      setValue("chk_agree3", false);
      setValue("chk_agree4", false);
      setValue("chk_agree5", false);
      setValue("chk_agree6", false);
      setValue("chk_agree7", false);
    }
  }, [checkAgree]);
  const handlePhoneToggle = () => {
    setShowPhone((prev) => !prev);
  };
  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };
  const ss = async () => {
    const request1 = {
      flag: "USER_TOKEN",
      ref_table: "abdm_abha_profile_response",
      transaction_id: txnId,
      ABHANumber: abhaNo,
      abha_profile_response_master_id: responseId,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    const request2 = {
      flag: "USER_TOKEN",
      ref_table: "abdm_abha_transaction_response",
      transaction_id: txnId,
      ABHANumber: abhaNo,
      abha_profile_response_master_id: responseId,
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      if (props?.checkOption !== "CREATE_ABHA") {
        await GetProfileDetailsAgainstAbhaEP(request1).then(async (res) => {
          if (res.action == "success" && res?.data) {
            console.log("abhaByRef--1", res?.data);
            props?.abhaDetailCallback(res?.data, txnId);
          } else if (res.action == "error") {
          }
        });
      } else {
        await GetProfileDetailsAgainstAbhaEP(request2).then(async (res) => {
          if (res.action == "success" && res?.data) {
            console.log("abhaByRef--1", res?.data);
            props?.abhaDetailCallback(res?.data, txnId);
          }
        });
      }
    } finally {
      setVerifyLoading(false);
    }
  };
  React.useEffect(() => {
    if (txnId) {
      const timer = setTimeout(() => {
        setShowResend(true);
      }, 60000);

      return () => clearTimeout(timer);
    }
  }, [txnId]);
  React.useEffect(() => {
    if (txnId && Number(props?.patientIds?.patient_id) === 0) {
      setFocus("txt_mobile_no");
    }
  }, [txnId, Number(props?.patientIds?.patient_id)]);

  const checkLanguage = watch("ddl_language");
  const languages = [
    { code: "ENGLISH", label: "English" },
    { code: "HINDI", label: "Hindi" },
  ];

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.txt_enter_aadhar_no?.column_visibility && (
          <Grid
            xs={8}
            sm={8}
            sx={{ order: columns?.txt_enter_aadhar_no?.column_sequence_no + 1 }}
          >
            <MaskInputRF
              maskType="aadhaar"
              name={"txt_aadhar_num"}
              label={columns?.txt_enter_aadhar_no?.column_display_name_1 ?? ""}
              title={columns?.txt_enter_aadhar_no?.column_tool_tip ?? ""}
              rules={fieldValidations("AADHAAR_NO")}
              // isRequired={columns?.txt_enter_aadhar_no?.column_not_null}
              onChange={(event: React.BaseSyntheticEvent) => {
                setSendOTP({ count: 0, id: "" });
              }}
              placeholder={
                columns?.txt_enter_aadhar_no?.column_place_holder ?? ""
              }
              autoComplete={showPassword ? "off" : "new-password"}
              type={showPassword ? "text" : "password"}
              endDecorator={
                <IconButton onClick={handleToggle} size="sm">
                  {showPassword ? (
                    <VisibilityOff sx={iconSize_15px} />
                  ) : (
                    <Visibility sx={iconSize_15px} />
                  )}
                </IconButton>
              }
            ></MaskInputRF>
          </Grid>
        )}
        <Grid
          xs={4}
          sx={{
            order: Number(columns?.txt_enter_aadhar_no?.column_sequence_no) + 2,
          }}
        >
          <Stack marginTop={"12px"} spacing={2} direction="row" height={"24px"}>
            {" "}
            {columns?.btn_clear?.column_visibility && (
              <IconButton
                sx={{ padding: "5px 10px" }}
                variant="soft"
                color="danger"
                title={columns?.btn_clear?.column_tool_tip ?? ""}
                size="sm"
                onClick={() => handleClear()}
              >
                <ClearAllIcon></ClearAllIcon>
              </IconButton>
            )}
          </Stack>
        </Grid>
        {props?.checkOption === "CREATE_ABHA" && (
          <Grid
            container
            sx={{
              ...containerSpacing2CSS,
              order:
                Number(columns?.txt_enter_aadhar_no?.column_sequence_no) + 2,
            }}
          >
            <Grid xs={12} sm={6}>
              <SelectRF
                name="ddl_language"
                label="Language"
                disabled={sendOTP?.count > 0}
              >
                {languages?.map((x) => (
                  <Option key={x?.code} value={x?.code}>
                    {x?.label}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
            <Grid
              xs={12}
              container
              sx={{
                ...containerSpacing2CSS,
              }}
            >
              <Grid xs={12}>
                {checkLanguage === "ENGLISH" && (
                  <Card sx={{ overflow: "auto", height: "200px" }}>
                    <Typography level="title-sm">
                      I hereby declare that.
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree1"
                        label={parse(
                          "I am voluntarily sharing my Aadhaar number / Virtual ID issued by the Unique Identification Authority of India (UIDAI), and my demographic information for the purpose of creating an Ayushman Bharat Health Account Number (ABHA Number) and Ayushman Bharat Health Account Address (ABHA Address). I authorize NHA to use my Aadhaar number / Virtual ID for performing Aadhaar based authentication with UIDAI as per the provisions of the Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act, 2016 for the aforesaid purpose, I understand that UIDAI will share my e-KYC details , or response of Yes with NHA upon successful authentication.",
                        )}
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree2"
                        label="I intend to create Ayushman Bharat Health Account number (ABHA Number) and Ayushman Bharat Health Account Address (ABHA Address) using documnet other then Aadhaar."
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree3"
                        label="I consent to usage of my ABHA Address and ABHA Number for linking of my lagacy (past) government health records and those which will be generated during this encounter."
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree4"
                        label="I authorize the sharing of all my health records with healthcare provider(s) for the purpose of providing healthcare services to me during this encounter."
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree5"
                        label="I consent to the anonymization and subsequent use of my government health records for public health purpose."
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree6"
                        label="I, (name of healthcare worker - depending on the username used for logging in into the system), confirm that I have duly informed and explained the beneficiary of the contents of consent for aforementioned purposes."
                      ></CheckboxRF>
                      <Stack
                        direction="row"
                        alignItems="flex-start"
                        spacing={1}
                      >
                        <CheckboxRF
                          name="chk_agree7"
                          label=""
                          disabled={sendOTP?.count > 0}
                        />
                        <Typography
                          sx={{
                            color:
                              sendOTP?.count > 0
                                ? "text.disabled"
                                : "text.primary",
                            pointerEvents: sendOTP?.count > 0 ? "none" : "auto",
                            opacity: sendOTP?.count > 0 ? 0.5 : 1,
                          }}
                        >
                          I,{" "}
                          <Stack
                            width={"100px"}
                            display="inline-flex"
                            sx={{
                              "& .MuiFormControl-root": {
                                display: "block",
                              },
                            }}
                          >
                            <InputRF
                              name="txt_beneficiary_name"
                              disabled={sendOTP?.count > 0}
                            />
                          </Stack>{" "}
                          (beneficiary name) , have been explained about the
                          consent as stated above and hereby provide my consent
                          for the aforementioned purposes.
                        </Typography>
                      </Stack>
                    </Typography>
                  </Card>
                )}

                {checkLanguage === "HINDI" && (
                  <Card sx={{ overflow: "auto", height: "200px" }}>
                    <Typography level="title-sm">
                      मैं यह घोषित करता/करती हूँ कि,
                      <CheckboxRF
                        name="chk_agree1"
                        disabled={sendOTP?.count > 0}
                        label={parse(
                          "मैं स्वेच्छा से अपना आधार नंबर / वर्चुअल आईडी, जो कि भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) द्वारा जारी की गई है, तथा अपनी जनसांख्यिकीय जानकारी आयुष्मान भारत हेल्थ अकाउंट नंबर (ABHA नंबर) और आयुष्मान भारत हेल्थ अकाउंट पता (ABHA पता) बनाने के उद्देश्य से साझा कर रहा/रही हूँ। मैं उपरोक्त उद्देश्य के लिए आधार (वित्तीय एवं अन्य सब्सिडी, लाभ एवं सेवाओं की लक्षित डिलीवरी) अधिनियम, 2016 के प्रावधानों के अनुसार UIDAI के साथ आधार आधारित प्रमाणीकरण करने हेतु NHA को अपना आधार नंबर / वर्चुअल आईडी उपयोग करने के लिए अधिकृत करता/करती हूँ। मैं समझता/समझती हूँ कि सफल प्रमाणीकरण के उपरांत UIDAI, NHA के साथ मेरी ई-केवाईसी विवरण अथवा ‘Yes’ का प्रत्युत्तर साझा करेगा।",
                        )}
                      ></CheckboxRF>
                      <CheckboxRF
                        name="chk_agree2"
                        disabled={sendOTP?.count > 0}
                        label="मैं आधार के अतिरिक्त किसी अन्य दस्तावेज़ का उपयोग करके आयुष्मान भारत हेल्थ अकाउंट नंबर (ABHA नंबर) और आयुष्मान भारत हेल्थ अकाउंट पता (ABHA पता) बनाना चाहता/चाहती हूँ।"
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree3"
                        label="मैं अपने ABHA पते और ABHA नंबर के उपयोग के लिए सहमति देता/देती हूँ, ताकि मेरे पूर्व (लेगेसी) सरकारी स्वास्थ्य रिकॉर्ड तथा इस उपचार/परामर्श के दौरान उत्पन्न होने वाले रिकॉर्ड को जोड़ा जा सके।"
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree4"
                        label="मैं इस उपचार/परामर्श के दौरान मुझे स्वास्थ्य सेवाएँ प्रदान करने के उद्देश्य से अपने सभी स्वास्थ्य रिकॉर्ड स्वास्थ्य सेवा प्रदाता(ओं) के साथ साझा करने के लिए अधिकृत करता/करती हूँ।"
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree5"
                        label="मैं सार्वजनिक स्वास्थ्य उद्देश्य के लिए अपने सरकारी स्वास्थ्य रिकॉर्ड के गुमनाम (अनामिक) किए जाने तथा उसके पश्चात उपयोग के लिए सहमति देता/देती हूँ।"
                      ></CheckboxRF>
                      <CheckboxRF
                        disabled={sendOTP?.count > 0}
                        name="chk_agree6"
                        label="मैं, (स्वास्थ्य कर्मी का नाम – जो सिस्टम में लॉगिन के लिए प्रयुक्त यूज़रनेम पर निर्भर करता है), पुष्टि करता/करती हूँ कि मैंने लाभार्थी को उपरोक्त उद्देश्यों के लिए सहमति की सामग्री विधिवत रूप से समझाई है।"
                      ></CheckboxRF>
                      <Stack
                        direction="row"
                        alignItems="flex-start"
                        spacing={1}
                      >
                        <CheckboxRF
                          name="chk_agree7"
                          label=""
                          disabled={sendOTP?.count > 0}
                        />
                        <Typography
                          sx={{
                            color:
                              sendOTP?.count > 0
                                ? "text.disabled"
                                : "text.primary",
                            pointerEvents: sendOTP?.count > 0 ? "none" : "auto",
                            opacity: sendOTP?.count > 0 ? 0.5 : 1,
                          }}
                        >
                          मैं,{" "}
                          <Stack
                            width={"100px"}
                            display="inline-flex"
                            sx={{
                              "& .MuiFormControl-root": {
                                display: "block",
                              },
                            }}
                          >
                            <InputRF
                              name="txt_beneficiary_name"
                              disabled={sendOTP?.count > 0}
                            />
                          </Stack>{" "}
                          (लाभार्थी का नाम) , को उपरोक्त वर्णित सहमति के बारे
                          में समझाया गया है और मैं उपर्युक्त उद्देश्यों के लिए
                          अपनी सहमति प्रदान करता/करती हूँ।
                        </Typography>
                      </Stack>
                    </Typography>
                  </Card>
                )}
              </Grid>
              <Grid xs={12}>
                <CheckboxRF
                  name="chk_agree"
                  label="I agree"
                  disabled={sendOTP?.count > 0}
                ></CheckboxRF>
              </Grid>
            </Grid>
          </Grid>
        )}
        <Grid
          xs={12}
          sm={12}
          sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 1 }}
        >
          <Stack
            marginTop={2}
            spacing={2}
            direction="row"
            height={"28px"}
            justifyContent={"end"}
          >
            {props?.checkOption !== "CREATE_ABHA" &&
              (checkValid == "Invalid LoginId" ||
                checkValid ==
                "No ABHA user registered with this Aadhaar number.") && (
                <Button
                  onClick={() => {
                    props?.createABHACallback();
                  }}
                >
                  Create ABHA
                </Button>
              )}
            {columns?.btn_search?.column_visibility && (
              <Button
                sx={{ padding: "5px 10px" }}
                size="sm"
                title={
                  txnId && sendOTP?.count > 0
                    ? "Resend OTP"
                    : (columns?.btn_search?.column_display_name_1 ?? "Get OTP")
                }
                variant="soft"
                color="warning"
                onClick={() => {
                  props?.checkOption === "CREATE_ABHA"
                    ? handleCreateNew()
                    : ClickInSearch();
                }}
                loading={searchLoading}
                disabled={
                  (props?.checkOption === "CREATE_ABHA" && !checkAgree) ||
                    sendOTP?.count >= 3 ||
                    (showResend === false && txnId)
                    ? true
                    : false
                }
              >
                {txnId && sendOTP?.count > 0
                  ? "Resend OTP"
                  : (columns?.btn_search?.column_display_name_1 ?? "Get OTP")}
              </Button>
            )}
          </Stack>
        </Grid>
        {sendOTP?.count >= 2 && (
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 2 }}
          >
            <Alert size="sm" variant="soft" color="danger" sx={{ mb: 1 }}>
              <Typography level="title-sm">
                {sendOTP?.count === 2
                  ? "You have 1 Attempt Left to receive OTP."
                  : sendOTP?.count === 3 &&
                  "You have 0 Attempt Left to receive OTP."}
              </Typography>
            </Alert>
          </Grid>
        )}
        {columns?.txt_mobile_no?.column_visibility &&
          txnId &&
          props?.checkOption === "CREATE_ABHA" && (
            <Grid
              xs={12}
              sm={12}
              sx={{ order: columns?.txt_mobile_no?.column_sequence_no + 1 }}
            >
              <MaskInputRF
                maskType="mobile"
                name={"txt_mobile_no"}
                label={columns?.txt_mobile_no?.column_display_name_1 ?? ""}
                title={columns?.txt_mobile_no?.column_tool_tip ?? ""}
                placeholder={columns?.txt_mobile_no?.column_place_holder ?? ""}
                autoComplete={showPhone ? "off" : "new-password"}
                type={showPhone ? "text" : "password"}
                endDecorator={
                  <IconButton onClick={handlePhoneToggle} size="sm">
                    {showPhone ? (
                      <VisibilityOff sx={iconSize_15px} />
                    ) : (
                      <Visibility sx={iconSize_15px} />
                    )}
                  </IconButton>
                }
              ></MaskInputRF>
            </Grid>
          )}
        {columns?.txt_enter_otp?.column_visibility && txnId && (
          <Grid
            xs={12}
            sm={8}
            sx={{ order: columns?.txt_enter_otp?.column_sequence_no + 1 }}
          >
            <OtpInputRF
              name={"txt_adhar_otp"}
              otpLength={6}
              label={"Enter verification Code (OTP)"}
              autoFocus={false}
            ></OtpInputRF>
          </Grid>
        )}

        {columns?.btn_verify?.column_visibility && txnId && (
          <Grid
            xs={12}
            sm={4}
            sx={{ order: columns?.btn_verify?.column_sequence_no + 1 }}
          >
            <Stack spacing={2} direction="row" height={"28px"}>
              <CountTimerCircleAT
                sx={{ textAlign: "center" }}
                duration={60}
                colors={["#4CAF50", "#3271a8", "#FFD700", "#FF6347"]}
                colorsTime={[300, 1000, 50, 25]}
                size="sm"
              />

              <Button
                sx={{ marginTop: "10px !important" }}
                size="sm"
                title={columns?.btn_verify?.column_tool_tip ?? ""}
                onClick={() => {
                  props?.checkOption === "CREATE_ABHA"
                    ? handleCreateNewVerify()
                    : handleVerify();
                }}
                loading={verifyLoading}
              >
                {columns?.btn_verify?.column_display_name_1 ?? ""}
              </Button>
            </Stack>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Fds_patient_abha_search_by_aadhar_seg);
Fds_patient_abha_search_by_aadhar_seg.displayName =
  "Fds_patient_abha_search_by_aadhar_seg";
