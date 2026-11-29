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
import SearchIcon from "@mui/icons-material/Search";
import {
  IAbhaByAbhaNumberFormColumnDetails,
  IAbhaProfile,
} from "./IAbdm_form_rules";
import { useQuery } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { async } from "regenerator-runtime";
import OtpInputRF from "@acutech_lib/OtpInputRF";
import CountTimerCircleAT from "@acutech_lib/CountTimerCircleAT";
import parse from "html-react-parser";
import * as allVs from "@acutech_utils/validationSchema";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import {
  GetProfileDetailsAgainstAbhaEP,
  SendOTPForLoginAbhaEP,
  VerifyOTPForLoginAbhaEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";
import SelectRF from "@acutech_lib/SelectRF";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import MaskInputRF from "@acutech_lib/MaskInputRF";
import { iconSize_14px, iconSize_15px } from "@acutech_appearance/iconSize";
import BorderColorIcon from "@mui/icons-material/BorderColor";
type AdditionalFieldType = "ABHA_No";

interface IDefault {
  txt_abha_num: string;
  txt_abha_otp?: string;
  chk_agree: boolean;
  ddl_auth_method: string;
}
interface IProps {
  columns?: IAbhaByAbhaNumberFormColumnDetails;
  handleVerfy: () => Promise<void>;
  abhaDetailCallback: (data: IAbhaProfile, txnId: string) => void;
  abhaLoading: (loading: boolean) => void;
  checkOption: string;
  createABHACallback: () => void;
  tokenCallback: (token: string) => void;
}
const Fds_patient_abha_search_by_abha_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValue: IDefault = {
    txt_abha_num: "",
    txt_abha_otp: "",
    chk_agree: false,
    ddl_auth_method: "abdm",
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
  const [checkValid, setCheckValid] = React.useState("");
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [verifyLoading, setVerifyLoading] = React.useState(false);
  const [txnId, setTxnId] = React.useState("");
  const [responseId, setResponseId] = React.useState(0);
  const [showResend, setShowResend] = React.useState(false);
  const [tapSend, setTapSend] = React.useState<number>(0);
  const [items, setItems] = React.useState<
    { code: string; description: string }[]
  >([]);
  const otpSystemList = [
    { label: "Mobile OTP", value: "abdm" },
    { label: "Aadhaar OTP", value: "aadhaar" },
  ];

  React.useEffect(() => {
    fetch("/Content/abha_declaration_01_en-us.json")
      .then((response) => response.json())
      .then((data) => setItems(data?.data))
      .catch((error) => console.error("Error fetching the data:", error));
  }, []);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };
  const [sendOTP, setSendOTP] = React.useState({ count: 0, id: "" });
  const ClickInSearch = async () => {
    setTxnId("");
    setValue("txt_abha_otp", "");
    setSearchLoading(true);

    await handleSubmit(
      async (param: IDefault) => {
        const vValues = getValues();

        const request = {
          loginHint: "abha-number",
          loginId: vValues?.txt_abha_num,
          otpSystem: vValues?.ddl_auth_method,
        };
        try {
          const res: any = await SendOTPForLoginAbhaEP(request);
          setTapSend((prev) => prev + 1);
          const cdata = JSON.parse(res.data);
          if (cdata && cdata?.error?.message) {
            setCheckValid(cdata?.error?.message);
          }
          if (res.action === "success") {
            const data = JSON.parse(res?.data);
            setSendOTP((prev) =>
              prev?.id === vValues?.txt_abha_num
                ? { count: prev?.count + 1, id: vValues?.txt_abha_num }
                : { count: 1, id: vValues?.txt_abha_num },
            );
            setTxnId(data.txnId);
            setShowResend(false);
            setTimeout(() => {
              setShowResend(true);
            }, 60000);
            toast.success(res?.title);
          } else if (res.action === "error") {
            setTxnId("");
            toast.error(res.title);
          }
        } catch (error) {
          toast.error("An error occurred while sending OTP.");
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

  // const ClickInSearch = async () => {
  //     setSearchLoading(true);
  //     const vValues = getValues("txt_abha_num");
  //     const request = {
  //       loginHint: "abha-number",
  //       loginId: vValues,
  //       otpSystem: "abdm",
  //     };
  //     try {
  //       await SendOTPForLoginAbhaEP(request).then(async (res) => {
  //         setSearchLoading(true);
  //         if (res.action === "success") {
  //           const data = JSON.parse(res?.data);
  //           setTxnId(data.txnId);
  //           toast[res.action as "success"](res?.title);
  //         } else {
  //           toast.error(res.data.message);
  //         }
  //         setSearchLoading(false);
  //       });
  //     } finally {
  //       setSearchLoading(false);
  //     }
  //     //
  //   };

  const handleClear = () => {
    reset({ ...initValue });
    setTxnId("");
    setFocus("txt_abha_num");
  };

  const handleVerify = async () => {
    props?.abhaLoading(true);
    setVerifyLoading(true);
    const vValues = getValues();
    const request = {
      OTP: vValues.txt_abha_otp,
      transaction_id: txnId,
      otpSystem: vValues?.ddl_auth_method,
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
      await VerifyOTPForLoginAbhaEP(request).then(async (res) => {
        setVerifyLoading(true);
        if (res.action == "success") {
          let action = res.action;
          setResponseId(res.data[0]?.abha_profile_response_id);
          props?.tokenCallback(res.data[0]?.token);
          toast[action as "success"](res?.title);
        } else if (res?.action === "error") {
          toast.error(res.title);
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };

  const abhaNumWatch = watch().txt_abha_num;
  React.useEffect(() => {
    if (txnId && abhaNumWatch && responseId && responseId > 0) {
      props?.abhaLoading(true);
      ss();
      props?.handleVerfy();
      props?.abhaLoading(false);
    }
  }, [txnId, abhaNumWatch, responseId, props?.abhaLoading]);

  React.useEffect(() => {
    if (txnId) {
      const timer = setTimeout(() => {
        setShowResend(true);
      }, 60000);

      return () => clearTimeout(timer);
    }
  }, [txnId]);
  const checkAgree = watch("chk_agree");
  const ss = async () => {
    const request1 = {
      flag: "USER_TOKEN",
      ref_table: "abdm_abha_profile_response",
      transaction_id: txnId,
      ABHANumber: abhaNumWatch,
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
      await GetProfileDetailsAgainstAbhaEP(request1).then(async (res) => {
        if (res.action == "success" && res?.data) {
          console.log("abhaByRef--1", res?.data);
          props?.abhaDetailCallback(res?.data, txnId);
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "ABHA_No": {
          return columns?.txt_enter_abha_no?.column_visibility &&
            columns?.txt_enter_abha_no?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_enter_abha_no
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_enter_abha_no?.column_display_name_1,
                  columns?.txt_enter_abha_no?.column_not_null,
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns],
  );

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.txt_enter_abha_no?.column_visibility && (
          <Grid
            xs={5}
            sx={{ order: columns?.txt_enter_abha_no?.column_sequence_no + 1 }}
          >
            {/* <InputMask></InputMask> */}
            {/* <InputMask mask={"99-9999-9999-9999"}></InputMask> */}
            <MaskInputRF
              maskType="abha"
              name={"txt_abha_num"}
              storeMasked={true}
              label={columns?.txt_enter_abha_no?.column_display_name_1 ?? ""}
              title={columns?.txt_enter_abha_no?.column_tool_tip ?? ""}
              rules={fieldValidations("ABHA_No")}
              //isRequired={columns?.txt_enter_abha_no?.column_not_null}
              placeholder={
                columns?.txt_enter_abha_no?.column_place_holder ?? ""
              }
              onChange={(event: React.BaseSyntheticEvent) => {
                setSendOTP({ count: 0, id: "" });
              }}
              autoComplete="off"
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
          xs={5}
          sx={{
            order: Number(columns?.txt_enter_abha_no?.column_sequence_no) + 2,
          }}
        >
          <SelectRF name="ddl_auth_method" label={"Auth Method"}>
            {otpSystemList?.map((x) => (
              <Option key={x?.value} value={x?.value}>
                {x?.label}
              </Option>
            ))}
          </SelectRF>
        </Grid>
        <Grid
          xs={2}
          sx={{
            order: Number(columns?.txt_enter_abha_no?.column_sequence_no) + 2,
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
            xs={12}
            container
            sx={{
              ...containerSpacing2CSS,
              order: Number(columns?.txt_enter_abha_no?.column_sequence_no) + 2,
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
            {checkValid == "User not found." && (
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
                onClick={ClickInSearch}
                // startDecorator={<SearchIcon />}
                loading={searchLoading}
                disabled={
                  sendOTP?.count >= 3 ||
                  (props?.checkOption === "CREATE_ABHA" && !checkAgree) ||
                  (showResend === false && txnId)
                    ? true
                    : false
                }
              >
                {/* {txnId ? "Resend" : (columns?.btn_search?.column_display_name_1 ?? "")} */}
                {txnId && sendOTP?.count > 0
                  ? "Resend OTP"
                  : (columns?.btn_search?.column_display_name_1 ?? "Get OTP")}
                {/* {columns?.btn_search?.column_display_name_1 ?? ""} */}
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
        {columns?.txt_enter_otp?.column_visibility && txnId && (
          <Grid
            xs={12}
            sm={8}
            sx={{ order: columns?.txt_enter_otp?.column_sequence_no + 1 }}
          >
            {/* <InputRF
              name={"txt_abha_otp"}
              label={columns?.txt_enter_otp?.column_display_name_1 ?? ""}
              title={columns?.txt_enter_otp?.column_tool_tip ?? ""}
              placeholder={columns?.txt_enter_otp?.column_place_holder ?? ""}
              autoComplete="off"
            ></InputRF> */}
            <OtpInputRF
              name={"txt_abha_otp"}
              otpLength={6}
              label={"Enter verification Code (OTP)"}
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
                onClick={() => handleVerify()}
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
export default React.memo(Fds_patient_abha_search_by_abha_seg);
Fds_patient_abha_search_by_abha_seg.displayname =
  "Fds_patient_abha_search_by_abha_seg";
