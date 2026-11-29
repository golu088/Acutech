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
  Textarea,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import FingerprintIcon from "@mui/icons-material/Fingerprint";
import RefreshIcon from "@mui/icons-material/Refresh";
import parse from "html-react-parser";
import {
  IAbhaByAadharFormColumnDetails,
  IAbhaProfile,
} from "./IAbdm_form_rules";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { maskValue } from "@acutech_utils/appConstants";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IPatientIds } from "./IRegistrationForm";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import MaskInputRF from "@acutech_lib/MaskInputRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import Base64 from "crypto-js/enc-base64";
import Utf8 from "crypto-js/enc-utf8";
import {
  discoverDevice,
  getJSONCapture,
  RD_SCAN_PORT_END,
  RD_SCAN_PORT_START,
  type RdDiscoverResult,
} from "@acutech_utils/rdService";
import { CreateAbhaNumberViaAadhaarBiometricEP } from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/create_abha_numberWEB";
import { GetProfileDetailsAgainstAbhaEP } from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";

interface IDefault {
  txt_aadhar_num: string;
  txt_mobile_no: string;
  txt_beneficiary_name: string;
  ddl_language: string;
  chk_agree: boolean;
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
const Fds_patient_abha_search_by_aadhar_biometric_seg = (props: IProps) => {
  const initValue: IDefault = {
    txt_aadhar_num: "",
    txt_mobile_no: "",
    txt_beneficiary_name: "",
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
  const { getValues, reset, watch, setValue, register, setFocus } = formMethods;
  const columns = props?.columns;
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

  // ===== Biometric (RD service) states & handlers =====
  type BiometricStatusColor = "neutral" | "success" | "warning" | "danger";
  const [showBiometric, setShowBiometric] = React.useState(false);
  const [discovering, setDiscovering] = React.useState(false);
  const [capturing, setCapturing] = React.useState(false);
  const [deviceFound, setDeviceFound] = React.useState(false);
  const [deviceXml, setDeviceXml] = React.useState("");
  const [pid, setPid] = React.useState("");
  const [bioStatus, setBioStatus] = React.useState(
    "Connect the biometric device, then click 'Next' to detect it.",
  );
  const [bioStatusColor, setBioStatusColor] =
    React.useState<BiometricStatusColor>("neutral");

  const handleDiscoverDevice = () => {
    setDiscovering(true);
    setDeviceFound(false);
    setPid("");
    setDeviceXml("");
    setBioStatusColor("warning");
    setBioStatus(
      `Scanning RD service ports ${RD_SCAN_PORT_START}-${RD_SCAN_PORT_END} on https://localhost ...`,
    );

    discoverDevice((result: RdDiscoverResult) => {
      setDiscovering(false);
      if (result.success) {
        setDeviceFound(true);
        setDeviceXml(result.deviceInfoXml);
        setBioStatusColor("success");
        setBioStatus(
          `Device discovered on port ${result.port}. Place the finger/iris on the device and click 'Capture'.`,
        );
      } else {
        setDeviceFound(false);
        setBioStatusColor("danger");
        setBioStatus(
          result.message ??
          "No RD device found. Ensure the device RD service is running and its certificate is trusted.",
        );
      }
    });
  };
  const handleCapture = () => {
    // Validate the mobile number before capturing (used for CREATE_ABHA) -
    // reference: fds_patient_abha_search_by_aadhar_seg.tsx handleCreateNewVerify.
    if (props?.checkOption === "CREATE_ABHA") {
      const vValues = getValues();
      if (vValues?.txt_mobile_no == "") {
        setFocus("txt_aadhar_num");
        toast.error("Please Enter Mobile Number.");
        return;
      }
      if (!/^[6-9]\d{9}$/.test(vValues?.txt_mobile_no || "")) {
        setFocus("txt_aadhar_num");
        toast.error(
          "Incorrect Mobile Number! Please Enter Correct Mobile Number.",
        );
        return;
      }
    }
    setCapturing(true);
    setPid("");
    setBioStatusColor("warning");
    setBioStatus(
      "Capturing biometric... place the finger/iris on the device scanner.",
    );

    // Yield a frame so the status paints before the (synchronous) CAPTURE request blocks the thread.
    window.setTimeout(() => {
      try {
        const response = getJSONCapture();
        setCapturing(false);
        if (!response || response === "error") {
          setBioStatusColor("danger");
          setBioStatus(
            "Capture failed. Ensure the device is connected and click 'Discover Device' again.",
          );
          return;
        }
        // Decode the Base64 encoded PID (XML) returned by the RD service.
        const pidXml = Utf8.stringify(Base64.parse(response));
        // Extract the <Resp> element to read its errCode / errInfo attributes.
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(pidXml, "text/xml");
        const respNode = xmlDoc?.getElementsByTagName("Resp")?.[0];
        const errCode = respNode?.getAttribute("errCode") ?? "";
        const errInfo = respNode?.getAttribute("errInfo") ?? "";

        if (errCode !== "0") {
          // Device returned an error - show errInfo in the status alert (danger color).
          setBioStatusColor("danger");
          setBioStatus(errInfo || "Biometric capture failed. Please try again.");
          return;
        }
        // Success - show the captured PID data.
        setPid(response);
        setBioStatusColor("success");
        setBioStatus(
          "Capture successful. PID (Base64) is shown in the textarea below.",
        );
        handleCreateNewVerify(response);
      } catch {
        setCapturing(false);
        setBioStatusColor("danger");
        setBioStatus("Capture failed with an unexpected error.");
      }
    }, 50);
  };

  const handleCreateNewVerify = async (pPid?: string) => {
    // setVerifyLoading(true);

    const vValues = getValues();
    if (vValues?.txt_mobile_no == "") {
      setFocus("txt_mobile_no");
      toast.error("Please Enter Mobile Number.");
      //   setVerifyLoading(false);
      return;
    }
    if (!/^[6-9]\d{9}$/.test(vValues?.txt_mobile_no || "")) {
      setFocus("txt_mobile_no");
      toast.error(
        "Incorrect Mobile Number! Please Enter Correct Mobile Number.",
      );
      //  setVerifyLoading(false);
      return;
    }


    const request1 = {
      loginId: vValues.txt_aadhar_num,
      fingerPrintAuthPid: pPid || pid,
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
      await CreateAbhaNumberViaAadhaarBiometricEP(request1).then(async (res) => {
        // setVerifyLoading(true);
        if (res.action === "success") {
          props?.beneficaryCallback(vValues?.txt_beneficiary_name);
          let action = res.action;
          props?.isNewCallback(res?.data?.is_new);
          //ABHANumber
          //   setAbhaNo(res.data?.ABHANumber);

          //  setResponseId(res.data?.abha_transaction_response_id);
          if (res?.data?.ABHANumber && res?.data?.abha_transaction_response_id && res?.data?.txnId) {
            await GetUserProfile(res?.data?.txnId, res?.data?.ABHANumber, res?.data?.abha_transaction_response_id);
            props?.handleVerfy();
          }

          toast[action as "success"](res?.title);
        } else if (res.action === "error") {
          toast.error(res.title);
        }
      });
    } finally {
      // setVerifyLoading(false);
    }
  };
  // Refresh: clears the captured data so a new capture can be made.
  const handleBioRefresh = () => {
    setPid("");
    setBioStatusColor("neutral");
    setBioStatus("Cleared. Ready for a new capture.");
  };

  // Next: reveal the biometric device section and auto-discover the device.
  const handleNext = () => {
    setShowBiometric(true);
    handleDiscoverDevice();
  };
  // ===== End biometric states & handlers =====

  const handleClear = () => {
    reset({ ...initValue });
    setShowBiometric(false);
    setPid("");
    setDiscovering(false);
    setCapturing(false);
    setDeviceFound(false);
    setDeviceXml("");
    setBioStatusColor("neutral");
    setBioStatus("Connect the biometric device, then click 'Next' to detect it.");
    setFocus("txt_aadhar_num");
  };

  const [showPassword, setShowPassword] = React.useState(false);
  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };
  const GetUserProfile = async (txnId, abhaNo, responseId) => {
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
      //   setVerifyLoading(false);
    }
  };

