import React from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  checkIFNotNullANDNotEmpty,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import { useMediaQuery, useTheme } from "@mui/material";
import Person4Icon from "@mui/icons-material/Person4";
import { QRCodeCanvas } from "qrcode.react";
import Fds_patient_qrcode_popup_segment from "./fds_patient_qrcode_popup_segment";
import Fds_patient_avtar_popup_segment from "./fds_patient_avtar_popup_segment";
import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";

export interface IPatientTemplateRes1 {
  patient_encounter_id: number;
  patient_id: number;
  doctor_id?: number;
  employee_id?: number;
  patient_name?: string;
  encounter_date?: string;
  registration_date?: string | undefined;
  gender?: string;
  admission_date?: string | undefined;
  billing_number?: string;
  admission_number?: string;
  registration_number?: string;
  customer_code?: string;
  in_time?: string;
  customer_type?: string;
  out_time?: string;
  ip_number?: string;
  registration_date_with_time?: string;
  dt_casualty_date?: string;
  casual_number?: string;
  price_list_id?: number;
  customer_location_id?: number;
  bed_number?: string;
  doctor_name?: string;
  department_name?: string;
  department_id?: number;
  floor_number?: string;
  room_number?: string;
  facility_name?: string;
  booking_id?: number;
  bill_status?: string | null;
  customer_number?: string;
  customer_name?: string;
  billing_date?: string | Date;
  booking_number?: string;
  billing_header_id?: number | null
  opd_billing_date?: Date | string,
  opd_billing_number?: string,
  opd_billing_status?: string,
  credit_memo_number?: string,
  credit_billing_date?: string | Date,
  credit_billing_status?: string
  discharge_date?: string | Date;
  bill_finalized_remarks?: string;
  finalised_by?: string;
  bill_finalised_date?: string | Date;
  discharge_internal_remark?: string;
  discharge_remarks?: string;
  discharge_by?: string;
  discharge_reason?: string;
  discharge_number?: string;
}

export interface IPatientDetails {
  customer_type?: string;
  patient_id: number;
  patient_encounter_id: number;
  patient_address_id: number;
  registration_number: string;
  patient_name: string;
  cell_phone: string;
  gender: string;
  age: string;
  patient_address: string;
  encounter_type: string;
  ip_number: string;
  ib_number: string;
  avtar: string;
  doctor_name: string;
  doctor_id: number;
  department_name: string;
  admission_number: string;
  admission_date: string;
  registration_date: string;
  bed_number: string;
  facility_name: string;
  room_name: string;
  room_id: string;
  bed_name: string;
  floor_number: string;
  abha_number: string;
  abha_address: string;
  att_name?: string;
  att_relation?: string;
  att_address?: string;
  att_contact_number?: string;
  admisison_type?: string;
  in_time?: string;
  customer_code?: string;
  customer_number?: string;
  floor_name?: string;
  room_number?: string;
  customer_location_name?: string
}

const skeletonCSS: SxProps = {
  ...skeleton1CSS,
  minHeight: "80px",
};

const fontStyle: SxProps = { fontSize: "11px", fontWeight: "bold" };
const formAtStyle: SxProps = { width: "78px", fontSize: "11px" };
const ToolTipLabel = React.memo(
  ({ label, value }: { label: string; value: string }) => {
    return (
      <Typography
        sx={{
          fontSize: "11px",
          color: "black",
        }}
        endDecorator={
          <FormLabelAT
            sx={{
              fontSize: "11px",
            }}
          >
            {value}
          </FormLabelAT>
        }
      >
        {label ?? "HI"}
        {" : "}
      </Typography>
    );
  },
);

interface AttendentToolTipProps {
  patient?: IPatientDetails;
}
interface BEDToolTipProps {
  patient?: IPatientDetails;
}

