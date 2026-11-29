"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import {
  Alert,
  Button,
  Card,
  Chip,
  Grid,
  IconButton,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import {
  IAbhaByAbhaNumberFormColumnDetails,
  IAbhaProfile,
} from "./IAbdm_form_rules";
import { useQuery } from "@tanstack/react-query";
import {
  GetProfileDetailsAgainstAbhaEP,
  SearchAgainstABHAEP,
  SendOTPForABHAAddressVerificationEP,
  SendOTPForLoginAbhaEP,
  VerifyOTPForLoginAbhaEP,
  VerifyOTPWithProfileDetailEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";

import { toast } from "react-toastify";
import { async } from "regenerator-runtime";
import OtpInputRF from "@acutech_lib/OtpInputRF";
import CountTimerCircleAT from "@acutech_lib/CountTimerCircleAT";
import parse from "html-react-parser";
import * as allVs from "@acutech_utils/validationSchema";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";

import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";
// import InputMask from "react-input-mask";

type AdditionalFieldType = "ABHA_No";

interface IDefault {
  txt_abha_address: string;
  txt_abha_otp?: string;
  chk_agree: boolean;
  ddl_auth_method: string;
}
interface IProps {
  handleVerfy: () => Promise<void>;
  abhaDetailCallback: (data: IAbhaProfile, txnId: string) => void;
  abhaLoading: (loading: boolean) => void;
  patientIds?: number;
  checkOption: string;
  createABHACallback: () => void;
  tokenCallback: (token: string) => void;
}
const Fds_patient_abha_search_by_abha_address_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValue: IDefault = {
    txt_abha_address: "",
    txt_abha_otp: "",
    chk_agree: false,
    ddl_auth_method: "MOBILE_OTP",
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

  const [searchLoading, setSearchLoading] = React.useState(false);
  const [verifyLoading, setVerifyLoading] = React.useState(false);
  const [txnId, setTxnId] = React.useState("");
  const [responseId, setResponseId] = React.useState(0);
  const [showResend, setShowResend] = React.useState(false);
  const [tapSend, setTapSend] = React.useState<number>(0);
  const [items, setItems] = React.useState<
    { code: string; description: string }[]
  >([]);

  React.useEffect(() => {
    fetch("/Content/abha_declaration_01_en-us.json")
      .then((response) => response.json())
      .then((data) => setItems(data?.data))
      .catch((error) => console.error("Error fetching the data:", error));
  }, []);
  const [authMethod, setAuthMethod] = React.useState([]);
  const [checkValid, setCheckValid] = React.useState("");
  const [checkLoading, setCheckLoading] = React.useState(false);
  const vsCheckABHAAddressRequired = (abhaAddress: string) => {
    if (!abhaAddress) return false;

    const abhaRegex =
      /^(?=.{8,18}@)(?![._])(?!.*[._]{2})(?!.*[._]@)[a-z0-9]+([._]?[a-z0-9]+)?@(abdm|sbx|ndhm)$/;

    return abhaRegex.test(abhaAddress);
  };
  const [abhaNumber, setAbhaNumber] = React.useState<string>("");
  const otpSystemList = [
    { label: "Mobile OTP", value: "MOBILE_OTP" },
    { label: "Aadhaar OTP", value: "AADHAAR_OTP" },
  ];

  const ClickInSearch = async () => {
    setCheckLoading(true);
    const vValues = getValues("txt_abha_address");
    if (!vsCheckABHAAddressRequired(vValues)) {
      toast.error("Invalid ABHA Address!");
      setAbhaNumber("");
      setTxnId("");
      setCheckLoading(false);
      setFocus("txt_abha_address");
      return;
    }
    if (vValues === "") {
      setCheckLoading(false);
      setAbhaNumber("");
      setTxnId("");
      toast.error("Please enter ABHA Address");
      setFocus("txt_abha_address");
      return;
    }
    const request = {
      abhaAddress: vValues,
    };
    try {
      const res = await SearchAgainstABHAEP(request);

      if (res?.action === "success") {
        const data = JSON.parse(res?.data);
        setAuthMethod(data?.authMethods);
        setAbhaNumber(data?.healthIdNumber);
        toast.success(res?.title);
        setCheckLoading(false);
      } else if (res?.action == "error") {
        toast.error(res?.title);
        setFocus("txt_abha_address");
        setTxnId("");
        handleClear();
        setCheckLoading(false);
      }
    } catch (error) {
      toast.error("InCorrect ABHA Address");
      setCheckLoading(false);
    } finally {
    }
    setCheckLoading(false);
  };
  const [sendOTP, setSendOTP] = React.useState({ count: 0, id: "" });
  const handleSendOTP = async () => {
    setTxnId("");
    setValue("txt_abha_otp", "");
    setSearchLoading(true);
    const cValues = getValues();
    if (cValues?.txt_abha_address === "") {
      toast.error("Please enter ABHA Address");
      setFocus("txt_abha_address");
      setTxnId("");
      setSearchLoading(false);
      return;
    } else if (cValues?.ddl_auth_method === "") {
      toast.error("Please select Auth Method");
      setFocus("ddl_auth_method");
      setTxnId("");
      setSearchLoading(false);
      return;
    }
    await handleSubmit(
      async (param: IDefault) => {
        const vValues = getValues();

        const request = {
          abhaAddress: vValues?.txt_abha_address,
          scope:
            vValues?.ddl_auth_method === "AADHAAR_OTP"
              ? "aadhaar-verify"
              : vValues?.ddl_auth_method === "MOBILE_OTP"
                ? "mobile-verify"
                : "aadhaar-verify",
          otpSystem:
            vValues?.ddl_auth_method === "AADHAAR_OTP"
              ? "aadhaar"
              : vValues?.ddl_auth_method === "MOBILE_OTP"
                ? "abdm"
                : "abdm",
        };
        try {
          await SendOTPForABHAAddressVerificationEP(request).then(
            async (res) => {
              setTapSend((prev) => prev + 1);
              const cdata = JSON.parse(res.data);
              if (cdata && cdata?.message) {
                setCheckValid(cdata?.message);
              }
              setSearchLoading(true);
              if (res?.action === "success") {
                setSendOTP((prev) =>
                  prev?.id === vValues?.txt_abha_address
                    ? { count: prev?.count + 1, id: vValues?.txt_abha_address }
                    : { count: 1, id: vValues?.txt_abha_address },
                );
                const data = JSON.parse(res?.data);
                setTxnId(data?.txnId);
                setShowResend(false);
                setTimeout(() => {
                  setShowResend(true);
                }, 60000);
                toast[res?.action as "success"](res?.title);
              } else if (res?.action === "error") {
                toast.error(res.title);
              } else {
                toast.error("Something went wrong!");
              }
              setSearchLoading(false);
            },
          );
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
    setFocus("txt_abha_address");
  };

  const handleVerify = async () => {
    props?.abhaLoading(true);
    setVerifyLoading(true);
    const vValues = getValues();
    const request = {
      OTP: vValues.txt_abha_otp,
      transaction_id: txnId,
      scope:
        vValues?.ddl_auth_method === "AADHAAR_OTP"
          ? "aadhaar-verify"
          : vValues?.ddl_auth_method === "MOBILE_OTP"
            ? "mobile-verify"
            : "aadhaar-verify",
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
      await VerifyOTPWithProfileDetailEP(request).then(async (res) => {
        setVerifyLoading(true);
        if (res.action == "success") {
          let action = res.action;
          props?.handleVerfy();
          setResponseId(res.data[0]?.abha_profile_response_id);
          const aData = res?.data;
          props?.abhaDetailCallback(
            {
              abha_number: aData?.ABHANumber,
              preferred_abha_address: aData?.preferredAbhaAddress,
              mobile: aData?.mobile,
              mobile_verified: aData?.mobileVerified,
              first_name: aData?.first_name,
              middle_name: aData?.middle_name,
              last_name: aData?.last_name,
              full_name: aData?.name,
              year_of_birth: aData?.year_of_birth,
              day_of_birth: aData?.day_of_birth,
              month_of_birth: aData?.month_of_birth,
              gender: aData?.gender,
              abha_status: aData?.abhaStatus,
              state_code: aData?.abdm_state_code,
              district_code: aData?.abdm_district_code,
              pincode: aData?.pin_code,
              address: aData?.address,
              state_name: aData?.state,
              district_name: aData?.district_name,
              subdistrict_name: "",
              town_name: "",
              kyc_verified: aData?.kyc_status === "VERIFIED" ? true : false,
              verification_status: aData?.kyc_status,
              verification_type: aData?.verification_type,
              source: aData?.auth_methods,
              abha_created_date: "",
              profile_photo: aData?.profilePhoto,
              kyc_photo: aData?.profilePhoto,
              auth_method: aData?.auth_methods,
              localized_detail_name: "",
              localized_detail_state: "",
              localized_detail_district: "",
              localized_detail_village: "",
              localized_detail_ward: "",
              localized_detail_gender: "",
              localized_label_name: "",
              localized_label_abha_number: "",
              localized_label_abha_address: "",
              localized_label_gender: "",
              localized_label_dob: "",
              localized_label_mobile: "",
              abha_profile_master_id: aData?.abha_profile_response_id,
              state_id: aData?.state_id,
              district_id: aData?.district_id,
            },
            txnId,
          );
          props?.tokenCallback(aData?.token);
          toast[action as "success"](res?.title);
        } else if (res?.action === "error") {
          toast.error(res.title);
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };

  const abhaNumWatch = watch().txt_abha_address;

  React.useEffect(() => {
    if (txnId) {
      const timer = setTimeout(() => {
        setShowResend(true);
      }, 60000);

      return () => clearTimeout(timer);
    }
  }, [txnId]);
  // React.useEffect(() => {
  //   if (authMethod) {
  //     setValue("ddl_auth_method", authMethod[0]);
  //   }
  // }, [authMethod]);
  const checkAgree = watch("chk_agree");

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {abhaNumber !== "" && (
          <Grid xs={12}>
            <Chip variant="soft" color="primary">
              <Typography level="title-sm">
                ABHA No. :{" "}
                <ABDMLabelAT maskType="abha" maskedValue={abhaNumber} />
              </Typography>
            </Chip>
          </Grid>
        )}
        <Grid xs={12} sm={5}>
          <InputRF
            name={"txt_abha_address"}
            label={"ABHA Address"}
            title={"ABHA Address"}
            placeholder={"ABHA Address"}
            autoComplete="off"
            onChange={(event: React.BaseSyntheticEvent) => {
              setSendOTP({ count: 0, id: "" });
            }}
            // onBlur={() => ClickInSearch()}
          ></InputRF>
        </Grid>
        <Grid xs={4} sm={2}>
          <Stack marginTop={"12px"} spacing={2} direction="row" height={"24px"}>
            <Button
              sx={{ padding: "5px 10px" }}
              variant="soft"
              color="primary"
              title={"Clear"}
              size="sm"
              loading={checkLoading}
              onClick={() => ClickInSearch()}
            >
              Check
            </Button>
          </Stack>
        </Grid>
        <Grid xs={10} sm={3.5}>
          <SelectRF
            name={"ddl_auth_method"}
            label={"Auth Method"}
            title={"Auth Method"}
            placeholder={"Auth Method"}
          >
            {otpSystemList?.map((x) => (
              <Option key={x?.value} value={x?.value}>
                {x?.label}
              </Option>
            ))}
          </SelectRF>
        </Grid>

        <Grid xs={4} sm={1.5}>
          <Stack marginTop={"12px"} spacing={2} direction="row" height={"24px"}>
            {" "}
            <IconButton
              sx={{ padding: "5px 10px" }}
              variant="soft"
              color="danger"
              title={"Clear"}
              size="sm"
              onClick={() => handleClear()}
            >
              <ClearAllIcon></ClearAllIcon>
            </IconButton>
          </Stack>
        </Grid>
        {props?.checkOption === "CREATE_ABHA" && (
          <Grid
            xs={12}
            container
            sx={{
              ...containerSpacing2CSS,
            }}
          >
            <Grid xs={12}>
              <Card sx={{ overflow: "auto", height: "200px" }}>
                {items?.map((item) => (
                  <Typography level="body-xs" key={item?.code}>
                    {parse(item.description)}
                  </Typography>
                ))}
              </Card>
            </Grid>
            <Grid xs={12}>
              <CheckboxRF name="chk_agree" label="I agree"></CheckboxRF>
            </Grid>
          </Grid>
        )}
        <Grid xs={12} sm={12}>
          <Stack
            marginTop={2}
            spacing={2}
            direction="row"
            height={"28px"}
            justifyContent={"end"}
          >
            {checkValid == "User not found" && (
              <Button
                onClick={() => {
                  props?.createABHACallback();
                }}
              >
                Create ABHA
              </Button>
            )}

            <Button
              sx={{ padding: "5px 10px" }}
              size="sm"
              title={txnId && sendOTP?.count > 0 ? "Resend OTP" : "Get OTP"}
              variant="soft"
              color="warning"
              onClick={handleSendOTP}
              // startDecorator={<SearchIcon />}
              loading={searchLoading}
              disabled={
                (props?.checkOption === "CREATE_ABHA" && !checkAgree) ||
                sendOTP?.count >= 3 ||
                (showResend === false && txnId)
                  ? true
                  : false
              }
            >
              {txnId && sendOTP?.count > 0 ? "Resend OTP" : "Get OTP"}
              {/* {columns?.btn_search?.column_display_name_1 ?? ""} */}
            </Button>
          </Stack>
        </Grid>
        {sendOTP?.count >= 2 && (
          <Grid xs={12}>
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
        {txnId && (
          <Grid xs={12} sm={8}>
            <OtpInputRF
              name={"txt_abha_otp"}
              otpLength={6}
              label={"Enter verification Code (OTP)"}
            ></OtpInputRF>
          </Grid>
        )}

        {txnId && (
          <Grid xs={12} sm={4}>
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
                title={"Verify"}
                onClick={() => handleVerify()}
                loading={verifyLoading}
              >
                {"Verify"}
              </Button>
            </Stack>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Fds_patient_abha_search_by_abha_address_seg);
Fds_patient_abha_search_by_abha_address_seg.displayname =
  "Fds_patient_abha_search_by_abha_address_seg";
