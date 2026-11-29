/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-08 19:24:41
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-07-15 00:00:00
 */

import * as React from "react";
import {
  Box,
  Grid,
  IconButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/joy";
import { checkIFNotNullANDNotEmpty, GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import HistoryIcon from "@mui/icons-material/History";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import PersonIcon from "@mui/icons-material/Person";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { isParseDateFormatter } from "@acutech_utils/appConstants";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GetPatientRegistrationDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { GetPatientEncListAgainstRegEP } from "@acutech_WEP_GLOBAL/EMR/emr_patient_encountersWEB/emr_patient_encountersWEB";
import { IAmissionHistory } from "@acutech_WEP_GLOBAL/EMR/emr_patient_encountersWEB/Iemr_patient_encountersWEB";
import { Divider } from "@mui/joy";
import Fds_patient_avtar_popup_segment from "./fds_patient_avtar_popup_segment";
import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { useMediaQuery } from "@mui/system";

const CustomLabel = React.memo(
  ({
    label,
    value,
    tooltip,
  }: {
    label: string;
    value: string;
    tooltip: string;
  }) => {
    return (
      <Tooltip arrow title={tooltip}>
        <Typography
          startDecorator={label}
          endDecorator={
            <FormLabelAT
              sx={{
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              {value}
            </FormLabelAT>
          }
          sx={{
            fontSize: "11.5px",
            fontWeight: "500",
          }}
        >
          :
        </Typography>
      </Tooltip>
    );
  },
);

const skeletonCSS: SxProps = {
  ...skeleton1CSS,
  minHeight: "80px",
};

const gridItemCSS: SxProps = {
  display: "flex",
  justifyContent: "center",
  maxHeight: "25px",
};

const countLabelSx: SxProps = {
  fontSize: "10px",
  alignSelf: "center",
};

const InlineSkeleton = React.memo(({ width }: { width: string }) => {
  return (
    <Skeleton
      variant="rectangular"
      animation="wave"
      sx={{
        display: "inline-block",
        width,
        height: "10px",
        borderRadius: "4px",
        verticalAlign: "middle",
      }}
    />
  );
});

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

ToolTipLabel.displayName = "ToolTipLabel";

interface BEDToolTipProps {
  patient?: IAmissionHistory;
}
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
    </Box>
  );
});

BedToolTip.displayName = "BedToolTip";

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

CustomTypograpgy.displayName = "CustomTypograpgy";

/* ---------------------------------------------------------------------- */
/* Section: Patient details — copied same-to-same from Segment2           */
/* ---------------------------------------------------------------------- */
const PatientDetails = React.memo(
  ({
    patientDetails,
    isLoading,
  }: {
    patientDetails: IPatientAdmissionBillingDetails | undefined;
    isSmall: boolean;
    isLoading: boolean;
  }) => {
    return (
      <Stack spacing={0.5} sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            color: "#20a6bb",
            fontSize: "11px",
            fontWeight: "bold",
          }}
          component="label"
        >
          {isLoading ? (
            <InlineSkeleton width="110px" />
          ) : (
            patientDetails?.patient_name
          )}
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
                !isLoading && (
                  <WcIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                )
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              {isLoading ? (
                <InlineSkeleton width="26px" />
              ) : (
                patientDetails?.gender
              )}
            </Typography>
          </Tooltip>

          <Tooltip arrow title="Age" placement="top-start">
            <Typography
              sx={{
                minWidth: isLoading ? "auto" : "92px",
              }}
              startDecorator={
                !isLoading && (
                  <EventIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                )
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              {isLoading ? (
                <InlineSkeleton width="36px" />
              ) : (
                patientDetails?.age
              )}
            </Typography>
          </Tooltip>
        </Stack>

        {(isLoading ||
          checkIFNotNullANDNotEmpty(patientDetails?.registration_number ?? "")) && (
          <Tooltip
            arrow
            sx={{
              marginTop: "3px",
            }}
            title="Registration No."
            placement="top-start"
          >
            <Typography fontSize={11} fontWeight={"bold"}>
              {isLoading ? (
                <InlineSkeleton width="70px" />
              ) : (
                <>
                  {"UHID : "}
                  {patientDetails?.registration_number}
                </>
              )}
            </Typography>
          </Tooltip>
        )}

        {(isLoading ||
          (patientDetails?.cell_phone && patientDetails?.cell_phone !== "")) && (
            <Tooltip
              arrow
              sx={{
                marginTop: "3px",
              }}
              title="Mobile No."
              placement="top-start"
            >
              <Typography
                startDecorator={
                  !isLoading && (
                    <PhoneIcon
                      sx={{
                        ...iconSize_13px,
                      }}
                    />
                  )
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                {isLoading ? (
                  <InlineSkeleton width="80px" />
                ) : (
                  <ABDMLabelAT
                    maskType={"mobile"}
                    maskedValue={patientDetails?.cell_phone ?? ""}
                  />
                )}
              </Typography>
            </Tooltip>
          )}

        {(isLoading ||
          checkIFNotNullANDNotEmpty(patientDetails?.abha_number ?? "")) && (
            <Tooltip
              arrow
              sx={{
                marginTop: "3px",
              }}
              title="ABHA No."
              placement="top-start"
            >
              <Typography fontSize={11} fontWeight={"bold"}>
                {isLoading ? (
                  <InlineSkeleton width="80px" />
                ) : (
                  <>
                    {"ABHA No. : "}
                    <ABDMLabelAT
                      maskType={"abha"}
                      maskedValue={patientDetails?.abha_number ?? ""}
                    />
                  </>
                )}
              </Typography>
            </Tooltip>
          )}

        {(isLoading ||
          checkIFNotNullANDNotEmpty(patientDetails?.abha_address ?? "")) && (
            <Tooltip
              arrow
              sx={{
                marginTop: "3px",
              }}
              title="ABHA Address"
              placement="top-start"
            >
              <Typography fontSize={11} fontWeight={"bold"}>
                {isLoading ? (
                  <InlineSkeleton width="80px" />
                ) : (
                  <>
                    {"ABHA @ : "}
                    {patientDetails?.abha_address ?? ""}
                  </>
                )}
              </Typography>
            </Tooltip>
          )}
      </Stack>
    );
  },
);

/* ---------------------------------------------------------------------- */
/* Section: Spouse / Father details — copied same-to-same from Segment2   */
/* ---------------------------------------------------------------------- */
const SopouseDetails = React.memo(
  ({
    patientDetails,
    isLoading,
    isSmall,
  }: {
    patientDetails: IPatientAdmissionBillingDetails | undefined;
    isLoading: boolean;
    isSmall: boolean;
  }) => {
    return (
      <Stack
        sx={{
          width: "100%",
          flexDirection: isSmall ? "row" : "column",
          flexWrap: "nowrap",
          gap: isSmall ? 1.5 : 1,
        }}
      >
        {(isLoading ||
          (patientDetails?.father_name && patientDetails?.father_name !== "")) && (
            <Stack
              spacing={0.2}
              sx={{
                minWidth: 0,
                flexBasis: isSmall ? "50%" : "auto",
                flexGrow: isSmall ? 1 : 0,
              }}
            >
              {!isLoading && (
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    textAlign: "left",
                    color: "#20a6bb",
                  }}
                >
                  Father Name
                </Typography>
              )}

              <Typography
                sx={{
                  marginTop: "3px",
                }}
                fontSize={11}
                fontWeight={"bold"}
              >
                {isLoading ? (
                  <InlineSkeleton width="90px" />
                ) : (
                  patientDetails?.father_name
                )}
              </Typography>
            </Stack>
          )}

        {(isLoading ||
          (patientDetails?.spouse_name && patientDetails?.spouse_name !== "")) && (
            <Stack
              spacing={0.2}
              sx={{
                minWidth: 0,
                flexBasis: isSmall ? "50%" : "auto",
                flexGrow: isSmall ? 1 : 0,
              }}
            >
              {!isLoading && (
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    textAlign: "left",
                    color: "#20a6bb",
                  }}
                >
                  Spouse Name
                </Typography>
              )}

              <Typography
                sx={{
                  marginTop: "3px",
                }}
                fontSize={11}
                fontWeight={"bold"}
              >
                {isLoading ? (
                  <InlineSkeleton width="90px" />
                ) : (
                  patientDetails?.spouse_name
                )}
              </Typography>
            </Stack>
          )}
      </Stack>
    );
  },
);

