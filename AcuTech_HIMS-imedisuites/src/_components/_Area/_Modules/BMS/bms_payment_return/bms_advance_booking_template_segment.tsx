import React from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  FormLabel,
  Grid,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import TagIcon from "@mui/icons-material/Tag";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { toast } from "sonner";
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { skeleton1CSS } from "@acutech_appearance/customStyle";

interface IPatientProps {
  patient_id: number;
  patient_encounter_id: number;
  billing_header_id?: string;
  doctor_id?: number;
  flag?: string;
  handleGetpatientDetail?: (vPatientData: {
    patient_encounter_id: number | null | undefined;
    patient_id: number | null | undefined;
  }) => void;
  admission_number?: string;
}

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

const Bms_advance_booking_template_segment = ({
  ref,
  ...props
}: IPatientProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(true);

  const {
    isLoading: isDataLoading,
    error: error,
    data: patientDetails,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    queryKey: ["patientAdmBDetails", props.admission_number],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientAdmissionBillDetailsEP(
        props.patient_id,
        props.patient_encounter_id,
        props.admission_number
      );
    },
  });
  React.useEffect(() => {
    setLoading((isError || isDataLoading) && !patientDetails);
    if (props.handleGetpatientDetail) {
      props.handleGetpatientDetail({
        patient_encounter_id: patientDetails?.data?.patient_encounter_id,
        patient_id: patientDetails?.data?.patient_id,
      });
    }
    //return patientDetails?.patient_encounter_id
  }, [isDataLoading, patientDetails]);
  //console.log("patientDetails",patientDetails?.patient_encounter_id)

  const fontStyle: SxProps = { fontSize: "11px", fontWeight: "bold" };
  const formAtStyle: SxProps = { width: "78px", fontSize: "11px" };
  console.log("patientDetails", patientDetails?.data);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        if (!props) {
          toast.info("Patient details not found.");
          return;
        }
        console.log("patientDetails11", patientDetails?.data);
        return {
          ...props,
          patient_id: patientDetails?.data?.patient_id,
          doctor_id: patientDetails?.data?.patient_id,
          patient_name: patientDetails?.data?.patient_name,
          admission_number: patientDetails?.data?.admission_number,
          ib_number: patientDetails?.data?.ib_number,
        };
      },
    }),
    [props.patient_encounter_id]
  );

  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "80px",
  };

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
          <Grid xs={12} md={10.5} container>
            <Grid xs={12} sm={6} md={3} paddingRight={"8px"}>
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

                  <Tooltip
                    arrow
                    sx={{
                      marginTop: "3px",
                    }}
                    title="Registration #"
                    placement="top-start"
                  >
                    <Typography
                      startDecorator={
                        <TagIcon
                          sx={{
                            ...iconSize_13px,
                          }}
                        />
                      }
                      fontSize={11}
                      fontWeight={"bold"}
                    >
                      {patientDetails?.data?.registration_number}
                    </Typography>
                  </Tooltip>
                  {checkIFNotNullANDNotEmpty(
                    patientDetails?.data?.abha_number ?? ""
                  ) && (
                      <Tooltip
                        arrow
                        sx={{
                          marginTop: "3px",
                        }}
                        title="ABHA #"
                        placement="top-start"
                      >
                        <Typography
                          startDecorator={
                            <TagIcon
                              sx={{
                                ...iconSize_13px,
                              }}
                            />
                          }
                          fontSize={11}
                          fontWeight={"bold"}
                        >
                          {patientDetails?.data?.abha_number}
                        </Typography>
                      </Tooltip>
                    )}

                  <Tooltip
                    arrow
                    sx={{
                      marginTop: "3px",
                    }}
                    title="Mobile #"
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
                      {patientDetails?.data?.cell_phone}
                    </Typography>
                  </Tooltip>
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              xs={12}
              sm={6}
              md={2.5}
              sx={{
                ...gridBorder,
                borderTopColor: { xs: "transparent" },
                borderLeftColor: { xs: "transparent", md: "#20a6bb" },
                paddingLeft: { xs: "0px", md: "3px" },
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
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              xs={12}
              md={6.4}
              sx={{
                ...gridBorder,
                paddingRight: { xs: "0px", sm: "3px" },
                paddingLeft: { xs: "0px", md: "3px" },
                borderTopColor: { xs: "transparent" },
              }}
            >
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isLoading}
                sx={skeletonCSS}
              >
                <Box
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
                      <ListAltIcon
                        sx={{
                          ...iconSize_13px,
                        }}
                      />
                    }
                  >
                    {patientDetails?.data?.encounter_type == "IPD"
                      ? "Admission Details"
                      : "Bill Details"}
                  </Typography>

                  <Tooltip
                    arrow
                    sx={{
                      marginTop: "3px",
                    }}
                    title={"Primary Doctor Name ( Deparment )"}
                  >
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
                      {checkIFNotNullANDNotEmpty(
                        patientDetails?.data?.doctor_name ?? ""
                      )
                        ? patientDetails?.data?.doctor_name +
                        " ( " +
                        patientDetails?.data?.department_name +
                        " )"
                        : ""}
                    </Typography>
                  </Tooltip>

                  <Grid
                    container
                    xs={12}
                    sx={{
                      marginTop: "3px",
                    }}
                  >
                    {checkIFNotNullANDNotEmpty(
                      patientDetails?.data?.ib_number ?? ""
                    ) && (
                        <Grid xs={12} lg={6}>
                          <Tooltip
                            arrow
                            title={
                              checkIFNotNullANDNotEmpty(
                                patientDetails?.data?.ip_number ?? ""
                              ) && (
                                <Stack
                                  color="#ffffff"
                                  direction={"row"}
                                  gap={0.5}
                                >
                                  <Typography
                                    sx={{
                                      color: "white",
                                      fontSize: "11px",
                                    }}
                                  >
                                    {"IP # : "}
                                    {patientDetails?.data?.ip_number}
                                  </Typography>
                                </Stack>
                              )
                            }
                          >
                            <Stack direction={"row"} gap={0.5}>
                              <FormLabel>IB # :</FormLabel>
                              <Typography fontSize={11} fontWeight={"bold"}>
                                {patientDetails?.data?.ib_number}
                              </Typography>
                            </Stack>
                          </Tooltip>
                        </Grid>
                      )}

                    {checkIFNotNullANDNotEmpty(
                      patientDetails?.data?.bed_number ?? ""
                    ) && (
                        <Grid xs={12} lg={6}>
                          <Tooltip
                            arrow
                            sx={{ padding: "0px" }}
                            title={
                              <Box
                                sx={{
                                  padding: "5px",
                                  backgroundColor: "white",
                                  borderColor: "#20a6bb",
                                  borderWidth: "1px",
                                  borderStyle: "solid",
                                  borderRadius: "3px",
                                }}
                                width={"270px"}
                              >
                                <Typography
                                  sx={{ ...fontStyle }}
                                  startDecorator={
                                    <FormLabelAT sx={{ ...formAtStyle }}>
                                      Room Name{" "}
                                    </FormLabelAT>
                                  }
                                >
                                  : {patientDetails?.data?.room_name}
                                </Typography>

                                <Typography
                                  sx={{ ...fontStyle }}
                                  startDecorator={
                                    <FormLabelAT
                                      sx={{
                                        ...formAtStyle,
                                      }}
                                    >
                                      Bed Name
                                    </FormLabelAT>
                                  }
                                >
                                  : {patientDetails?.data?.bed_name}
                                </Typography>

                                <Typography
                                  sx={{ ...fontStyle }}
                                  startDecorator={
                                    <FormLabelAT
                                      sx={{
                                        ...formAtStyle,
                                      }}
                                    >
                                      Bed #
                                    </FormLabelAT>
                                  }
                                >
                                  : {patientDetails?.data?.bed_number}
                                </Typography>

                                <Typography
                                  sx={{ ...fontStyle }}
                                  startDecorator={
                                    <FormLabelAT
                                      sx={{
                                        ...formAtStyle,
                                      }}
                                    >
                                      Floor #
                                    </FormLabelAT>
                                  }
                                >
                                  : {patientDetails?.data?.floor_number}
                                </Typography>

                                <Divider></Divider>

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

                                  // onClick={() => {
                                  //     toast.success('click');
                                  // }}
                                  >
                                    Click to view more details
                                  </Button>
                                </Stack>
                              </Box>
                            }
                          >
                            <Stack
                              direction={"row"}
                              alignItems={"center"}
                              gap={0.5}
                            >
                              <FormLabel>Bed # :</FormLabel>
                              <Typography fontSize={10} fontWeight={"bold"}>
                                {patientDetails?.data?.bed_number +
                                  " (" +
                                  patientDetails?.data?.facility_name +
                                  " )"}
                              </Typography>
                            </Stack>
                          </Tooltip>
                        </Grid>
                      )}
                  </Grid>

                  <Grid
                    container
                    xs={12}
                    sx={{
                      marginTop: "3px",
                    }}
                  >
                    {patientDetails?.data?.encounter_type === "IPD" ? (
                      <Grid xs={6}>
                        <Tooltip
                          arrow
                          title="Admission #"
                          placement="top-start"
                        >
                          <Stack
                            alignItems={"center"}
                            direction={"row"}
                            gap={0.5}
                          >
                            <FormLabel>Adm. # :</FormLabel>
                            <Typography fontSize={11} fontWeight={"bold"}>
                              {patientDetails?.data?.admission_number}
                            </Typography>
                          </Stack>
                        </Tooltip>
                      </Grid>
                    ) : (
                      <Grid xs={6}>
                        <Tooltip
                          arrow
                          title="Registration #"
                          placement="top-start"
                        >
                          <Stack
                            alignItems={"center"}
                            direction={"row"}
                            gap={0.5}
                          >
                            <FormLabel>Reg. # :</FormLabel>
                            <Typography fontSize={11} fontWeight={"bold"}>
                              {patientDetails?.data?.registration_number}
                            </Typography>
                          </Stack>
                        </Tooltip>
                      </Grid>
                    )}

                    {patientDetails?.data?.encounter_type === "IPD" ? (
                      <Tooltip
                        arrow
                        title="Admission Date"
                        placement="top-start"
                      >
                        <Stack alignItems={"center"} direction="row" gap={0.5}>
                          <FormLabel>Adm. Date :</FormLabel>
                          <Typography fontSize={11} fontWeight={"bold"}>
                            {patientDetails?.data?.admission_date}
                          </Typography>
                        </Stack>
                      </Tooltip>
                    ) : (
                      <Tooltip
                        arrow
                        title="Registration Date"
                        placement="top-start"
                      >
                        <Stack alignItems={"center"} direction="row" gap={0.5}>
                          <FormLabel>Reg. Date :</FormLabel>
                          <Typography fontSize={11} fontWeight={"bold"}>
                            {patientDetails?.data?.registration_date}
                          </Typography>
                        </Stack>
                      </Tooltip>
                    )}
                  </Grid>
                </Box>
              </Skeleton>
            </Grid>
          </Grid>

          <Grid
            xs={12}
            md={1.45}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              ...gridBorder,
              borderTopColor: { xs: "transparent" },
            }}
          >
            <Avatar
              sx={{
                bgcolor: "rgb(189, 189, 189)",
                color: "#ffffff",
                width: 70,
                height: 70,
                fontSize: "14px",
                fontWeight: 400,
                alignItems: "center",
                marginBottom: { xs: "20px", sm: "0px" },
              }}
            >
              <Skeleton variant="circular" loading={isLoading}>
                {patientDetails?.data?.avtar ?? ""}
              </Skeleton>
            </Avatar>
          </Grid>
        </Grid>
      )}
    </React.Fragment>
  );
};

export default React.memo(Bms_advance_booking_template_segment);
Bms_advance_booking_template_segment.displayName =
  "Bms_advance_booking_template_segment";
