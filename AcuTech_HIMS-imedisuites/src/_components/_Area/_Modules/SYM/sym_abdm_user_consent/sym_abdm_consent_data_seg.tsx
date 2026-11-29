import {
  containerSpacing2CSS,
  CSSDialogTitle,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import {
  Alert,
  Button,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import * as React from "react";
import Sym_immunization_abdm_seg from "../sym_immunization_abdm/sym_immunization_abdm_seg";
import Sym_discharge_summary_abdm_seg from "../sym_immunization_abdm/sym_discharge_summary_abdm_seg";
import Sym_prescription_abdm_seg from "../sym_immunization_abdm/sym_prescription_abdm_seg";
import Sym_diagnosis_abdm_seg from "../sym_immunization_abdm/Sym_diagnosis_abdm_seg";
import Sym_opconsultation_abdm_seg from "../sym_immunization_abdm/sym_opconsultation_abdm_seg";
import Sym_health_document_abdm_seg from "../sym_immunization_abdm/sym_health_document_abdm_seg";
import Sym_invoice_record_abdm_seg from "../sym_immunization_abdm/sym_invoice_record_abdm_seg";
import Sym_wellness_abdm_seg from "../sym_immunization_abdm/sym_wellness_abdm_seg";
import TimerIcon from "@mui/icons-material/Timer";
import {
  BundleEntry,
  Composition,
  FhirBundle,
} from "./ISym_abdm_user_consent_seg";
import Loader1 from "../../../../_Layouts/Loader1";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { useMediaQuery, useTheme } from "@mui/material";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
TimeAgo.addLocale(en);
interface IProps {
  openConsentData: boolean;
  OnCloseDetailsPopup: (onClose: boolean) => void;
  consentId: number;
  transactionHistory: FhirBundle[];
  istransactionFeching: boolean;
  istransactionLoading: boolean;
  isHealthInfoLoading: boolean;
  isHealthInfoFeching: boolean;
  handleOnClose: () => void;
  lastRefetch: () => Promise<QueryObserverResult<any, Error>>;
  lastDate: [
    {
      latest_transaction_date: string;
      last_updated_text: string;
      diff_in_min: number;
    },
  ];
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
interface IData {
  ddl_hi_types: string[];
}
const Sym_abdm_consent_data_seg = (props: IProps) => {
  const defaultValue: IData = { ddl_hi_types: [] };
  const formMethods = useForm<IData>({
    defaultValues: defaultValue,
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
  const cData = props?.transactionHistory;
  const getHiTypes = (response: FhirBundle[]) => {
    const hiTypesMap = new Map();

    response?.forEach((bundle) => {
      bundle?.entry?.forEach((entry) => {
        if (entry?.resource?.resourceType === "Composition") {
          const coding = entry?.resource?.type?.coding?.[0];
          const type = entry?.resource?.type?.text;
          if (type && type) {
            hiTypesMap.set(type, {
              code: type,
              name: type.replace(/\s+/g, ""),
            });
          }
          if (coding?.code && coding?.display) {
            hiTypesMap.set(coding.code, {
              code: coding.code,
              name: coding.display.replace(/\s+/g, ""),
            });
          }
        }
      });
    });

    return Array.from(hiTypesMap.values());
  };
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const hiType = getHiTypes(cData);
  const vValues = watch("ddl_hi_types");
  const aData = React.useMemo(() => {
    if (!vValues?.length) return cData ?? [];

    const selectedCodes = vValues.map((v) => v);

    return (
      cData?.filter((bundle) =>
        bundle?.entry?.some(
          (entry) =>
            (entry?.resource?.resourceType === "Composition" &&
              selectedCodes.includes(
                entry?.resource?.type?.coding?.[0]?.code ?? "",
              )) ||
            selectedCodes.includes(entry?.resource?.type?.text ?? ""),
        ),
      ) ?? []
    );
  }, [cData, vValues]);

  console.log("hiType--", aData, vValues, hiType);
  return (
    <FormProvider {...formMethods}>
      <Modal open={props?.openConsentData}>
        <ModalDialog
          size="sm"
          layout={fullScreen ? "fullscreen" : "center"}
          sx={{
            // paddingLeft: 0,
            height: "100vh",
          }}
        >
          <LayoutSet1
            title={"Consent Request Data"}
            toolbar={
              <Stack
                direction={"row"}
                sx={{
                  display: "flex",
                }}
                gap={1}
              >
                <ModalClose
                  sx={{
                    alignItems: "start",
                  }}
                  onClick={() => {
                    props?.OnCloseDetailsPopup(false);
                    props?.handleOnClose();
                  }}
                />
              </Stack>
            }
          >
            <DialogContent
              sx={{
                width: { xs: "93vw", md: "60vw", lg: "63vw" },
                paddingRight: { xs: "6px", md: "10px" },
                paddingLeft: { xs: "4px", md: "15px" },
                // maxHeight: { xs: 700, sm: 1000, md: 450 },
                // overflow: 'visible',
                overflow: "auto",
              }}
            >
              {props?.istransactionLoading || props?.istransactionFeching ? (
                <Loader1
                  msg={
                    props?.istransactionFeching === true
                      ? "Loading..."
                      : "Checking.."
                  }
                ></Loader1>
              ) : aData?.length > 0 ? (
                <Grid container sx={containerSpacing2CSS}>
                  <Grid xs={12} sx={{ display: "flex" }}>
                    {aData?.length > 0 && (
                      <FormLabelAT>Hi Types : </FormLabelAT>
                    )}
                    {aData?.length > 0 && (
                      <SelectRF
                        name="ddl_hi_types"
                        multiple
                        sx={{ flex: 1 }}
                        formControlSx={{ width: "90%" }}
                      >
                        {hiType?.map((x) => (
                          <Option key={x?.code} value={x?.code}>
                            {x?.name}
                          </Option>
                        ))}
                      </SelectRF>
                    )}{" "}
                  </Grid>
                  {props?.lastDate?.[0]?.diff_in_min > 5 && (
                    <Grid xs={3} sm={2}>
                      <Button
                        loading={
                          props?.isHealthInfoFeching ||
                          props?.isHealthInfoLoading
                        }
                        onClick={() => {
                          props?.lastRefetch();
                          props?.OnCloseDetailsPopup(false);
                          props?.handleOnClose();
                        }}
                      >
                        Refetch
                      </Button>
                    </Grid>
                  )}{" "}
                  <Grid xs={5} sm={5}>
                    <Typography level="body-xs">
                      Last Updated :{" "}
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        {props?.lastDate && props?.lastDate?.length > 0
                          ? isParseDateFormatter(
                              new Date(
                                props?.lastDate[0]?.latest_transaction_date,
                              ),
                              GlobalDateTimeFormat(),
                            )
                          : ""}
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                  <Grid xs={4} sm={5}>
                    <Typography
                      level="body-xs"
                      sx={{ display: "flex", justifyContent: "flex-end" }}
                    >
                      <TimerIcon sx={iconSize_15px} />
                      <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                        <ReactTimeAgo
                          date={
                            props?.lastDate[0]?.latest_transaction_date
                              ? new Date(
                                  props?.lastDate?.[0]?.latest_transaction_date,
                                )
                              : 0
                          }
                          locale="en-US"
                        />
                      </Typography>{" "}
                    </Typography>
                  </Grid>
                  {aData?.map((x) =>
                    x?.entry.find(
                      (e: BundleEntry) =>
                        e?.resource?.resourceType == "Composition" &&
                        e?.resource?.type?.coding?.some(
                          (c) => c?.code === "41000179103",
                        ),
                    ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_immunization_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e.resource?.resourceType === "Composition" &&
                          e.resource?.type?.coding?.some(
                            (c) => c.code === "373942005",
                          ),
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_discharge_summary_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e?.resource?.resourceType === "Composition" &&
                          e.resource?.type?.coding?.some(
                            (c) => c.code === "440545006",
                          ),
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_prescription_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e?.resource?.resourceType === "Composition" &&
                          e.resource?.type?.coding?.some(
                            (c) => c.code === "721981007",
                          ),
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_diagnosis_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e?.resource?.resourceType === "Composition" &&
                          e.resource?.type?.coding?.some(
                            (c) => c.code === "371530004",
                          ),
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_opconsultation_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e.resource?.resourceType === "Composition" &&
                          e.resource?.type?.coding?.some(
                            (c) => c.code === "419891008",
                          ),
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_health_document_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e.resource?.resourceType === "Composition" &&
                          e.resource?.type?.text == "Invoice Record",
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_invoice_record_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : x?.entry?.find(
                        (e) =>
                          e.resource?.resourceType === "Composition" &&
                          e.resource?.type?.text == "Wellness Record",
                      ) ? (
                      <Grid sm={12} key={x?.id}>
                        <Sym_wellness_abdm_seg
                          aData={x}
                          patientData={props?.patientData}
                        />
                      </Grid>
                    ) : (
                      <></>
                    ),
                  )}
                </Grid>
              ) : (
                <Grid xs={12}>
                  <Alert
                    variant="soft"
                    color="danger"
                    endDecorator={
                      <Button
                        loading={
                          props?.isHealthInfoFeching ||
                          props?.isHealthInfoLoading
                        }
                        onClick={() => {
                          props?.lastRefetch();
                          props?.OnCloseDetailsPopup(false);
                          props?.handleOnClose();
                        }}
                        variant="soft"
                        color="warning"
                      >
                        Refetch
                      </Button>
                    }
                  >
                    {" "}
                    Something went Wrong!
                  </Alert>
                </Grid>
              )}
            </DialogContent>
          </LayoutSet1>{" "}
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(Sym_abdm_consent_data_seg);
Sym_abdm_consent_data_seg.displayName = "Sym_abdm_consent_data_seg";