const AttendentToolTip = React.memo(({ patient }: AttendentToolTipProps) => {
  return (
    <Box
      sx={{
        width: "240px",
        rowGap: "5px",
        border: "grey 1px solid",
        borderRadius: "8px",
        padding: "3px",
      }}
    >
      <ToolTipLabel
        label="Attendant Name"
        value={patient?.att_name ?? ""}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Rel. With Patient"
        value={patient?.att_relation ?? ""}
      ></ToolTipLabel>

      <Tooltip title={"CellPhone"} arrow>
        <ABDMLabelAT
          maskType={"mobile"}
          maskedValue={patient?.att_contact_number ?? ""}
        />
      </Tooltip>
      <ToolTipLabel
        label="Address"
        value={patient?.att_address ?? ""}
      ></ToolTipLabel>
    </Box>
  );
});
const BedToolTip = React.memo(({ patient }: BEDToolTipProps) => {
  return (
    <Box
      sx={{
        width: "240px",
        rowGap: "5px",
        border: "grey 1px solid",
        borderRadius: "8px",
        padding: "3px",
      }}
    >
      <ToolTipLabel
        label="Room No."
        value={patient?.room_number ?? ""}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Bed No."
        value={patient?.bed_number ?? ""}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Facility"
        value={patient?.facility_name ?? ""}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Floor Name"
        value={patient?.floor_name ?? ""}
      ></ToolTipLabel>

      {/* <Divider></Divider>

        <Stack alignItems={"center"}>
          {" "}
          <Button
            variant="plain"
            sx={{
              ...fontStyle,
              color: "#20a6bb",
              padding: "0px",
              minHeight: "0px",
              "&.Mui-focused, &:hover": {
                backgroundColor: "transparent",
                color: "#167483",
              },
              backgroundColor: "transparent",
            }}
          >
            Click to view more details
          </Button>
        </Stack> */}
    </Box>
  );
});