/* ---------------------------------------------------------------------- */
/* Section: Patient address — copied same-to-same from Segment2           */
/* ---------------------------------------------------------------------- */
const PatientAddress = React.memo(
  ({
    patientDetails,
    isLoading,
    isPatientSectionVisible,
  }: {
    patientDetails: IPatientAdmissionBillingDetails | undefined;
    isLoading: boolean;
    isPatientSectionVisible: boolean;
  }) => {
    return (
      <Box
        sx={{
          minHeight: isPatientSectionVisible === true ? "inherit" : "79px",
          minWidth: 0,
        }}
      >
        {!isLoading && (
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
        )}

        <Typography
          sx={{
            marginTop: "3px",
            wordBreak: "break-word",
          }}
          fontSize={11}
          fontWeight={"bold"}
        >
          {isLoading ? (
            <InlineSkeleton width="130px" />
          ) : (
            patientDetails?.patient_address?.replace(/,$/, "")
          )}
        </Typography>
      </Box>
    );
  },
);

/* ---------------------------------------------------------------------- */
/* Section: Admission details / history — kept exactly as Segment1 had it */
/* ---------------------------------------------------------------------- */
const AdmissionDetails = React.memo(
  ({
    patientDetails,
    isLoading,
    bedtooltipshow,
  }: {
    patientDetails: IAmissionHistory | undefined;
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
                {patientDetails?.encounter_type === "IPD" && (
                  <Tooltip arrow title="Admission Date" placement="top-start">
                    <span>
                      {"  "}
                      {isParseDateFormatter(
                        (patientDetails?.in_time as unknown) as Date,
                        GlobalDateTimeFormat(),
                      )}
                    </span>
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
                </Typography>
              </Tooltip>
            </Stack>
            <Stack direction={"row"} spacing={0.5}>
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
                  {patientDetails?.patient_admission_number as string}
                </Typography>
              </Tooltip>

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
              >{patientDetails?.doctor_name}</Typography>
            </Tooltip>
          </Stack>
        </Stack>
      </Skeleton>
    );
  },
);

const AdmissionHistory = React.memo(
  ({
    isLoading,
    admissionHistory,
    admHisIndex,
    selectedAdmissionData,
    onHandlePreviousClick,
    onHandleNextClick,
  }: {
    isLoading: boolean;
    admissionHistory: any[];
    admHisIndex: number;
    selectedAdmissionData: IAmissionHistory;
    onHandlePreviousClick: () => void;
    onHandleNextClick: () => void;
  }) => {
    return (
      <Skeleton
        variant="overlay"
        animation="wave"
        loading={isLoading}
        sx={{
          ...skeletonCSS,
          width: "100%",
        }}
      >
        <Grid container spacing={0.3} sx={{ width: "100%" }}>
          <Grid container spacing={0.3} xs={10.9}>
            <Grid xs={12}>
              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  textAlign: "left",
                  color: "#20a6bb",
                }}
                startDecorator={
                  <HistoryIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
              >
                Admission History
              </Typography>
            </Grid>

            <Grid container xs={12}>
              <Grid xs={12}>
                <AdmissionDetails
                  patientDetails={
                    selectedAdmissionData as unknown as IAmissionHistory
                  }
                  isLoading={false}
                  bedtooltipshow={true}
                />
              </Grid>

              <Grid xs={12}>
                <Stack spacing={0.5}>
                  <Tooltip arrow title="Company Name (Company Location Name)" placement="top-start">
                    <Typography
                      sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        textAlign: "left",
                        color: "#0a0a0a",
                      }}
                    >
                      {(selectedAdmissionData?.customer_code ??
                        selectedAdmissionData?.customer_number) as string}
                      {selectedAdmissionData?.customer_location_name
                        ? ` (${selectedAdmissionData.customer_location_name})`
                        : ""}
                    </Typography>
                  </Tooltip>
                </Stack>
              </Grid>
            </Grid>
          </Grid>

          <Grid
            xs={1}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Box sx={gridItemCSS}>
              <IconButton
                disabled={admHisIndex < 1}
                size="sm"
                sx={{
                  borderRadius: "20px",
                }}
                onClick={() => {
                  onHandlePreviousClick();
                }}
              >
                <ArrowUpwardIcon sx={iconSize_15px}></ArrowUpwardIcon>
              </IconButton>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <FormLabelAT sx={countLabelSx}>{admHisIndex + 1}</FormLabelAT>
              <FormLabelAT sx={countLabelSx}>Of</FormLabelAT>
              <FormLabelAT sx={countLabelSx}>
                {admissionHistory.length}
              </FormLabelAT>
            </Box>

            <Box sx={{ ...gridItemCSS }}>
              <IconButton
                size="sm"
                disabled={admHisIndex > admissionHistory.length - 2}
                sx={{
                  borderRadius: "20px",
                }}
                onClick={() => {
                  onHandleNextClick();
                }}
              >
                <ArrowDownwardIcon sx={iconSize_15px}></ArrowDownwardIcon>
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </Skeleton>
    );
  },
);