  const [showPhone, setShowPhone] = React.useState(false);
  const handlePhoneToggle = () => {
    setShowPhone((prev) => !prev);
  };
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

  const checkLanguage = watch("ddl_language");
  const languages = [
    { code: "ENGLISH", label: "English" },
    { code: "HINDI", label: "Hindi" },
  ];

  return (
    <FormProvider {...formMethods}>
      {!showBiometric && (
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
                <SelectRF name="ddl_language" label="Language">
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
                          name="chk_agree1"
                          label={parse(
                            "I am voluntarily sharing my Aadhaar number / Virtual ID issued by the Unique Identification Authority of India (UIDAI), and my demographic information for the purpose of creating an Ayushman Bharat Health Account Number (ABHA Number) and Ayushman Bharat Health Account Address (ABHA Address). I authorize NHA to use my Aadhaar number / Virtual ID for performing Aadhaar based authentication with UIDAI as per the provisions of the Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act, 2016 for the aforesaid purpose, I understand that UIDAI will share my e-KYC details , or response of Yes with NHA upon successful authentication.",
                          )}
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree2"
                          label="I intend to create Ayushman Bharat Health Account number (ABHA Number) and Ayushman Bharat Health Account Address (ABHA Address) using documnet other then Aadhaar."
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree3"
                          label="I consent to usage of my ABHA Address and ABHA Number for linking of my lagacy (past) government health records and those which will be generated during this encounter."
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree4"
                          label="I authorize the sharing of all my health records with healthcare provider(s) for the purpose of providing healthcare services to me during this encounter."
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree5"
                          label="I consent to the anonymization and subsequent use of my government health records for public health purpose."
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree6"
                          label="I, (name of healthcare worker - depending on the username used for logging in into the system), confirm that I have duly informed and explained the beneficiary of the contents of consent for aforementioned purposes."
                        ></CheckboxRF>
                        <Stack
                          direction="row"
                          alignItems="flex-start"
                          spacing={1}
                        >
                          <CheckboxRF name="chk_agree7" label="" />
                          <Typography>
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
                              <InputRF name="txt_beneficiary_name" />
                            </Stack>{" "}
                            (beneficiary name), have been explained about the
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
                          label={parse(
                            "मैं स्वेच्छा से अपना आधार नंबर / वर्चुअल आईडी, जो कि भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) द्वारा जारी की गई है, तथा अपनी जनसांख्यिकीय जानकारी आयुष्मान भारत हेल्थ अकाउंट नंबर (ABHA नंबर) और आयुष्मान भारत हेल्थ अकाउंट पता (ABHA पता) बनाने के उद्देश्य से साझा कर रहा/रही हूँ। मैं उपरोक्त उद्देश्य के लिए आधार (वित्तीय एवं अन्य सब्सिडी, लाभ एवं सेवाओं की लक्षित डिलीवरी) अधिनियम, 2016 के प्रावधानों के अनुसार UIDAI के साथ आधार आधारित प्रमाणीकरण करने हेतु NHA को अपना आधार नंबर / वर्चुअल आईडी उपयोग करने के लिए अधिकृत करता/करती हूँ। मैं समझता/समझती हूँ कि सफल प्रमाणीकरण के उपरांत UIDAI, NHA के साथ मेरी ई-केवाईसी विवरण अथवा 'Yes' का प्रत्युत्तर साझा करेगा।",
                          )}
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree2"
                          label="मैं आधार के अतिरिक्त किसी अन्य दस्तावेज़ का उपयोग करके आयुष्मान भारत हेल्थ अकाउंट नंबर (ABHA नंबर) और आयुष्मान भारत हेल्थ अकाउंट पता (ABHA पता) बनाना चाहता/चाहती हूँ।"
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree3"
                          label="मैं अपने ABHA पते और ABHA नंबर के उपयोग के लिए सहमति देता/देती हूँ, ताकि मेरे पूर्व (लेगेसी) सरकारी स्वास्थ्य रिकॉर्ड तथा इस उपचार/परामर्श के दौरान उत्पन्न होने वाले रिकॉर्ड को जोड़ा जा सके।"
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree4"
                          label="मैं इस उपचार/परामर्श के दौरान मुझे स्वास्थ्य सेवाएँ प्रदान करने के उद्देश्य से अपने सभी स्वास्थ्य रिकॉर्ड स्वास्थ्य सेवा प्रदाता(ओं) के साथ साझा करने के लिए अधिकृत करता/करती हूँ।"
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree5"
                          label="मैं सार्वजनिक स्वास्थ्य उद्देश्य के लिए अपने सरकारी स्वास्थ्य रिकॉर्ड के गुमनाम (अनामिक) किए जाने तथा उसके पश्चात उपयोग के लिए सहमति देता/देती हूँ।"
                        ></CheckboxRF>
                        <CheckboxRF
                          name="chk_agree6"
                          label="मैं, (स्वास्थ्य कर्मी का नाम – जो सिस्टम में लॉगिन के लिए प्रयुक्त यूज़रनेम पर निर्भर करता है), पुष्टि करता/करती हूँ कि मैंने लाभार्थी को उपरोक्त उद्देश्यों के लिए सहमति की सामग्री विधिवत रूप से समझाई है।"
                        ></CheckboxRF>
                        <Stack
                          direction="row"
                          alignItems="flex-start"
                          spacing={1}
                        >
                          <CheckboxRF name="chk_agree7" label="" />
                          <Typography>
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
                              <InputRF name="txt_beneficiary_name" />
                            </Stack>{" "}
                            (लाभार्थी का नाम), को उपरोक्त वर्णित सहमति के बारे
                            में समझाया गया है और मैं उपर्युक्त उद्देश्यों के लिए
                            अपनी सहमति प्रदान करता/करती हूँ।
                          </Typography>
                        </Stack>
                      </Typography>
                    </Card>
                  )}
                </Grid>
                <Grid xs={12}>
                  <CheckboxRF name="chk_agree" label="I agree"></CheckboxRF>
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
              justifyContent="end"
            >
              <Button
                sx={{ padding: "5px 10px" }}
                size="sm"
                title={"Proceed to biometric device capture"}
                variant="soft"
                color="primary"
                onClick={() => handleNext()}
              >
                Next
              </Button>
            </Stack>
          </Grid>

        </Grid>
      )}
      {showBiometric && (
        /* ===== Biometric (RD service) section ===== */
        <>
          <Grid
            xs={12}
            sm={12}
            sx={{
              order: Number(columns?.btn_search?.column_sequence_no) + 2,
            }}
          >
            <FormLabelAT sx={{ fontWeight: "bold" }}>
              Aadhaar Number:{" "}
              {maskValue(getValues("txt_aadhar_num") ?? "", "aadhaar")}
            </FormLabelAT>
          </Grid>
          {columns?.txt_mobile_no?.column_visibility &&
            props?.checkOption === "CREATE_ABHA" && (
              <Grid
                xs={12}
                sm={12}
                sx={{
                  order: columns?.txt_mobile_no?.column_sequence_no + 1,
                }}
              >
                <MaskInputRF
                  maskType="mobile"
                  name={"txt_mobile_no"}
                  label={columns?.txt_mobile_no?.column_display_name_1 ?? ""}
                  title={columns?.txt_mobile_no?.column_tool_tip ?? ""}
                  placeholder={
                    columns?.txt_mobile_no?.column_place_holder ?? ""
                  }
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
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 3 }}
          >
            <Stack
              marginTop={2}
              spacing={2}
              direction="row"
              useFlexGap
              flexWrap="wrap"
            >
              <Button
                size="sm"
                startDecorator={<FingerprintIcon fontSize="small" />}
                loading={discovering}
                onClick={handleDiscoverDevice}
              >
                Discover Device
              </Button>
              <Button
                size="sm"
                loading={capturing}
                disabled={!deviceFound || discovering}
                onClick={handleCapture}
              >
                Capture
              </Button>
              <Button
                size="sm"
                startDecorator={<RefreshIcon fontSize="small" />}
                color="neutral"
                variant="soft"
                onClick={handleBioRefresh}
              >
                Refresh
              </Button>
            </Stack>
          </Grid>
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 4 }}
          >
            <Alert size="sm" variant="soft" color={bioStatusColor} sx={{ mb: 1 }}>
              {bioStatus}
            </Alert>
          </Grid>
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 5 }}
          >
            <Typography level="title-sm" sx={{ mb: 1 }}>
              PID (Base64)
            </Typography>
            <Textarea
              minRows={4}
              maxRows={10}
              value={pid}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setPid(e.target.value)
              }
              placeholder="The captured PID (Base64 encoded PID XML) will appear here after a successful capture."
              slotProps={{ textarea: { style: { fontFamily: "monospace" } } }}
            />
          </Grid>
          {deviceXml ? (
            <Grid
              xs={12}
              sx={{
                order: Number(columns?.btn_search?.column_sequence_no) + 6,
              }}
            >
              <Typography level="title-sm" sx={{ mb: 1 }}>
                Device Info (XML)
              </Typography>
              <Textarea
                minRows={3}
                maxRows={8}
                value={deviceXml}
                readOnly
                slotProps={{ textarea: { style: { fontFamily: "monospace" } } }}
              />
            </Grid>
          ) : null}
        </>
      )}
    </FormProvider>
  );
};
export default React.memo(Fds_patient_abha_search_by_aadhar_biometric_seg);
Fds_patient_abha_search_by_aadhar_biometric_seg.displayName =
  "Fds_patient_abha_search_by_aadhar_biometric_seg";