const PatientDetails = React.memo(
  ({
    patientDetails,
    isLoading,
  }: {
    patientDetails: IPatientDetails | undefined;
    isLoading: boolean;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Stack spacing={0.5}>
          <Typography
            sx={{
              color: "#20a6bb",
              fontSize: "11px",
              fontWeight: "bold",
            }}
            component="label"
          >
            {patientDetails?.patient_name}
          </Typography>

          <Stack
            gap={0.8}
            sx={{
              flexDirection: "row",
            }}
          >
            <Tooltip arrow title="Gender" placement="top-start">
              <Typography
                startDecorator={
                  <WcIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                {patientDetails?.gender}
              </Typography>
            </Tooltip>

            <Tooltip arrow title="Age" placement="top-start">
              <Typography
                sx={{
                  minWidth: "92px",
                }}
                startDecorator={
                  <EventIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                {patientDetails?.age}
              </Typography>
            </Tooltip>
          </Stack>
          <Stack direction={"row"}>
            <Tooltip arrow title="Registration No." placement="top-start">
              <Typography fontSize={11} fontWeight={"bold"}>
                {"UHID:"}
                {patientDetails?.registration_number}{" "}
              </Typography>
            </Tooltip>
            <Tooltip arrow title="Registration Date." placement="top-end">
              <Typography fontSize={11} fontWeight={"bold"}>
                {" | "}
                {patientDetails?.registration_date}
              </Typography>
            </Tooltip>
          </Stack>

          {checkIFNotNullANDNotEmpty(patientDetails?.abha_number ?? "") && (
            <Tooltip arrow title="ABHA Number" placement="top-start">
              <Typography fontSize={11} fontWeight={"bold"}>
                {"ABHA No. : "}

                <ABDMLabelAT
                  maskType={"abha"}
                  maskedValue={patientDetails?.abha_number ?? ""}
                />
              </Typography>
            </Tooltip>
          )}

          {checkIFNotNullANDNotEmpty(patientDetails?.abha_address ?? "") && (
            <Tooltip arrow title="ABHA Address" placement="top-start">
              <Typography fontSize={11} fontWeight={"bold"}>
                {"ABHA @ : "}
                {patientDetails?.abha_address ?? ""}
              </Typography>
            </Tooltip>
          )}

          {patientDetails?.cell_phone && patientDetails?.cell_phone !== "" && (
            <Tooltip arrow title="Mobile No." placement="top-start">
              <Typography
                startDecorator={
                  <PhoneIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                <ABDMLabelAT
                  maskType={"mobile"}
                  maskedValue={patientDetails?.cell_phone ?? ""}
                />
              </Typography>
            </Tooltip>
          )}
        </Stack>
      </Skeleton>
    );
  },
);

const PatientAddress = React.memo(
  ({
    patientDetails,
    isLoading,
    isAdmissionSectionVisible,
    isPatientSectionVisible,
  }: {
    patientDetails: IPatientDetails | undefined;
    isLoading: boolean;
    isPatientSectionVisible: boolean;
    isAdmissionSectionVisible: boolean;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Box
          sx={{
            minHeight:
              isPatientSectionVisible === true ||
                isAdmissionSectionVisible === true
                ? "inherit"
                : "79px",
          }}
        >
          <Typography
            sx={{
              fontSize: "11px",
              fontWeight: "bold",
              textAlign: "left",
              color: "#20a6bb",
            }}
            startDecorator={
              <LocationOnIcon
                sx={{
                  ...iconSize_13px,
                }}
              />
            }
          >
            Patient Address
          </Typography>

          <Typography
            sx={{
              marginTop: "3px",
            }}
            fontSize={11}
            fontWeight={"bold"}
          >
            {patientDetails?.patient_address?.replace(/,$/, "")}
          </Typography>

          <Tooltip
            sx={{
              backgroundColor: "white",
              padding: 0,
            }}
            arrow
            title={<AttendentToolTip patient={patientDetails} />}
          >
            <Typography
              sx={{
                fontSize: "11px",
                fontWeight: "bold",
                textAlign: "left",
                color: "#20a6bb",
              }}
              startDecorator={
                <Person4Icon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
            >
              Attendant Details
            </Typography>
          </Tooltip>
          <Tooltip arrow title="Attendant Name " placement="top-start">
            <Typography
              sx={{
                marginTop: "3px",
              }}
              fontSize={11}
              fontWeight={"bold"}
            >
              {patientDetails?.att_name}{" "}
              {patientDetails?.att_relation
                ? `(${patientDetails.att_relation})`
                : ""}
            </Typography>
          </Tooltip>

          <Tooltip
            arrow
            title="Attendant CellPhone Number "
            placement="top-start"
          >
            <Typography
              sx={{
                marginTop: "3px",
              }}
              fontSize={11}
              fontWeight={"bold"}
            >
              {patientDetails?.att_contact_number && (
                <ABDMLabelAT
                  maskType={"mobile"}
                  maskedValue={patientDetails?.att_contact_number ?? ""}
                />
              )}
            </Typography>
          </Tooltip>
        </Box>
      </Skeleton>
    );
  },
);

const AdmissionDetails = React.memo(
  ({
    patientDetails,
    isLoading,
    bedtooltipshow,
  }: {
    patientDetails: IPatientDetails | undefined;
    isLoading: boolean;
    bedtooltipshow: boolean;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={skeletonCSS}
      >
        <Stack>
          <Stack spacing={0.5}>
            <Stack direction={"row"} spacing={0.5}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#20a6bb",
                }}
                noWrap
                startDecorator={
                  <Diversity3Icon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
              >
                {patientDetails?.encounter_type == "IPD" && "Sponser Details"}
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#0a0a0a",
                }}
              ></Typography>
            </Stack>
            {/* <Stack direction={"row"} spacing={0.5}>
              {patientDetails?.encounter_type === "IPD" && (
                <Tooltip arrow title="Sponser Type" placement="top-start">
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      textAlign: "left",
                      color: "#0a0a0a",
                    }}
                  >
                    {" "}
                    {patientDetails?.customer_type as string}
                  </Typography>
                </Tooltip>
              )} */}

            <Tooltip arrow title="Company Name" placement="top-start">
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#0a0a0a",
                }}
              >
                {/* {" | "} */}
                {patientDetails?.customer_code ??
                  (patientDetails?.customer_number as string)}
              </Typography>
            </Tooltip>
            <Tooltip arrow title="Location Name" placement="top-start">
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#0a0a0a",
                }}
              >
                {/* {" | "} */}
                {patientDetails?.customer_location_name}
              </Typography>
            </Tooltip>
            {/* </Stack> */}
          </Stack>

          <Stack spacing={0.5}>
            <Stack direction={"row"} spacing={0.5}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#20a6bb",
                }}
                noWrap
                startDecorator={
                  <ListAltIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
              >
                {patientDetails?.encounter_type == "IPD"
                  ? "Admission Details :"
                  : "Bill Details"}
                <span></span>
                {patientDetails?.encounter_type === "IPD" ? (
                  <Tooltip arrow title="Admission Date" placement="top-start">
                    <span>
                      {"  "}
                      {isParseDateFormatter(
                        (patientDetails?.in_time as unknown) as Date,
                        GlobalDateTimeFormat(),
                      )}
                    </span>
                  </Tooltip>
                ) : (
                  <Tooltip
                    arrow
                    title="Registration Date"
                    placement="top-start"
                  >
                    <span>{patientDetails?.registration_date as string} </span>
                  </Tooltip>
                )}
              </Typography>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#0a0a0a",
                }}
              >
                {patientDetails?.admisison_type ? "|" : ""}
                {/* {"|"} */}
              </Typography>
              <Tooltip arrow title={"Addmission Type"}>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    textAlign: "left",
                    color: "#0a0a0a",
                  }}
                >
                  {patientDetails?.admisison_type
                    ? `(${patientDetails.admisison_type})`
                    : ""}
                  {/* ({patientDetails?.admisison_type}) */}
                </Typography>
              </Tooltip>
            </Stack>
            <Stack direction={"row"} spacing={0.5}>
              {patientDetails?.encounter_type === "IPD" ? (
                <Tooltip arrow title="Admission No." placement="top-start">
                  <Typography
                    sx={{
                      fontSize: "11px",
                      fontWeight: "bold",
                      textAlign: "left",
                      color: "#0a0a0a",
                    }}
                  >
                    {" "}
                    {patientDetails?.admission_number as string}
                  </Typography>
                </Tooltip>
              ) : (
                <Tooltip arrow title="Registration No." placement="top-start">
                  <CustomTypograpgy
                    label="Reg. No."
                    value={patientDetails?.registration_number as string}
                  ></CustomTypograpgy>
                </Tooltip>
              )}

              <Tooltip arrow title="IB Number." placement="top-start">
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    textAlign: "left",
                    color: "#0a0a0a",
                  }}
                >
                  {" | "}
                  {patientDetails?.ib_number as string}
                </Typography>
              </Tooltip>
            </Stack>
            {checkIFNotNullANDNotEmpty(patientDetails?.bed_number ?? "") && (
              <Stack
                sx={{
                  flexGrow: 1,
                  // alignSelf: "center",
                }}
              >
                <Tooltip
                  sx={{
                    backgroundColor: "white",
                    padding: 0,
                  }}
                  arrow
                  title={
                    bedtooltipshow ? (
                      <BedToolTip patient={patientDetails} />
                    ) : (
                      undefined
                    )
                  }
                >
                  <span style={{ display: "inline-block" }}>
                    <CustomTypograpgy
                      label="Bed No."
                      value={`${patientDetails?.bed_number ?? ''}-${patientDetails?.room_number ?? ''} | ${patientDetails?.facility_name ?? ''} | ${patientDetails?.floor_name ?? ''}`}
                      // value={
                      //   patientDetails?.bed_number +
                      //   " (" +
                      //   patientDetails?.facility_name +
                      //   " )"
                      // }
                      sxLabel={{
                        minWidth: "40px",
                      }}
                    ></CustomTypograpgy>
                  </span>
                </Tooltip>
              </Stack>
            )}
            <Tooltip arrow title={"Primary Doctor Name ( Deparment )"}>
              <Typography
                startDecorator={
                  <PersonIcon
                    sx={{
                      ...iconSize_15px,
                    }}
                  />
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                {checkIFNotNullANDNotEmpty(patientDetails?.doctor_name ?? "")
                  ? patientDetails?.doctor_name +
                  (patientDetails?.department_name &&
                    patientDetails?.department_name !== ""
                    ? " ( " + (patientDetails?.department_name ?? "") + " )"
                    : "")
                  : ""}
              </Typography>
            </Tooltip>
          </Stack>
        </Stack>
      </Skeleton>
    );
  },
);

