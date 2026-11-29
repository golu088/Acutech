"use client";
import {
  containerSpacing2CSS,
  CSSEditIconBtn1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import {
  Alert,
  Avatar,
  Button,
  Card,
  Grid,
  IconButton,
  Link,
  Option,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { IPatientIds, IPhoneInput } from "./IRegistrationForm";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import InputRF from "@acutech_lib/InputRF";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  IAbhaByMobileFormColumnDetails,
  IAbhaProfile,
  IAbhaProfileTbl,
} from "./IAbdm_form_rules";
import parse from "html-react-parser";
import { toast, ToastContentProps } from "react-toastify";
import OtpInputRF from "@acutech_lib/OtpInputRF";
import CountTimerCircleAT from "@acutech_lib/CountTimerCircleAT";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  GetProfileDetailsAgainstAbhaEP,
  GetProfileDetailsAgainstMobileEP,
  SearchMultipleAbhaAgainstMobileEP,
  SendOTPAginstMultipleABHAEP,
  SendOTPForLoginMobileEP,
  VerifyOTPAginstMultipleABHAEP,
  VerifyOTPForLoginMobileEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/abha_profilesWEB";
import {
  CreateAbhaNumberViaAadhaarEP,
  SendOTPForCreateAbhaNumberEP,
} from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/create_abha_numberWEB";
import MaskInputRF from "@acutech_lib/MaskInputRF";
import SelectRF from "@acutech_lib/SelectRF";

interface IMData {
  index: number;
  ABHANumber: string;
  name: string;
  gender: string;
  kycVerified: string;
  authMethods: string[];
  auth_methods: string;
}
interface IDefault {
  txt_mobile_no: string;
  txt_mobile_otp: string;
  chk_agree: boolean;
  mobile_list_data: IMData[];
}
interface IProps {
  columns?: IAbhaByMobileFormColumnDetails;
  handleVerfy: () => Promise<void>;
  abhaDetailCallback: (data: IAbhaProfile, txnId: string) => void;
  patientIds: IPatientIds;
  checkOption: string;
  createABHACallback: () => void;
  tokenCallback: (token: string) => void;
}
const Fds_patient_abha_search_by_mobile_sgm = (props: IProps) => {
  const initValue: IDefault = {
    txt_mobile_no: "",
    chk_agree: false,
    txt_mobile_otp: "",
    mobile_list_data: [],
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

  //SendOTPForLoginMobileEP
  const [checkValid, setCheckValid] = React.useState("");
  const [searchLoading, setSearchLoading] = React.useState(false);
  const [verifyLoading, setVerifyLoading] = React.useState(false);
  const [txnId, setTxnId] = React.useState("");
  const [responseId, setResponseId] = React.useState(0);
  const [tablData, setTablData] = React.useState<IAbhaProfileTbl[]>([]);
  const [abhaNo, setAbhaNo] = React.useState("");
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
  const handleClear = () => {
    reset({ ...initValue });
    setTxnId("");
    setFocus("txt_mobile_no");
  };
  const ClickNewSearch = async () => {
    setTxnId("");
    setValue("txt_mobile_otp", "");
    setSearchLoading(true);
    const vValues = getValues("txt_mobile_no");
    const request = {
      loginHint: "mobile",
      loginId: vValues,
      otpSystem: "abdm",
    };
    try {
      await SendOTPForCreateAbhaNumberEP(request).then(async (res) => {
        setSearchLoading(true);
        if (res.action === "success") {
          const data = JSON.parse(res?.data);
          setTxnId(data?.txnId);
          toast[res.action as "success"](res.title);
        } else if (res?.action === "error") {
          toast.error(res.title);
        } else {
          toast.error("Something went wrong!");
        }
        setSearchLoading(false);
      });
    } finally {
      setSearchLoading(false);
    }
    setShowResend(false);
    setTimeout(() => {
      setShowResend(true);
    }, 60000);
  };
  const [sendOTP, setSendOTP] = React.useState({ count: 0, id: "" });
  const ClickInSearch = async () => {
    setTxnId("");
    setValue("txt_mobile_otp", "");
    setSearchLoading(true);
    const vValues = getValues("txt_mobile_no");
    const request = {
      loginHint: "mobile",
      loginId: vValues,
      otpSystem: "abdm",
    };
    try {
      // if (Number(props?.patientIds?.patient_id) > 0) {
      await SendOTPForLoginMobileEP(request).then(async (res) => {
        setTapSend((prev) => prev + 1);
        const cdata = JSON.parse(res.data);
        if (cdata && cdata?.error?.message) {
          setCheckValid(cdata?.error?.message);
        }
        setSearchLoading(true);
        if (res.action === "success") {
          setSendOTP((prev) =>
            prev?.id === vValues
              ? { count: prev?.count + 1, id: vValues }
              : { count: 1, id: vValues },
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
      });
    } finally {
      setSearchLoading(false);
    }

    //
  };
  const [showPassword, setShowPassword] = React.useState(false);
  const [searching, setSearching] = React.useState(false);

  const [multiListData, setMultiListData] = React.useState<{
    txnId: string;
    ABHA: IMData[];
  }>({ txnId: "", ABHA: [] });
  const handlOnSearchBtn = async () => {
    setSearching(true);
    const vValue = getValues();
    if (vValue?.txt_mobile_no === "") {
      toast.error("Please enter Mobile Number");
      setSearching(false);
      setMultiListData({ txnId: "", ABHA: [] });
      setFocus("txt_mobile_no");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(vValue?.txt_mobile_no || "")) {
      setFocus("txt_mobile_no");
      setMultiListData({ txnId: "", ABHA: [] });
      toast.error(
        "Incorrect Mobile Number! Please Enter Correct Mobile Number.",
      );
      setSearching(false);
      return;
    }
    const request = {
      mobile_number: vValue?.txt_mobile_no,
    };
    try {
      await SearchMultipleAbhaAgainstMobileEP(request).then(async (res) => {
        const cdata = JSON.parse(res?.data);
        console.log("cdata", cdata);
        if (cdata && cdata?.error?.message) {
          setCheckValid(cdata?.error?.message);
        }
        if (res.action == "success" && res?.data) {
          setMultiListData(cdata?.[0]);
        }
        if (res.action == "error") {
          setMultiListData({ txnId: "", ABHA: [] });
          toast.error(res.title);
        }
      });
    } finally {
      setSearching(false);
    }
  };
  const [authMethod, setAuthMethod] = React.useState("");
  const [checkIndex, setCheckIndex] = React.useState("");
  const handleOnSendOTP = async (data: IMData) => {
    setTxnId("");
    setValue("txt_mobile_otp", "");
    setSearchLoading(true);
    const values = getValues("mobile_list_data");
    if (
      values?.find((x) => x.index === data.index)?.auth_methods === "" ||
      values?.find((x) => x.index === data.index)?.auth_methods === null
    ) {
      toast.error("Please select Auth Method!");
      setSearchLoading(false);
      return;
    }
    setCheckIndex(data?.index?.toString());
    const request = {
      index: data.index,
      txnId: multiListData?.txnId,
      authMethods: values?.find((x) => x.index === data.index)?.auth_methods,
    };
    setAuthMethod(
      values?.find((x) => x.index === data.index)?.auth_methods ?? "",
    );
    try {
      await SendOTPAginstMultipleABHAEP(request).then(async (res) => {
        setTapSend((prev) => prev + 1);
        const cdata = JSON.parse(res.data);
        if (cdata && cdata?.error?.message) {
          setCheckValid(cdata?.error?.message);
        }
        setSearchLoading(true);
        if (res.action === "success") {
          setCheckValid("");
          setSendOTP((prev) =>
            prev?.id === data?.index
              ? { count: prev?.count + 1, id: data?.index }
              : { count: 1, id: data?.index },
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
      });
    } finally {
      setSearchLoading(false);
    }
  };

  const handleOnVerifyBtn = async () => {
    setVerifyLoading(true);
    const values = getValues();
    if (values?.txt_mobile_otp === "") {
      toast.error("Please enter OTP!");
      setVerifyLoading(false);
      return;
    }
    const request = {
      otpValue: values?.txt_mobile_otp,
      txnId: txnId,
      authMethods: authMethod,
      org_id: 0,
    };
    try {
      await VerifyOTPAginstMultipleABHAEP(request).then(async (res) => {
        setVerifyLoading(true);
        if (res.action === "success") {
          let action = res.action;
          props?.abhaDetailCallback(res?.data, txnId);
          props?.tokenCallback(res.data?.token);
          props?.handleVerfy();
          toast[action as "success"](res?.title);
        } else if (res?.action === "error") {
          toast.error(res.title);
        } else {
          toast.error("Something went wrong!");
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };
  const handleVerify = async () => {
    setVerifyLoading(true);
    const vValues = getValues();
    const request = {
      OTP: vValues.txt_mobile_otp,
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
      await VerifyOTPForLoginMobileEP(request).then(async (res) => {
        setVerifyLoading(true);
        if (res.action === "success") {
          let action = res.action;
          setTablData(res?.data);
          setResponseId(res.data[0]?.abha_profile_response_id);
          toast[action as "success"](res?.data[0].message);
        } else if (res?.action === "error") {
          toast.error(res.title);
        } else {
          toast.error("Something went wrong!");
        }
      });
    } finally {
      setVerifyLoading(false);
    }
    //
  };
  const handleNewVerify = async () => {
    setVerifyLoading(true);
    const vValues = getValues();
    const request = {
      OTP: vValues.txt_mobile_otp,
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
    const request1 = {
      OTP: vValues.txt_mobile_otp,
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
      // if (Number(props?.patientIds?.patient_id) > 0) {
      await CreateAbhaNumberViaAadhaarEP(request1).then(async (res) => {
        setVerifyLoading(true);
        if (res.action == "success") {
          let action = res.action;

          //ABHANumber
          setAbhaNo(res.data?.ABHANumber);
          setResponseId(res.data?.abha_transaction_response_id);
          toast[action as "success"](res?.data.message);
        } else {
          toast.error(res.data.message);
        }
      });
    } finally {
      setVerifyLoading(false);
    }
    //
  };
  const handlOnAction = async (data: any) => {
    const request1 = {
      flag: "USER_TOKEN",
      ref_table: "abdm_abha_profile_response",
      transaction_id: data?.txnId,
      ABHANumber: data?.ABHANumber,
      abha_profile_response_master_id: data?.abha_profile_response_id,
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
      await GetProfileDetailsAgainstMobileEP(request1).then(async (res) => {
        if (res.action == "success" && res?.data) {
          console.log("abhaByRef--1", res?.data);
          props?.abhaDetailCallback(res?.data, txnId);
          props?.handleVerfy();
        }
      });
    } finally {
      setVerifyLoading(false);
    }
  };
  console.log("cdata1", checkValid);
  React.useEffect(() => {
    if (txnId && abhaNo && responseId && responseId > 0) {
      ss();
    }
  }, [txnId, abhaNo, responseId]);
  const ss = async () => {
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
      if (Number(props?.patientIds?.patient_id) > 0) {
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

  const checkAgree = watch("chk_agree");
  React.useEffect(() => {
    if (tablData?.length === 1) {
      handlOnAction(tablData[0]);
    }
  }, [tablData]);
  const TablData = {
    txnId: "be161b2b-e754-4b50-a2be-2d0b8a9fc17c",
    ABHA: [
      {
        index: 1,
        ABHANumber: "xx-xxxx-xxxx-1143",
        name: "Manish Kumar",
        gender: "M",
        kycVerified: "true",
        authMethods: [
          "AADHAAR_OTP",
          "AADHAAR_BIO",
          "MOBILE_OTP",
          "DEMOGRAPHICS",
        ],
      },
      {
        index: 2,
        ABHANumber: "xx-xxxx-xxxx-1340",
        name: "Aditya Mani",
        gender: "M",
        kycVerified: "true",
        authMethods: [
          "AADHAAR_OTP",
          "AADHAAR_BIO",
          "MOBILE_OTP",
          "DEMOGRAPHICS",
        ],
      },
      {
        index: 3,
        ABHANumber: "xx-xxxx-xxxx-1438",
        name: "Simpi Kumari",
        gender: "F",
        kycVerified: "true",
        authMethods: [
          "AADHAAR_OTP",
          "AADHAAR_BIO",
          "MOBILE_OTP",
          "DEMOGRAPHICS",
        ],
      },
    ],
  };
  const authData = [
    { label: "Mobile Otp", value: "MOBILE_OTP" },
    { label: "Aadhaar Otp", value: "AADHAAR_OTP" },
  ];

  const {
    fields: mobilelistData,
    update: updateMobilelistData,
    remove,
    append,
  } = useFieldArray({
    control,
    name: "mobile_list_data",
  });
  React.useEffect(() => {
    const aDtaa = multiListData?.ABHA?.map((x) => {
      return {
        ...x,
        auth_methods: "MOBILE_OTP",
      };
    });
    if (multiListData?.ABHA && multiListData?.ABHA?.length > 0) {
      setValue("mobile_list_data", aDtaa);
    } else {
      setValue("mobile_list_data", []);
    }
  }, [multiListData]);

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.txt_enter_mobile_no?.column_visibility && (
          <Grid
            xs={12}
            sm={8}
            sx={{ order: columns?.txt_enter_mobile_no?.column_sequence_no + 1 }}
          >
            <MaskInputRF
              maskType="mobile"
              name={"txt_mobile_no"}
              onChange={(event: React.BaseSyntheticEvent) => {
                setSendOTP({ count: 0, id: "" });
              }}
              label={columns?.txt_enter_mobile_no?.column_display_name_1 ?? ""}
              title={columns?.txt_enter_mobile_no?.column_tool_tip ?? ""}
              isRequired={columns?.txt_enter_mobile_no?.column_not_null}
              placeholder={
                columns?.txt_enter_mobile_no?.column_place_holder ?? ""
              }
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
          xs={4}
          sx={{
            order: Number(columns?.txt_enter_mobile_no?.column_sequence_no) + 2,
          }}
        >
          <Stack marginTop={"12px"} spacing={2} direction="row" height={"24px"}>
            <Button
              variant="soft"
              onClick={() => handlOnSearchBtn()}
              loading={searching}
            >
              Search
            </Button>{" "}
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
        {mobilelistData?.length > 0 && (
          <Grid
            xs={12}
            sx={{
              order: 2,
              overflow: "auto",
            }}
          >
            <Table
              className="list_table"
              size="sm"
              aria-label="striped table"
              stripe={"odd"}
              borderAxis="xBetween"
              sx={CSSTableHeader1}
            >
              <thead>
                <tr>
                  <ColumnTH1 sx={{ width: 40 }}>{"Sl No."}</ColumnTH1>

                  <ColumnTH1 sx={{ width: 120 }}>{"Patient Name"}</ColumnTH1>

                  <ColumnTH1 sx={{ width: 110 }}>{"ABHA Number"}</ColumnTH1>

                  <ColumnTH1 sx={{ width: 70 }}>{"Gender"}</ColumnTH1>

                  <ColumnTH1 sx={{ width: 140 }}>{"Auth Method"}</ColumnTH1>

                  <ColumnTH1 sx={{ width: 125 }}>{"Action"}</ColumnTH1>
                </tr>
              </thead>

              <tbody>
                {mobilelistData?.map((data, index: number) => (
                  <tr key={data.id}>
                    <ColumnAT1 data-label={"Sl No."}>{data?.index}</ColumnAT1>

                    <ColumnAT1 data-label={"Patient Name"}>
                      {data?.name}
                    </ColumnAT1>
                    <ColumnAT1 data-label={"ABHA Number"}>
                      {data?.ABHANumber}
                    </ColumnAT1>

                    <ColumnAT1 data-label={"Gender"}>
                      {data?.gender == "M"
                        ? "Male"
                        : data?.gender == "F"
                          ? "Female"
                          : ""}
                    </ColumnAT1>

                    <ColumnAT1
                      style={{ width: 200 }}
                      data-label={"Auth Method"}
                    >
                      <SelectRF name={`mobile_list_data.${index}.auth_methods`}>
                        {authData?.map(
                          (item: { label: string; value: string }) => (
                            <Option key={item.value} value={item.value}>
                              {item.label}
                            </Option>
                          ),
                        )}
                      </SelectRF>
                    </ColumnAT1>

                    {columns?.txt_action?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_action?.column_display_name_1 ?? ""
                        }
                      >
                        <Tooltip
                          title={
                            txnId && sendOTP?.count > 0
                              ? "Resend OTP"
                              : (columns?.btn_search?.column_display_name_1 ??
                                "Get OTP")
                          }
                        >
                          <Button
                            onClick={() => {
                              handleOnSendOTP(data);
                            }}
                            loading={
                              searchLoading &&
                              checkIndex === data?.index?.toString()
                            }
                            variant="soft"
                            color="warning"
                            disabled={
                              (props?.checkOption === "CREATE_ABHA" &&
                                !checkAgree) ||
                              sendOTP?.count >= 3 ||
                              (showResend === false &&
                                txnId &&
                                checkIndex === data?.index?.toString())
                                ? true
                                : false
                            }
                          >
                            {txnId &&
                            sendOTP?.count > 0 &&
                            checkIndex === data?.index?.toString()
                              ? "Resend OTP"
                              : (columns?.btn_search?.column_display_name_1 ??
                                "Get OTP")}
                          </Button>
                        </Tooltip>
                      </ColumnAT1>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Grid>
        )}

        {props?.checkOption === "CREATE_ABHA" && (
          <Grid
            xs={12}
            container
            sx={{
              ...containerSpacing2CSS,
              order:
                Number(columns?.txt_enter_mobile_no?.column_sequence_no) + 2,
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
        {(checkValid == "User not found." ||
          checkValid ==
            "The mobile number you have entered does not match with any of the records. Please enter a different number.") && (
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
              <Button
                onClick={() => {
                  props?.createABHACallback();
                }}
              >
                Create ABHA
              </Button>

              {/* <Button
                sx={{ padding: "5px 10px" }}
                size="sm"
                title={
                  txnId && sendOTP?.count > 0
                    ? "Resend OTP"
                    : columns?.btn_search?.column_display_name_1 ?? "Get OTP"
                }
                variant="soft"
                color="warning"
                // startDecorator={<SearchIcon />}
                onClick={() => {
                  props?.checkOption === "CREATE_ABHA"
                    ? ClickNewSearch()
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
                {/* {columns?.btn_search?.column_display_name_1 ?? ""} */}
              {/* {txnId ? "Resend" : (columns?.btn_search?.column_display_name_1 ?? "")} */}
              {/* {txnId && sendOTP?.count > 0
                  ? "Resend OTP"
                  : columns?.btn_search?.column_display_name_1 ?? "Get OTP"}
              </Button> */}
            </Stack>
          </Grid>
        )}
        {sendOTP?.count >= 2 && (
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_search?.column_sequence_no) + 1 }}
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
              name={"txt_mobile_otp"}
              label={columns?.txt_enter_otp?.column_display_name_1 ?? ""}
              title={columns?.txt_enter_otp?.column_tool_tip ?? ""}
              placeholder={columns?.txt_enter_otp?.column_place_holder ?? ""}
              autoComplete="off"
            ></InputRF> */}
            <OtpInputRF
              name={"txt_mobile_otp"}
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
                onClick={() => {
                  handleOnVerifyBtn();
                }}
                loading={verifyLoading}
              >
                {columns?.btn_verify?.column_display_name_1 ?? ""}
              </Button>
            </Stack>
          </Grid>
        )}
        {tablData?.length > 1 && (
          <Grid
            xs={12}
            sx={{
              order: Number(columns?.txt_sl_no?.column_sequence_no) + 1,
              overflow: "auto",
            }}
          >
            <Table
              className="list_table"
              size="sm"
              aria-label="striped table"
              stripe={"odd"}
              borderAxis="xBetween"
              sx={CSSTableHeader1}
            >
              <thead>
                <tr>
                  {columns?.txt_sl_no?.column_visibility && (
                    <ColumnTH1 sx={{ width: 50 }}>
                      {columns?.txt_sl_no?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )}
                  {/* {columns?.txt_profile?.column_visibility && (
                    <ColumnTH1 sx={{ width: 50 }}>
                      {columns?.txt_profile?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )} */}
                  {columns?.txt_name?.column_visibility && (
                    <ColumnTH1 sx={{ width: 140 }}>
                      {columns?.txt_name?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )}
                  {columns?.txt_abha_no?.column_visibility && (
                    <ColumnTH1 sx={{ width: 120 }}>
                      {columns?.txt_abha_address?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )}
                  {columns?.txt_abha_address?.column_visibility && (
                    <ColumnTH1 sx={{ width: 120 }}>
                      {columns?.txt_abha_address?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )}
                  {columns?.txt_verified_status?.column_visibility && (
                    <ColumnTH1 sx={{ width: 120 }}>
                      {columns?.txt_verified_status?.column_display_name_1 ??
                        ""}
                    </ColumnTH1>
                  )}

                  {columns?.txt_action?.column_visibility && (
                    <ColumnTH1 sx={{ width: 120 }}>
                      {columns?.txt_action?.column_display_name_1 ?? ""}
                    </ColumnTH1>
                  )}
                </tr>
              </thead>

              <tbody>
                {tablData?.map((data: IAbhaProfileTbl, index: number) => (
                  <tr key={data?.abha_profile_response_id}>
                    {columns?.txt_sl_no?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_sl_no?.column_display_name_1 ?? ""
                        }
                      >
                        {index + 1}
                      </ColumnAT1>
                    )}
                    {/* {columns?.txt_profile?.column_visibility && (
                    <ColumnAT1
                      data-label={
                        columns?.txt_profile?.column_display_name_1 ?? ""
                      }
                    >
                      <Stack
                        direction={"row"}
                        sx={{
                          //   textAlign: "start",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        spacing={0.2}
                      >
                        <Avatar
                          size="sm"
                          sx={{
                            background: "#556cd6 ",
                            width: 25,
                            height: 25,
                            fontSize: "0.9rem",
                            color: "white",
                          }}
                        >
                          R
                        </Avatar>
                      </Stack>
                    </ColumnAT1>
                  )} */}
                    {columns?.txt_name?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_name?.column_display_name_1 ?? ""
                        }
                      >
                        {data?.name}
                      </ColumnAT1>
                    )}
                    {columns?.txt_abha_no?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_abha_no?.column_display_name_1 ?? ""
                        }
                      >
                        {data?.ABHANumber}
                      </ColumnAT1>
                    )}
                    {columns?.txt_abha_address?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_abha_address?.column_display_name_1 ?? ""
                        }
                      >
                        {data?.preferredAbhaAddress}
                      </ColumnAT1>
                    )}
                    {columns?.txt_verified_status?.column_visibility && (
                      <ColumnAT1
                        style={{ width: 200 }}
                        data-label={
                          columns?.txt_verified_status?.column_display_name_1 ??
                          ""
                        }
                      >
                        {data?.verifiedStatus}
                      </ColumnAT1>
                    )}

                    {columns?.txt_action?.column_visibility && (
                      <ColumnAT1
                        data-label={
                          columns?.txt_action?.column_display_name_1 ?? ""
                        }
                      >
                        <Tooltip title={"Select"}>
                          <IconButton
                            sx={CSSEditIconBtn1}
                            onClick={() => {
                              handlOnAction(data);
                            }}
                            size="sm"
                            variant="solid"
                          >
                            <CheckCircleIcon sx={{ ...iconSize_15px }} />
                          </IconButton>
                        </Tooltip>
                      </ColumnAT1>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Fds_patient_abha_search_by_mobile_sgm);
Fds_patient_abha_search_by_mobile_sgm.displayName =
  "Fds_patient_abha_search_by_mobile_sgm";
