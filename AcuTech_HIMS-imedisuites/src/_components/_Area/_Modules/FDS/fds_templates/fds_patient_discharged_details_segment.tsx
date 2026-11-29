import * as React from "react";
import {
  Avatar,
  Box,
  Grid,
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
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import Person4Icon from "@mui/icons-material/Person4";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PersonIcon from "@mui/icons-material/Person";
import { QRCodeCanvas } from "qrcode.react";
import Fds_patient_qrcode_popup_segment from "./fds_patient_qrcode_popup_segment";
import Fds_patient_avtar_popup_segment from "./fds_patient_avtar_popup_segment";
import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";
const gridBorder: SxProps = {
  borderLeftColor: { xs: "transparent", md: "#20a6bb" },
  borderRightColor: "transparent",
  borderTopColor: { xs: "#20a6bb", md: "transparent" },
  borderBottomColor: "transparent",
  borderWidth: "0.5px",
  borderStyle: "solid",
  padding: "0px",
  paddingLeft: "8px",
  paddingRight: "8px",
  paddingTop: { xs: "8px", md: "0px" },
};

interface IProps {
  patient_id?: number;
  ssn?: string;
  patient_encounter_id?: number;
  admission_number?: string;
  handleGetpatientDetail?:
    | ((vPatientData: IPatientAdmissionBillingDetails) => void)
    | undefined;
}

const skeletonCSS: SxProps = {
  ...skeleton1CSS,
  minHeight: "75px",
  maxHeight: "115px",
};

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

const Fds_patient_discharged_details_segment = ({
  ref,
  patient_id,
  ssn,
  admission_number,
  patient_encounter_id,
  handleGetpatientDetail,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(true);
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
    data: patientDetails,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    queryKey: ["PatientDischargeDetail", patient_id, ssn],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientAdmissionBillDetailsEP(
        Number(patient_id ?? 0),
        patient_encounter_id ?? 0,
        admission_number,
        ssn ?? "",
      );
    },
  });

  React.useEffect(() => {
    const vPatientDetails = patientDetails?.data;

    setLoading((isError || isDataLoading) && !vPatientDetails);

    handleGetpatientDetail &&
      handleGetpatientDetail({
        ...vPatientDetails,
      });
    setLoading((isError || isDataLoading) && !patientDetails);
  }, [isDataLoading, patientDetails]);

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
      {!isDataLoading && (isError || !patientDetails?.data) ? (
        <Box display={"flex"} justifyContent={"center"}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            {patientDetails?.action !== "success" && !patientDetails?.data
              ? "Data Not Found"
              : "Something wrong happened"}
          </Typography>
        </Box>
      ) : (
        <Grid
          container
          spacing={0.3}
          alignItems={"center"}
          flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid xs={12} md={10.9} container>
            <Grid xs={12} sm={2.9} paddingRight={"8px"}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  display={"flex"}
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#20a6bb",
                      fontSize: "11px",
                      fontWeight: "bold",
                    }}
                    component="label"
                  >
                    {patientDetails?.data?.patient_name}
                  </Typography>

                  <Stack
                    direction="row"
                    gap={0.8}
                    sx={{
                      marginTop: "3px",
                    }}
                  >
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
                      {patientDetails?.data?.gender}
                    </Typography>

                    <Tooltip arrow title="Age" placement="top-start">
                      <Typography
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
                        {patientDetails?.data?.age}
                      </Typography>
                    </Tooltip>
                  </Stack>
                  <Stack direction={"row"}>
                    <Tooltip
                      arrow
                      sx={{
                        marginTop: "3px",
                      }}
                      title="Registration No."
                      placement="top-start"
                    >
                      <Typography fontSize={11} fontWeight={"bold"}>
                        {"UHID : "}
                        {patientDetails?.data?.registration_number}
                        {"   "}
                        {"  |  "}
                      </Typography>
                    </Tooltip>
                    <span> {""}</span>
                    <Tooltip
                      arrow
                      title="Registration Date."
                      placement="top-end"
                      sx={{
                        marginTop: "3px",
                      }}
                    >
                      <Typography fontSize={11} fontWeight={"bold"}>
                        {"  "}
                        {patientDetails?.data?.registration_date}
                      </Typography>
                    </Tooltip>
                  </Stack>
                  {checkIFNotNullANDNotEmpty(
                    patientDetails?.data?.abha_number ?? "",
                  ) && (
                    <Tooltip
                      arrow
                      sx={{
                        marginTop: "3px",
                      }}
                      title="ABHA No."
                      placement="top-start"
                    >
                      <Typography fontSize={11} fontWeight={"bold"}>
                        {"ABHA No."}

                        <ABDMLabelAT
                          maskType={"abha"}
                          maskedValue={patientDetails?.data?.abha_number ?? ""}
                        />
                      </Typography>
                    </Tooltip>
                  )}

                  {checkIFNotNullANDNotEmpty(
                    patientDetails?.data?.abha_address ?? "",
                  ) && (
                    <Tooltip
                      arrow
                      sx={{
                        marginTop: "3px",
                      }}
                      title="ABHA Address"
                      placement="top-start"
                    >
                      <Typography fontSize={11} fontWeight={"bold"}>
                        {"ABHA @ : "}
                        {patientDetails?.data?.abha_address ?? ""}
                      </Typography>
                    </Tooltip>
                  )}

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
                        maskedValue={patientDetails?.data?.cell_phone ?? ""}
                      />
                    </Typography>
                  </Tooltip>
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              xs={12}
              sm={4}
              md={4}
              lg={4}
              sx={{
                ...gridBorder,
                borderTopColor: { xs: "#20a6bb", sm: "transparent" },
                borderLeftColor: { xs: "transparent", sm: "#20a6bb" },
              }}
            >
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
                  display={"flex"}
                  sx={{
                    "&[data-first-child]": {
                      justifyContent: "flex-start",
                      alignItems: "flex-start",
                    },
                    flexDirection: "column",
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
                    {patientDetails?.data?.patient_address.replace(/,$/, "")}
                  </Typography>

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
                  <Tooltip arrow title="Attendant Name " placement="top-start">
                    <Typography
                      sx={{
                        marginTop: "3px",
                      }}
                      fontSize={11}
                      fontWeight={"bold"}
                    >
                      {patientDetails?.data?.att_name} (
                      {patientDetails?.data?.att_relation})
                      {/* {"Miss.Sakshi (Self)"} */}
                    </Typography>
                  </Tooltip>
                  <Tooltip
                    arrow
                    title="Attendant Address "
                    placement="top-start"
                  >
                    <Typography
                      sx={{
                        marginTop: "3px",
                      }}
                      fontSize={11}
                      fontWeight={"bold"}
                    >
                      {patientDetails?.data?.att_address}
                      {/* {"9568576319"} */}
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
                      <ABDMLabelAT
                        maskType={"mobile"}
                        maskedValue={
                          patientDetails?.data?.att_contact_number ?? ""
                        }
                      />
                    </Typography>
                  </Tooltip>
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              xs={12}
              sm={4.7}
              md={4.7}
              lg={4.7}
              sx={{
                ...gridBorder,
                borderRightColor: { xs: "transparent", md: "#20a6bb" },
                paddingRight: "3px",
              }}
            >
              <Grid container xs={12}>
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
                          {patientDetails?.data?.encounter_type == "IPD" &&
                            "Sponser Details"}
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
                      <Stack direction={"row"} spacing={0.5}>
                        {patientDetails?.data?.encounter_type === "IPD" && (
                          <Tooltip
                            arrow
                            title="Sponser Type"
                            placement="top-start"
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                fontWeight: "bold",
                                textAlign: "left",
                                color: "#0a0a0a",
                              }}
                            >
                              {" "}
                              {patientDetails?.data?.customer_type as string}
                            </Typography>
                          </Tooltip>
                        )}

                        <Tooltip
                          arrow
                          title="Company Name"
                          placement="top-start"
                        >
                          <Typography
                            sx={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              textAlign: "left",
                              color: "#0a0a0a",
                            }}
                          >
                            {" | "}
                            {patientDetails?.data?.customer_code as string}
                          </Typography>
                        </Tooltip>
                      </Stack>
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
                          {patientDetails?.data?.encounter_type == "IPD"
                            ? "Admission Details :"
                            : "Bill Details"}
                          <span></span>
                          {patientDetails?.data?.encounter_type === "IPD" ? (
                            <Tooltip
                              arrow
                              title="Admission Date"
                              placement="top-start"
                            >
                              <span>
                                {"  "}
                                {isParseDateFormatter(
                                  (patientDetails?.data
                                    ?.in_time as unknown) as Date,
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
                              <span>
                                {
                                  patientDetails?.data
                                    ?.registration_date as string
                                }{" "}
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
                          {/* {patientDetails?.data?.admisison_type ? "|" : ""} */}
                          {/* {"|"} */}
                        </Typography>
                        {/* <Tooltip arrow title={"Addmission Type"}>
                          <Typography
                            sx={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              textAlign: "left",
                              color: "#0a0a0a",
                            }}
                          >
                            {patientDetails?.data?.admisison_type
                              ? `(${patientDetails?.data?.admisison_type})`
                              : ""}
                        
                          </Typography>
                        </Tooltip> */}
                      </Stack>
                      <Stack direction={"row"} spacing={0.5}>
                        {patientDetails?.data?.encounter_type === "IPD" && (
                          <Tooltip
                            arrow
                            title="Admission No."
                            placement="top-start"
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                fontWeight: "bold",
                                textAlign: "left",
                                color: "#0a0a0a",
                              }}
                            >
                              {" "}
                              {patientDetails?.data?.admission_number as string}
                            </Typography>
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
                            {patientDetails?.data?.ib_number as string}
                          </Typography>
                        </Tooltip>
                      </Stack>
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
                          {patientDetails?.data?.encounter_type == "IPD"
                            ? "Discharge Details  : "
                            : ""}
                          <span></span>
                          {patientDetails?.data?.encounter_type === "IPD" && (
                            <Tooltip
                              arrow
                              title="Discharge Date "
                              placement="top-start"
                            >
                              <span>
                                {"  "}
                                {isParseDateFormatter(
                                  patientDetails?.data?.release_date as Date,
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
                          {/* {patientDetails?.data?.admisison_type ? "|" : ""} */}
                          {/* {"|"} */}
                        </Typography>
                        {/* <Tooltip arrow title={"Addmission Type"}>
                          <Typography
                            sx={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              textAlign: "left",
                              color: "#0a0a0a",
                            }}
                          >
                            {patientDetails?.data?.admisison_type
                              ? `(${patientDetails?.data?.admisison_type})`
                              : ""}
                        
                          </Typography>
                        </Tooltip> */}
                      </Stack>
                      <Stack direction={"row"} spacing={0.5}>
                        <Tooltip
                          arrow
                          title="Discharge Number"
                          placement="top-start"
                        >
                          <Typography
                            sx={{
                              fontSize: "11px",
                              fontWeight: "bold",
                              textAlign: "left",
                              color: "#0a0a0a",
                            }}
                          >
                            {patientDetails?.data?.discharge_number}
                            {"  | "}
                          </Typography>
                        </Tooltip>
                        {patientDetails?.data?.encounter_type === "IPD" && (
                          <Tooltip
                            arrow
                            title="Discharge Reason"
                            placement="top-start"
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                fontWeight: "bold",
                                textAlign: "left",
                                color: "#0a0a0a",
                              }}
                            >
                              {" "}
                              {patientDetails?.data?.discharge_reason}
                            </Typography>
                          </Tooltip>
                        )}

                        {patientDetails?.data?.discharge_date && (
                          <Tooltip
                            arrow
                            title="Discharge On"
                            placement="top-start"
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                fontWeight: "bold",
                                textAlign: "left",
                                color: "#0a0a0a",
                              }}
                            >
                              {"  |  "}
                              {isParseDateFormatter(
                                patientDetails?.data?.discharge_date as Date,
                                GlobalDateTimeFormat(),
                              )}
                            </Typography>
                          </Tooltip>
                        )}
                      </Stack>
                    </Stack>
                  </Stack>
                </Skeleton>
              </Grid>
            </Grid>
          </Grid>

          <Grid
            xs={12}
            md={1}
            lg={1}
            sx={{
              borderTopColor: { xs: "transparent" },
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "row", md: "column", sm: "column" },
                // flexDirection: "column",
                alignItems: "center",
                gap: 0.2,
              }}
            >
              <Box
                onClick={() =>
                  handleOnAvtaropen(true, {
                    name: patientDetails?.data?.patient_name ?? "",
                    avtar: patientDetails?.data?.avtar ?? "",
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
                    marginBottom: { xs: "20px", sm: "5px" },
                  }}
                >
                  <Skeleton variant="circular" loading={isLoading}>
                    {patientDetails?.data?.avtar ?? ""}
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
              {/* comment On 28/jan/2026 */}
              {/* <Box
                onClick={() =>
                  handleOnOpen(true, patientDetails?.data?.registration_number)
                }
                sx={{ cursor: "pointer" }}
              >
                <Skeleton variant="circular" loading={isLoading}>
                  <QRCodeCanvas
                    value={patientDetails?.data?.registration_number ?? ""}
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
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );
};

export default React.memo(Fds_patient_discharged_details_segment);
Fds_patient_discharged_details_segment.displayName =
  "Fds_patient_discharged_details_segment";
CustomLabel.displayName = "CustomLabel";