const CustomTypograpgy = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxStack,
    sxValue,
  }: {
    label: string;
    value: string;
    sxLabel?: SxProps;
    sxStack?: SxProps;
    sxValue?: SxProps;
  }) => {
    const commonStyle: SxProps = {
      fontSize: "11px",
      fontWeight: "bold",
    };

    return (
      <Stack
        direction={"row"}
        spacing={0.4}
        sx={{
          alignSelf: "flex-start",
          ...sxStack,
        }}
      >
        <Typography
          sx={{ ...commonStyle, minWidth: "57px", color: "black", ...sxLabel }}
          level="body-xs"
        >
          {label}
        </Typography>
        <Typography
          sx={{ ...commonStyle, minWidth: "5px", color: "black" }}
          level="body-xs"
        >
          :
        </Typography>
        <Typography
          sx={{ ...commonStyle, color: "#000000d4", ...sxValue }}
          level="body-xs"
        >
          {value}
        </Typography>
      </Stack>
    );
  },
);

PatientDetails.displayName = "PatientDetails";
PatientAddress.displayName = "PatientAddress";
AdmissionDetails.displayName = "AdmissionDetails";
CustomTypograpgy.displayName = "CustomTypograpgy";

interface IPatientProps {
  patient_id?: number;
  patient_encounter_id?: number;
  billing_header_id?: string;
  doctor_id?: number;
  flag?: string;
  handleGetpatientDetail?:
  | ((vPatientData: IPatientTemplateRes1) => void)
  | undefined;
  admission_number?: string;
  onHandleLoading?: ({ isLoading }: { isLoading: boolean }) => void;
  reafresToken?: string;
  ssn?: string;
  isPatientSectionVisible?: boolean;
  isAddressSectionVisible?: boolean;
  isAdmissionSectionVisible?: boolean;
  isAvtarSectionVisible?: boolean;
  patientCallback?: (patientData: any) => void;
  BillingHeaderId?: number;
  forceSmallScreen?: boolean;
  bedtooltipshow?: boolean;
  refreshKey?: string;
}

