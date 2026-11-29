import {
  containerSpacing2CSS,
  CSSDialogTitle,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { Check } from "@mui/icons-material";
import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  Step,
  StepButton,
  StepIndicator,
  Stepper,
  Table,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SendIcon from "@mui/icons-material/Send";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import {
  GetConsentFetchDetailEP,
  GetConsentRequestDetailEP,
  GetConsentStatusRequestEP,
  GetLatestTxnDateByConsentRequestIDEP,
} from "@acutech_WEP/Abdmcon/HIU/hiuWEB/hiuWEB";
import { QueryObserverResult, useQuery } from "@tanstack/react-query";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import Loader1 from "../../../../_Layouts/Loader1";
import { useMediaQuery, useTheme } from "@mui/material";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
interface IProps {
  openConsentDetails: boolean;
  OnCloseDetailsPopup: (onClose: boolean) => void;
  consentId: number;
  consentReqId: string;
  ConsentStatusHistory: { status: string; statusOn: string }[];
  expiredData: { expired_date: string; is_expired: number };
  transactionRefech: () => Promise<QueryObserverResult<any, Error>>;
  hasData: number;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
const Sym_abdm_user_consent_details_seg = (props: IProps) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const stepData = props?.ConsentStatusHistory ?? [];
  const steps =
    props?.expiredData?.is_expired === 1
      ? [
          ...stepData?.filter((item) => item.status !== "EXPIRED"),
          {
            status: "EXPIRED",
            statusOn: props?.expiredData?.expired_date,
          },
        ]
      : (stepData ?? []);
  const [activeStep, setActiveStep] = React.useState({
    active: 0,
    step: "INITIATED",
  });

  const { data: systemProfileValues } = useQuery<IGetSystemProfileValuesEP>({
    queryKey: ["GetSystemProfileValuesEP"],
    queryFn: async () => {
      const profileNames = "ABDM_FACILITY_ID";
      const res = await GetSystemProfileValuesEP(profileNames, true);
      return res.data && res.data.length > 0 ? res.data[0] : null;
    },
  });

  const {
    isLoading: isConsentRequestDataLoading,
    error: consentRequestDataError,
    data: consentRequestData,
    isFetching: isConsentRequestDataFeching,
  } = useQuery({
    queryKey: [
      "GetConsentRequestDetailEP",
      props?.consentId,
      systemProfileValues?.profile_defined_value,
    ],
    queryFn: async () => {
      return await GetConsentRequestDetailEP(
        "",
        props?.consentId,

        true,
        0,
        0,
        "",
        0,
        0,
        0,
        "",
        systemProfileValues?.profile_defined_value as "",
      );
    },
  });

  const {
    isLoading: isConsentFetchDataLoading,
    error: consentFetchDataError,
    data: consentFetchData,
    isFetching: isConsentFetchDataFeching,
  } = useQuery({
    queryKey: [
      "GetConsentFetchDetail",
      props?.consentId,
      systemProfileValues?.profile_defined_value,
    ],
    queryFn: async () => {
      return await GetConsentFetchDetailEP(
        "",
        props?.consentId,

        true,
        0,
        0,
        "",
        0,
        0,
        0,
        "",
        systemProfileValues?.profile_defined_value as "",
      );
    },
  });

  const consentReqData = consentRequestData?.data
    ? consentRequestData?.data[0]
    : {};
  const consentFetData = consentFetchData?.data
    ? consentFetchData?.data[0]
    : {};
  const [disableBtn, setDisableBtn] = React.useState(false);
  const transctionRefech = () => {
    props?.transactionRefech();
    setDisableBtn(true);
  };

  return (
    <Modal open={props?.openConsentDetails}>
      <ModalDialog size="sm" layout={fullScreen ? "fullscreen" : "center"}>
        <LayoutSet1
          title={"Consent Details"}
          toolbar={
            <ModalClose
              sx={{
                alignItems: "start",
              }}
              onClick={() => {
                setDisableBtn(false);
                props?.OnCloseDetailsPopup(false);
              }}
            />
          }
        >
          <DialogContent
            sx={{
              width: { xs: "93vw", md: "60w", lg: "63vw" },
              paddingRight: { xs: "6px", md: "10px" },
              paddingLeft: { xs: "4px", md: "15px" },
              maxHeight: { xs: 700, sm: 1000, md: 450 },
              // overflow: 'visible',
              overflow: "auto",
            }}
          >
            <Stepper sx={{ width: "100%" }}>
              {steps?.map((step, index) => (
                <Step
                  key={step?.status}
                  indicator={
                    <StepIndicator
                      variant={activeStep?.active <= index ? "soft" : "solid"}
                      color={activeStep?.active < index ? "neutral" : "primary"}
                    >
                      {activeStep?.active <= index ? index + 1 : <Check />}
                    </StepIndicator>
                  }
                >
                  <StepButton
                    onClick={() => {
                      setActiveStep({ active: index, step: step?.status });
                    }}
                  >
                    <Typography level="body-sm">{step?.status}</Typography>
                  </StepButton>
                </Step>
              ))}
            </Stepper>
            {activeStep?.step === "INITIATED" ? (
              isConsentRequestDataFeching ? (
                <Loader1
                  msg={
                    isConsentRequestDataFeching === true
                      ? "Loading..."
                      : "Checking.."
                  }
                ></Loader1>
              ) : consentRequestData?.data === null ? (
                "Data Not Found"
              ) : (
                <Grid container sx={containerSpacing2CSS}>
                  <Grid sm={10}>
                    <Typography level="body-xs">
                      Current Status :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.status}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Consent Id :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.consentId}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      ABHA Address :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.patientAbhaAddress}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Patient Name :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.patientName ?? ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Age/D.O.B. :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.age ?? ""} /{" "}
                        {props?.patientData?.dob
                          ? new Date(
                              props?.patientData?.dob,
                            ).toLocaleDateString("en-GB")
                          : ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Gender :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.gender ?? ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Purpose :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.purpose}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Requester :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.requesterName}
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                  <Grid sm={2} display={"flex"} alignItems={"center"}>
                    {steps[1]?.status === "GRANTED" && (
                      <Button
                        onClick={() => {
                          setActiveStep({ active: 1, step: "GRANTED" });
                        }}
                      >
                        <ArrowForwardIcon fontSize="small" />
                      </Button>
                    )}
                    {steps[1]?.status === "EXPIRED" && (
                      <Button
                        onClick={() => {
                          setActiveStep({ active: 1, step: "EXPIRED" });
                        }}
                      >
                        <ArrowForwardIcon fontSize="small" />
                      </Button>
                    )}
                    {steps[1]?.status === "DENIED" && (
                      <Button
                        onClick={() => {
                          setActiveStep({ active: 1, step: "DENIED" });
                        }}
                      >
                        <ArrowForwardIcon fontSize="small" />
                      </Button>
                    )}
                  </Grid>

                  <Grid sm={12}>
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      Requested Documents:
                    </Typography>
                    <Table
                      className="list_table"
                      size="sm"
                      variant="outlined"
                      borderAxis="both"
                      sx={{
                        //   borderCollapse: "collapse",
                        "& th": {
                          backgroundColor: "var(--Main-Header-Background)",
                          color: "white",
                          height: "0.4rem",
                          fontSize: "11px",
                          padding: "3px",
                        },
                        "& td": {
                          height: "unset !important",
                          padding: "0px 5px",
                        },
                      }}
                    >
                      <thead>
                        <tr>
                          <th>Document Name</th>
                          <th>Permission</th>
                          <th>Status</th>
                          <th>Requested On</th>
                        </tr>
                      </thead>
                      <tbody>
                        {consentReqData?.documents?.map(
                          (x: {
                            documentName: string;
                            permission: string;
                            status: string;
                            requestedOn: string;
                          }) => (
                            <tr key={x?.documentName}>
                              <td>{x?.documentName}</td>
                              <td>{x?.permission}</td>
                              <td>{x?.status}</td>
                              <td>
                                {x?.requestedOn
                                  ? isParseDateFormatter(
                                      new Date(x?.requestedOn),
                                      GlobalDateTimeFormat(),
                                    )
                                  : ""}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </Table>
                  </Grid>
                  <Grid sm={12}>
                    <Typography level="body-xs">
                      Valid Date From :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.validFrom
                          ? isParseDateFormatter(
                              new Date(consentReqData?.validFrom),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Valid Date To :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.validTo
                          ? isParseDateFormatter(
                              new Date(consentReqData?.validTo),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Expiry Date :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.expiryDate
                          ? isParseDateFormatter(
                              new Date(consentReqData?.expiryDate),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Created On :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentReqData?.requestedOn
                          ? isParseDateFormatter(
                              new Date(consentReqData?.requestedOn),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                </Grid>
              )
            ) : activeStep?.step === "GRANTED" ? (
              isConsentFetchDataFeching ? (
                <Loader1
                  msg={
                    isConsentFetchDataFeching === true
                      ? "Loading..."
                      : "Checking.."
                  }
                ></Loader1>
              ) : consentFetchData?.data === null ? (
                "Data Not Found"
              ) : (
                <Grid container sx={containerSpacing2CSS}>
                  <Grid sm={10}>
                    <Typography level="body-xs">
                      Current Status :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.status}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Consent Id :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.consentId}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      ABHA Address :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.patientAbhaAddress}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Patient Name :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.patientName ?? ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Age/D.O.B. :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.age ?? ""} /{" "}
                        {props?.patientData?.dob
                          ? new Date(
                              props?.patientData?.dob,
                            ).toLocaleDateString("en-GB")
                          : ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Gender :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.patientData?.gender ?? ""}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Purpose :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.purpose}
                      </Typography>{" "}
                    </Typography>
                    <Typography level="body-xs">
                      Requester :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.requesterName}
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                  <Grid sm={2} display={"flex"} alignItems={"center"}>
                    <Stack direction={"column"} spacing={1}>
                      {" "}
                      {props?.hasData === 0 && (
                        <Button
                          disabled={disableBtn}
                          onClick={() => transctionRefech()}
                        >
                          Refetch
                        </Button>
                      )}
                      <Stack direction={"row"} spacing={1}>
                        {steps[0]?.status === "INITIATED" && (
                          <Button
                            onClick={() => {
                              setActiveStep({ active: 0, step: "INITIATED" });
                            }}
                          >
                            <ArrowBackIcon fontSize="small" />
                          </Button>
                        )}
                        {steps[2]?.status === "REVOKED" && (
                          <Button
                            onClick={() => {
                              setActiveStep({ active: 2, step: "REVOKED" });
                            }}
                          >
                            <ArrowForwardIcon fontSize="small" />
                          </Button>
                        )}
                        {steps[2]?.status === "EXPIRED" && (
                          <Button
                            onClick={() => {
                              setActiveStep({ active: 2, step: "EXPIRED" });
                            }}
                          >
                            <ArrowForwardIcon fontSize="small" />
                          </Button>
                        )}
                      </Stack>
                    </Stack>
                  </Grid>

                  <Grid sm={12}>
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      Requested Documents:
                    </Typography>
                    <Table
                      className="list_table"
                      size="sm"
                      variant="outlined"
                      borderAxis="both"
                      sx={{
                        "& th": {
                          backgroundColor: "var(--Main-Header-Background)",
                          color: "white",
                          height: "0.4rem",
                          fontSize: "11px",
                          padding: "3px",
                        },
                        "& td": {
                          height: "unset !important",
                          padding: "0px 5px",
                        },
                      }}
                    >
                      <thead>
                        <tr>
                          <th>Document Name</th>
                          <th>Permission</th>
                          <th>Status</th>
                          <th>Requested On</th>
                          <th>Granted On</th>
                        </tr>
                      </thead>
                      <tbody>
                        {consentFetData?.documents?.map(
                          (x: {
                            documentName: string;
                            permission: string;
                            status: string;
                            requestedOn: string;
                            grantedOn: string;
                          }) => (
                            <tr key={x?.documentName}>
                              <td>{x?.documentName}</td>
                              <td>{x?.permission}</td>
                              <td>{x?.status}</td>
                              <td>
                                {x?.requestedOn
                                  ? isParseDateFormatter(
                                      new Date(x?.requestedOn),
                                      GlobalDateTimeFormat(),
                                    )
                                  : ""}
                              </td>
                              <td>
                                {x?.grantedOn
                                  ? isParseDateFormatter(
                                      new Date(x?.grantedOn),
                                      GlobalDateTimeFormat(),
                                    )
                                  : ""}
                              </td>
                            </tr>
                          ),
                        )}
                      </tbody>
                    </Table>
                  </Grid>
                  <Grid sm={12}>
                    <Typography level="body-xs">
                      Valid Date From :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.validFrom
                          ? isParseDateFormatter(
                              new Date(consentFetData?.validFrom),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Valid Date To :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.validTo
                          ? isParseDateFormatter(
                              new Date(consentFetData?.validTo),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Expiry Date :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.expiryDate
                          ? isParseDateFormatter(
                              new Date(consentFetData?.expiryDate),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>{" "}
                    <Typography level="body-xs">
                      Granted On :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {consentFetData?.grantedOn
                          ? isParseDateFormatter(
                              new Date(consentFetData?.grantedOn),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                </Grid>
              )
            ) : activeStep?.step === "REVOKED" ? (
              <Grid container sx={containerSpacing2CSS}>
                <Grid sm={10}>
                  <Typography level="body-xs">
                    Current Status :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      Revoked
                    </Typography>
                  </Typography>
                  <Typography level="body-xs">
                    Revoked On :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      {steps?.find((s) => s.status === "REVOKED")?.statusOn
                        ? isParseDateFormatter(
                            new Date(
                              steps?.find((s) => s.status === "REVOKED")
                                ?.statusOn ?? "",
                            ),
                            GlobalDateTimeFormat(),
                          )
                        : ""}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid xs={2}>
                  {steps[1]?.status === "REVOKED" ? (
                    <Button
                      onClick={() => {
                        setActiveStep({ active: 0, step: "INITIATED" });
                      }}
                    >
                      <ArrowBackIcon fontSize="small" />
                    </Button>
                  ) : (
                    <Button
                      onClick={() => {
                        setActiveStep({ active: 1, step: "GRANTED" });
                      }}
                    >
                      <ArrowBackIcon fontSize="small" />
                    </Button>
                  )}
                </Grid>
              </Grid>
            ) : activeStep?.step === "EXPIRED" ? (
              <Grid container sx={containerSpacing2CSS}>
                <Grid sm={10}>
                  <Typography level="body-xs">
                    Current Status :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      Expired
                    </Typography>
                  </Typography>
                  <Typography level="body-xs">
                    Expired On :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      {props?.expiredData?.expired_date
                        ? isParseDateFormatter(
                            new Date(props?.expiredData?.expired_date),
                            GlobalDateTimeFormat(),
                          )
                        : ""}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid xs={2}>
                  <Button
                    onClick={() => {
                      setActiveStep({ active: 0, step: "INITIATED" });
                    }}
                  >
                    <ArrowBackIcon fontSize="small" />
                  </Button>
                </Grid>
              </Grid>
            ) : activeStep?.step === "DENIED" ? (
              <Grid container sx={containerSpacing2CSS}>
                <Grid sm={10}>
                  <Typography level="body-xs">
                    Current Status :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      Denied
                    </Typography>
                  </Typography>
                  <Typography level="body-xs">
                    Denied On :{" "}
                    <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                      {props?.expiredData?.expired_date
                        ? isParseDateFormatter(
                            steps?.find((s) => s.status === "DENIED")
                              ?.statusOn ?? "",
                            GlobalDateTimeFormat(),
                          )
                        : ""}
                    </Typography>
                  </Typography>
                </Grid>
                <Grid xs={2}>
                  <Button
                    onClick={() => {
                      setActiveStep({ active: 0, step: "INITIATED" });
                    }}
                  >
                    <ArrowBackIcon fontSize="small" />
                  </Button>
                </Grid>
              </Grid>
            ) : (
              <></>
            )}
          </DialogContent>

          <DialogActions sx={{ justifyContent: "center" }}>
            <Button
              variant="outlined"
              color="danger"
              onClick={() => props?.OnCloseDetailsPopup(false)}
              sx={{ minWidth: "100px" }}
            >
              Close
            </Button>
          </DialogActions>
        </LayoutSet1>
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Sym_abdm_user_consent_details_seg);
Sym_abdm_user_consent_details_seg.displayName =
  "Sym_abdm_user_consent_details_seg";