PatientDetails.displayName = "PatientDetails";
PatientAddress.displayName = "PatientAddress";
InlineSkeleton.displayName = "InlineSkeleton";
SopouseDetails.displayName = "SopouseDetails";
AdmissionDetails.displayName = "AdmissionDetails";
AdmissionHistory.displayName = "AdmissionHistory";

interface IProps {
  patient_id?: number;
  ssn_number?: string;
  p_details?: IPatientAdmissionBillingDetails;
  onHandleLoading?: ({ isLoading }: { isLoading: boolean }) => void;
  handleGetpatientDetail?: (vPatientData: IPatientAdmissionBillingDetails) => void;
  reafresToken?: string;
  isPatientSectionVisible?: boolean;
  isAddressSectionVisible?: boolean;
  isAvtarSectionVisible?: boolean;
  isSpouseSectionVisible?: boolean;
  BillingHeaderId?: number;
  forceSmallScreen?: boolean;
  token_number?: string;
  booking_number?: string;
  booking_id?: number;
  refreshKey?: string;
}

const Fds_patient_registration_details_segment1 = ({
  ref,
  patient_id,
  ssn_number,
  p_details,
  onHandleLoading,
  handleGetpatientDetail,
  reafresToken,
  isPatientSectionVisible = true,
  isAddressSectionVisible = true,
  isAvtarSectionVisible = true,
  isSpouseSectionVisible = false,
  BillingHeaderId,
  booking_number,
  booking_id,
  token_number,
  forceSmallScreen = false,
  refreshKey,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(true);
  const [admHisIndex, setAdmIndex] = React.useState<number>(0);

  const [vPatientDetails, setVPatientDetails] =
    React.useState<IPatientAdmissionBillingDetails>();
  const [open, setOpen] = React.useState<boolean>(false);
  const [Uhidnumber, setUhidnumber] = React.useState<string>("");
  const [avtaropen, setAvtarOpen] = React.useState<boolean>(false);
  const [avtar, setAvtar] = React.useState<{
    name: string;
    avtar: string;
    gender: string;
    dob: string;
  }>({
    name: "",
    avtar: "",
    gender: "",
    dob: "",
  });

  const {
    isLoading: isDataLoading,
    error: error,
    data: gPatientDetails,
    isFetching: isFetching,
    refetch: rPatientDetails,
    isError: isError,
  } = useQuery({
    queryKey: [
      "PatientDetailsRegTemplate1",
      patient_id,
      ssn_number,
      reafresToken,
      BillingHeaderId,
      token_number,
      booking_number,
      booking_id,
      refreshKey,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const json_filter = {
        billing_header_id: BillingHeaderId ?? null,
        token_number: token_number ?? null,
        booking_number: booking_number ?? null,
        booking_id: booking_id ?? 0
      };
      return await GetPatientRegistrationDetailsEP(
        Number(patient_id ?? 0),
        ssn_number ?? "",
        "",
        "",
        true,
        5,
        1,
        JSON.stringify(json_filter),
      );
    },
  });

  const {
    isLoading: isAdmissionDataLoading,
    error: Admissionerror,
    data: AdmissionData,
    isFetching: isAdmissionFetching,
    isError: isAdmissionError,
  } = useQuery({
    queryKey: [
      "PatientAdmissionDetail",
      patient_id,
      ssn_number ?? "",
      reafresToken ?? "",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        patient_id: patient_id,
      };
      return await GetPatientEncListAgainstRegEP(
        5,
        0,
        ssn_number ?? "",
        true,
        0,
        "",
        0,
        0,
        5,
        1,
        JSON.stringify(jsonFilter),
      );
    },
  });

  const admissionHistory = React.useMemo(() => {
    const Vadmission = AdmissionData?.data ?? [];
    return Vadmission as IAmissionHistory[];
  }, [AdmissionData]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        return gPatientDetails?.data;
      },
      refechPatient: async () => {
        rPatientDetails();
      },
    }),
    [gPatientDetails?.data],
  );

  React.useEffect(() => {
    let vData: IPatientAdmissionBillingDetails;

    if (p_details && p_details?.patient_name && p_details?.patient_name !== "") {
      vData = p_details;
    } else {
      vData = gPatientDetails?.data as IPatientAdmissionBillingDetails;
    }
    handleGetpatientDetail &&
      handleGetpatientDetail({
        ...vData,
      });

    setVPatientDetails(vData);

    setLoading((isError || isDataLoading) && !vData);
  }, [isDataLoading, vPatientDetails, p_details, gPatientDetails?.data]);

  React.useEffect(() => {
    onHandleLoading && onHandleLoading({ isLoading: isLoading });
  }, [isLoading]);

  const onHandlePreviousClick = React.useCallback(() => {
    if (admHisIndex > 0) {
      setAdmIndex(admHisIndex - 1);
    }
  }, [admHisIndex]);

  const onHandleNextClick = React.useCallback(() => {
    if (admHisIndex < admissionHistory?.length - 1) {
      setAdmIndex(admHisIndex + 1);
    }
  }, [admHisIndex, admissionHistory]);

  const selectedAdmissionData = admissionHistory[admHisIndex];
  const hasAdmissionHistory = admissionHistory && admissionHistory?.length > 0;

  const theme = useTheme();
  const actualLargeScreen = useMediaQuery(theme.breakpoints.up("md"), { defaultMatches: true });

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
    (
      vOpen?: boolean,
      user?: { name: string; avtar: string; gender: string; dob: string },
    ) => {
      setAvtarOpen(vOpen ?? false);
      setAvtar(user ?? { name: "", avtar: "", gender: "", dob: "" });
    },
    [open],
  );

  const isPatientDataMissing =
    (!vPatientDetails?.registration_number || vPatientDetails?.registration_number === "") &&
    ((p_details?.patient_name ?? "") === "");

  return (
    <React.Fragment>
      {!isDataLoading &&
        (isError || isPatientDataMissing) ? (
        <Box display={"flex"} justifyContent={"center"}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {gPatientDetails?.action !== "success" && isPatientDataMissing
              ? "Data Not Found"
              : "Something wrong happened"}
          </Typography>
        </Box>
      ) : (
        <Stack
          alignItems={"center"}
          flexDirection="row"
          sx={{
            width: "100%",
            flexWrap: "nowrap",
          }}
        >
          <Stack
            sx={{
              p: 0,
              m: 0,
              flexWrap: isSmall ? "wrap" : "nowrap",
              flexDirection: isSmall ? "column" : "row",
              columnGap: 1,
              flexGrow: 1,
              minWidth: 0,
              width: "100%",
              "& .MuiDivider-root": {
                backgroundColor: dividerColor,
              },
            }}
          >
            {isPatientSectionVisible === true && (
              <React.Fragment>
                <Box
                  sx={{
                    padding: sectionPadding,
                    flexGrow: 3,
                    flexShrink: 2,
                    flexBasis: isSmall ? "100%" : "25%",
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: isSmall ? "space-between" : "flex-start",
                    gap: 1,
                  }}
                >
                  <PatientDetails
                    isLoading={isLoading}
                    patientDetails={vPatientDetails}
                    isSmall={isSmall}
                  ></PatientDetails>

                  {isSmall && isAvtarSectionVisible === true && (
                    <Box
                      onClick={() =>
                        !isLoading &&
                        handleOnAvtaropen(true, {
                          name: vPatientDetails?.patient_name ?? "",
                          avtar: vPatientDetails?.avtar ?? "",
                          gender: vPatientDetails?.gender ?? "",
                          dob: vPatientDetails?.date_of_birth ?? "",
                        })
                      }
                      sx={{
                        cursor: isLoading ? "default" : "pointer",
                        flexShrink: 0,
                      }}
                    >
                      {isLoading ? (
                        <Skeleton
                          variant="circular"
                          animation="wave"
                          sx={{
                            width: 48,
                            height: 48,
                          }}
                        />
                      ) : (
                        <AvatarAT
                          size="lg"
                          uniqueKey={`${vPatientDetails?.patient_id}`}
                          reference_id={vPatientDetails?.patient_id}
                          flag="PATIENT"
                          displayValue={vPatientDetails?.patient_name_w_sal}
                          badgeContent={null}
                          tooltipText=""
                        />
                      )}
                    </Box>
                  )}
                </Box>
              </React.Fragment>
            )}

            {isSpouseSectionVisible === true &&
              (isLoading ||
                (vPatientDetails && vPatientDetails.spouse_name !== "") ||
                (vPatientDetails && vPatientDetails.father_name !== "")) && (
                <React.Fragment>
                  <Stack sx={{ alignSelf: "stretch" }}>
                    {isSpouseSectionVisible === true && (
                      <>
                        {!isSmall && <Divider orientation="vertical" sx={{ height: "100%" }} />}
                      </>
                    )}
                  </Stack>

                  <Box
                    sx={{
                      padding: sectionPadding,
                      flexGrow: 3,
                      flexShrink: 2,
                      flexBasis: isSmall ? "100%" : "20%",
                      minWidth: 0,
                      display: "flex",
                    }}
                  >
                    <SopouseDetails
                      isLoading={isLoading}
                      patientDetails={vPatientDetails}
                      isSmall={isSmall}
                    ></SopouseDetails>
                  </Box>
                </React.Fragment>
              )}

            {isAddressSectionVisible === true && (
              <React.Fragment>
                <Stack sx={{ alignSelf: "stretch" }}>
                  {isPatientSectionVisible === true && (
                    <>{!isSmall && <Divider orientation="vertical" sx={{ height: "100%" }} />}</>
                  )}
                </Stack>

                <Box
                  sx={{
                    padding: sectionPadding,
                    flexGrow: 2,
                    flexShrink: 1,
                    flexBasis: isSmall ? "100%" : "20%",
                    minWidth: 0,
                    display: "flex",
                  }}
                >
                  <PatientAddress
                    isLoading={isLoading}
                    patientDetails={vPatientDetails}
                    isPatientSectionVisible={isPatientSectionVisible}
                  ></PatientAddress>
                </Box>
              </React.Fragment>
            )}

            {hasAdmissionHistory && (
              <React.Fragment>
                <Stack sx={{ alignSelf: "stretch" }}>
                  {!isSmall && <Divider orientation="vertical" sx={{ height: "100%" }} />}
                </Stack>

                <Box
                  sx={{
                    padding: sectionPadding,
                    flexGrow: 4,
                    flexShrink: 2,
                    flexBasis: isSmall ? "100%" : "30%",
                    minWidth: 0,
                    display: "flex",
                  }}
                >
                  <AdmissionHistory
                    isLoading={isLoading || isAdmissionDataLoading}
                    admissionHistory={admissionHistory}
                    admHisIndex={admHisIndex}
                    selectedAdmissionData={selectedAdmissionData}
                    onHandlePreviousClick={onHandlePreviousClick}
                    onHandleNextClick={onHandleNextClick}
                  ></AdmissionHistory>
                </Box>
              </React.Fragment>
            )}

            <Stack sx={{ alignSelf: "stretch", flexShrink: 0 }}>
              {!isSmall &&
                (isAvtarSectionVisible === true ||
                  isAddressSectionVisible === true) && (
                  <Divider orientation="vertical" sx={{ height: "100%" }}></Divider>
                )}
            </Stack>
          </Stack>

          {isAvtarSectionVisible === true && !isSmall && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
                p: 0,
                m: 0.5,
                gap: 0.1,
                flexShrink: 0,
              }}
            >
              <Box
                onClick={() =>
                  !isLoading &&
                  handleOnAvtaropen(true, {
                    name: vPatientDetails?.patient_name ?? "",
                    avtar: vPatientDetails?.avtar ?? "",
                    gender: vPatientDetails?.gender ?? "",
                    dob: vPatientDetails?.date_of_birth ?? "",
                  })
                }
                sx={{
                  cursor: isLoading ? "default" : "pointer",
                }}
              >
                {isLoading ? (
                  <Skeleton
                    variant="circular"
                    animation="wave"
                    sx={{
                      width: 48,
                      height: 48,
                    }}
                  />
                ) : (
                  <AvatarAT
                    size="lg"
                    uniqueKey={`${vPatientDetails?.patient_id}`}
                    reference_id={vPatientDetails?.patient_id}
                    flag="PATIENT"
                    displayValue={vPatientDetails?.patient_name_w_sal}
                    badgeContent={null}
                    tooltipText=""
                  />
                )}
              </Box>
              {/* comment On 28/jan/2026 */}
              {/* <Box
                onClick={() =>
                  handleOnOpen(true, vPatientDetails?.registration_number)
                }
                sx={{ cursor: "pointer" }}
              >
                <Skeleton variant="circular" loading={isLoading}>
                  <QRCodeCanvas
                    value={vPatientDetails?.registration_number ?? ""}
                    size={26}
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

          {avtaropen && (
            <Fds_patient_avtar_popup_segment
              avtar={avtar}
              handleOnAvtaropen={handleOnAvtaropen}
              avtaropen={avtaropen}
            />
          )}
        </Stack>
      )}
    </React.Fragment>
  );
};

export default React.memo(Fds_patient_registration_details_segment1);
Fds_patient_registration_details_segment1.displayName =
  "Fds_patient_registration_details_segment1";
CustomLabel.displayName = "CustomLabel";