const Fds_patient_admitted_details_segment1 = ({
  ref,
  admission_number,
  onHandleLoading,
  handleGetpatientDetail,
  reafresToken,
  patient_encounter_id,
  doctor_id,
  patient_id,
  ssn,
  isPatientSectionVisible = true,
  isAddressSectionVisible = true,
  isAdmissionSectionVisible = true,
  isAvtarSectionVisible = true,
  BillingHeaderId,
  patientCallback,
  forceSmallScreen = false,
  bedtooltipshow = true,
  refreshKey,
}: IPatientProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(true);
  const [patientDetails, setPatientDetails] = React.useState<IPatientDetails>();
  const [open, setOpen] = React.useState<boolean>(false);
  const [Uhidnumber, setUhidnumber] = React.useState<string>("");
  const [avtaropen, setAvtarOpen] = React.useState<boolean>(false);
  const [avtar, setAvtar] = React.useState<{
    name: string;
    avtar: string;
  }>({
    name: "",
    avtar: "",
  });
  const {
    isLoading: isDataLoading,
    error: error,
    data: patientDetailsData,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    queryKey: [
      "patientAdmBDetails",
      admission_number,
      reafresToken,
      ,
      patient_encounter_id,
      doctor_id,
      ssn,
      BillingHeaderId,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientAdmissionBillDetailsEP(
        patient_id ?? 0,
        patient_encounter_id ?? 0,
        admission_number,
        ssn,
        BillingHeaderId,
      );
    },
  });

  React.useEffect(() => {
    const vPatientDetails = patientDetailsData?.data;
    setPatientDetails(vPatientDetails);
    setLoading((isError || isDataLoading) && !vPatientDetails);

    const res = {
      ...vPatientDetails,
      patient_encounter_id: vPatientDetails?.patient_encounter_id ?? 0,
      patient_id: vPatientDetails?.patient_id ?? 0,
      doctor_id: vPatientDetails?.doctor_id ?? 0,
    };

    const shouldCallHandler =
      (admission_number && admission_number !== "") ||
      (patient_encounter_id ?? 0) > 0 ||
      (doctor_id ?? 0) > 0 ||
      (patient_id ?? 0) > 0 ||
      (ssn && ssn !== "") ||
      (BillingHeaderId ?? 0) > 0;

    if (shouldCallHandler && isDataLoading === false) {
      handleGetpatientDetail && handleGetpatientDetail(res);
    }
  }, [
    isDataLoading,
    patientDetailsData,
    admission_number,
    patient_encounter_id,
    doctor_id,
    patient_id,
    ssn,
    BillingHeaderId,
  ]);

  React.useEffect(() => {
    onHandleLoading && onHandleLoading({ isLoading: isLoading });
  }, [isLoading]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return {
          patient_id: patientDetails?.patient_id,
          doctor_id: patientDetails?.patient_id,
          patient_name: patientDetails?.patient_name,
          admission_number: patientDetails?.admission_number,
          ib_number: patientDetails?.ib_number,
        };
      },
    }),
    [patientDetails],
  );
  React.useEffect(() => {
    if (patientCallback) {
      patientCallback(patientDetails);
    }
  }, [patientCallback, patientDetails]);
  const theme = useTheme();
  // const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));
  const actualLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

  // ⭐ ALL SCREEN OVERRIDES
  const isLargeScreen = forceSmallScreen ? false : actualLargeScreen;
  const isSmall = forceSmallScreen ? true : !actualLargeScreen;

  const dividerColor = "var(--Main-Header-Background)";
  const sectionPadding = "5px";
  const handleOnOpen = React.useCallback(
    (vOpen?: boolean, uhid?: string) => {
      setOpen(vOpen ?? false);
      setUhidnumber(uhid ?? "");
    },
    [open],
  );
  const handleOnAvtaropen = React.useCallback(
    (vOpen?: boolean, user?: { name: string; avtar: string }) => {
      setAvtarOpen(vOpen ?? false);
      setAvtar(user ?? { name: "", avtar: "" });
    },
    [open],
  );
  return (
    <React.Fragment>
      {!isDataLoading && (isError || !patientDetailsData?.data) ? (
        <Box display={"flex"} justifyContent={"center"}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {patientDetailsData?.action !== "success" &&
              !patientDetails?.patient_id
              ? "Data Not Found"
              : "Something wrong happened"}
          </Typography>
        </Box>
      ) : (
        <Stack
          alignItems={"center"}
          flexDirection={isSmall ? "column" : "row"}
          // flexDirection={{ xs: "row", md: "row", lg: "row" }}
          sx={{
            "& .MuiDivider-root": {
              "--Divider-lineColor": dividerColor,
            },
          }}
        >
          <Stack
            sx={{
              flexWrap: isSmall ? "wrap" : "nowrap", // ⭐ Small = wrap
              flexDirection: isSmall ? "column" : "row", // ⭐ Small = vertical
              // flexWrap: { xs: "wrap", md: "nowrap" },
              // flexDirection: "row",
              columnGap: 1,
              flexGrow: 1,
            }}
          >
            {isPatientSectionVisible === true && (
              <React.Fragment>
                <Box
                  sx={{
                    padding: sectionPadding,
                    flexGrow: 3,
                    flexShrink: 2,
                    flexBasis: isSmall ? "100%" : "30%", // ⭐ Full width on small
                    // flexBasis: { xs: "30%", sm: "25%", md: "40%", lg: "30%" },
                    display: "flex",
                  }}
                >
                  <PatientDetails
                    isLoading={isLoading}
                    patientDetails={patientDetails}
                  ></PatientDetails>
                </Box>
              </React.Fragment>
            )}

            {isAddressSectionVisible === true && (
              <React.Fragment>
                {isPatientSectionVisible === true && (
                  <> {!isSmall && <Divider orientation="vertical" />}</>
                  // <Divider orientation="vertical"></Divider>
                )}

                <Box
                  sx={{
                    padding: sectionPadding,
                    flexGrow: 2,
                    flexShrink: 1,
                    flexBasis: isSmall ? "100%" : "30%", // ⭐ Full width on small
                    // flexBasis: "25%",
                    display: "flex",
                  }}
                >
                  <PatientAddress
                    isLoading={isLoading}
                    patientDetails={patientDetails}
                    isPatientSectionVisible={isPatientSectionVisible}
                    isAdmissionSectionVisible={isAdmissionSectionVisible}
                  ></PatientAddress>
                </Box>
              </React.Fragment>
            )}

            {isAdmissionSectionVisible === true && (
              <React.Fragment>
                {isLargeScreen &&
                  (isPatientSectionVisible === true ||
                    isAddressSectionVisible === true) && (
                    // <Divider orientation="vertical"></Divider>
                    <> {!isSmall && <Divider orientation="vertical" />}</>
                  )}

                <Box
                  sx={{
                    marginTop: { xs: "5px", md: "0px" },
                    padding: sectionPadding,
                    flexGrow: 3,
                    flexShrink: 3,
                    flexBasis: isSmall ? "auto" : "25%", // ⭐ Full width on small
                    // flexBasis: { xs: "auto", lg: "40%" },
                    display: "flex",
                  }}
                >
                  <AdmissionDetails
                    isLoading={isLoading}
                    patientDetails={patientDetails}
                    bedtooltipshow={bedtooltipshow}
                  ></AdmissionDetails>
                </Box>
              </React.Fragment>
            )}

            {isLargeScreen &&
              (isAvtarSectionVisible === true ||
                isAdmissionSectionVisible === true) && (
                <Divider orientation="vertical"></Divider>
              )}
          </Stack>

          {isAvtarSectionVisible === true && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
                padding: "10px",
                gap: 0.2,
              }}
            >
              <Box
                onClick={() =>
                  handleOnAvtaropen(true, {
                    name: patientDetails?.patient_name ?? "",
                    avtar: patientDetails?.avtar ?? "",
                  })
                }
                sx={{ cursor: "pointer" }}
              >
                <Avatar
                  sx={{
                    bgcolor: "rgb(189, 189, 189)",
                    color: "#ffffff",
                    width: 50,
                    height: 50,
                    fontSize: "12px",
                    fontWeight: 400,
                    alignItems: "center",
                    marginBottom: { xs: "20px", md: "5px" },
                  }}
                >
                  <Skeleton variant="circular" loading={isLoading}>
                    {patientDetails?.avtar ?? ""}
                  </Skeleton>
                </Avatar>
              </Box>
              {avtaropen && (
                <Fds_patient_avtar_popup_segment
                  avtar={avtar}
                  handleOnAvtaropen={handleOnAvtaropen}
                  avtaropen={avtaropen}
                />
              )}
              {/* comment On 28/1/2026 */}
              {/* <Box
                onClick={() =>
                  handleOnOpen(true, patientDetails?.registration_number)
                }
                sx={{ cursor: "pointer" }}
              >
                <Skeleton variant="circular" loading={isLoading}>
                  <QRCodeCanvas
                    value={patientDetails?.registration_number ?? ""}
                    size={36}
                  />
                </Skeleton>
              </Box> */}
              {/* {open && (
                <Fds_patient_qrcode_popup_segment
                  handleOnOpen={handleOnOpen}
                  open={open}
                  Uhidnumber={Uhidnumber}
                />
              )} */}
            </Box>
          )}
        </Stack>
      )}
    </React.Fragment>
  );
};

export default React.memo(Fds_patient_admitted_details_segment1);
Fds_patient_admitted_details_segment1.displayName =
  "Fds_patient_admitted_details_segment1";
AttendentToolTip.displayName = "AttendentToolTip";
BedToolTip.displayName = "BedToolTip";
ToolTipLabel.displayName = "ToolTipLabel";
