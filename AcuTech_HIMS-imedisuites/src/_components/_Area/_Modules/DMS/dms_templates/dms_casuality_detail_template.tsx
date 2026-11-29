"use client";
import * as React from "react";
import { SxProps } from "@mui/joy/styles/types";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import {
  Avatar,
  Box,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { useQuery } from "@tanstack/react-query";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import {
  checkIFNotNullANDNotEmpty,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { GetPatientCasualtyTemplateEP } from "@acutech_WEP_GLOBAL/EMR/emr_casualty_patient_detailWEB/emr_casualty_patient_detailWEB";
import { ICasulityTemp } from "@acutech_WEP_GLOBAL/EMR/emr_casualty_patient_detailWEB/Iemr_casualty_patient_detailWEB";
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
  ssn_number?: string;
  billing_header_id?: number;
  casualty_patient_detail_id?: number;
  handleGetpatientDetail?: ((vPatientData: ICasulityTemp) => void) | undefined;
}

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
          sx={{
            fontWeight: "bold",
            fontSize: "11px",
          }}
          startDecorator={
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: "11px",
              }}
            >
              {label}
            </Typography>
          }
          endDecorator={
            <FormLabelAT
              sx={{
                fontSize: "11px",
                fontWeight: "bold",
              }}
            >
              {value}
            </FormLabelAT>
          }
        >
          :
        </Typography>
      </Tooltip>
    );
  },
);
const ToolTipLabel = React.memo(
  ({ label, value }: { label: string; value: string }) => {
    return (
      <Typography
        sx={{
          fontSize: "11px",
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
        {label}
        {" : "}
      </Typography>
    );
  },
);
const BedToolTip = React.memo(({ data }: { data: ICasulityTemp }) => {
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
        label="Bed Name"
        value={data?.bed_name ?? "ICU"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Bed #"
        value={data?.bed_no ?? "ICU-104"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Room Name"
        value={data?.room_name ?? "ICU"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Room #"
        value={data?.room_number ?? "105-115"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Floor #"
        value={data?.floor_number ?? "ONE"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Floor Name"
        value={data?.floor_name ?? "!st Floor"}
      ></ToolTipLabel>
      <ToolTipLabel
        label="Facility Name"
        value={data?.facility_name ?? "ICU"}
      ></ToolTipLabel>
      {/* {bedDetails?.status === 'In Use' && ( */}
      <React.Fragment>
        <Divider></Divider>
        <ToolTipLabel
          label="Occupied By"
          value={"Patient Name-(Reg)"}
        ></ToolTipLabel>
        {/* <ToolTipLabel label='Occupied By' value={'Adm # '}></ToolTipLabel> */}
        <ToolTipLabel
          label="Doctor Name"
          value={data?.doctor_name ?? ""}
        ></ToolTipLabel>
      </React.Fragment>
      {/* )} */}
    </Box>
  );
});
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

const Dms_casuality_detail_template = ({
  ref,
  casualty_patient_detail_id,
  billing_header_id,
  handleGetpatientDetail,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(false);
  const {
    isLoading: isDataLoading,
    error: error,
    data: patientDetails,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    queryKey: [
      "casualitytemplate",
      billing_header_id,
      casualty_patient_detail_id,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      // const vValue = getValues();
      return await GetPatientCasualtyTemplateEP(
        casualty_patient_detail_id ?? 0,
        billing_header_id ?? 0,
        true,
        "",
        "",
        "",
        "",
        "",
        1,
        5,
      );
    },
  });
  React.useEffect(() => {
    const vPatientDetails = patientDetails?.data;
    const res = {
      ...vPatientDetails,
    };
    setLoading((isError || isDataLoading) && !patientDetails);
    handleGetpatientDetail && handleGetpatientDetail(res);
  }, [isDataLoading, patientDetails]);
  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "75px",
    maxHeight: "115px",
  };

  // const selectedCasualityData = CasulaityDetail;
  console.log("patientDetails", patientDetails?.data);

  return (
    // <LayoutSet1 sx={{ height: 'unset', margin: 'unset', }}
    //     title="Casuality Details"
    //     widgetIcon={<MedicalServicesIcon sx={{ color: '#007475' }}></MedicalServicesIcon>}>
    // </LayoutSet1>
    <>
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
          flexDirection={{ xs: "row", md: "row", lg: "row" }}
        >
          <Grid xs={12} md={10.7} container>
            <Grid xs={12} sm={4} paddingRight={"8px"}>
              <Skeleton
                variant="overlay"
                animation="wave"
                loading={isDataLoading}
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
                  {isDataLoading ? (
                    <InlineSkeleton width="80px" />
                  ) : (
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
                  )}

                  <Stack
                    direction="row"
                    gap={0.8}
                    sx={{
                      marginTop: "3px",
                    }}
                  >
                    {isDataLoading ? (
                      <InlineSkeleton width="80px" />
                    ) : (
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
                    )}

                    <Tooltip arrow title="Age" placement="top-start">
                      {isDataLoading ? (
                        <InlineSkeleton width="80px" />
                      ) : (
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
                      )}
                    </Tooltip>
                  </Stack>

                  <Tooltip
                    arrow
                    sx={{
                      marginTop: "3px",
                    }}
                    title="Registration No."
                    placement="top-start"
                  >
                    {isDataLoading ? (
                      <InlineSkeleton width="80px" />
                    ) : (
                      <Typography fontSize={11} fontWeight={"bold"}>
                        {"UHID : "}
                        {patientDetails?.data?.registration_number}
                      </Typography>
                    )}
                  </Tooltip>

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
                        !isDataLoading && (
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
                      {isDataLoading ? (
                        <InlineSkeleton width="80px" />
                      ) : (
                        <ABDMLabelAT
                          maskType={"mobile"}
                          maskedValue={patientDetails?.data?.cell_phone ?? ""}
                        />
                      )}
                    </Typography>
                  </Tooltip>
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              xs={12}
              sm={2.8}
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
                  {isDataLoading ? (
                    <InlineSkeleton width="80px" />
                  ) : (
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

                  {isDataLoading ? (
                    <InlineSkeleton width="80px" />
                  ) : (
                    <Typography
                      sx={{
                        marginTop: "3px",
                      }}
                      fontSize={11}
                      fontWeight={"bold"}
                    >
                      {patientDetails?.data?.patient_address}
                      {/* {patientDetails?.data?.patient_address.replace(/,$/, "")} */}
                    </Typography>
                  )}
                </Box>
              </Skeleton>
            </Grid>

            <Grid
              container
              xs={12}
              sm={5}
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
                  sx={{
                    ...skeletonCSS,
                  }}
                >
                  <Grid
                    container
                    spacing={0.3}
                    xs={11}
                    //
                  >
                    <Grid xs={12}>
                      {isDataLoading ? (
                        <InlineSkeleton width="80px" />
                      ) : (
                        <Typography
                          sx={{
                            fontSize: "11px",
                            fontWeight: "bold",
                            textAlign: "left",
                            color: "#20a6bb",
                          }}
                          startDecorator={
                            <MedicalServicesIcon
                              sx={{
                                ...iconSize_13px,
                              }}
                            />
                          }
                        >
                          Casuality Detail
                        </Typography>
                      )}
                    </Grid>

                    <Grid container lg={12}>
                      {patientDetails?.data?.casual_number && (
                        <Grid xs={12} md={12} sm={12} lg={12}>
                          {isDataLoading ? (
                            <InlineSkeleton width="80px" />
                          ) : (
                            <CustomLabel
                              tooltip="Casuality Number"
                              label="Casuality No."
                              value={patientDetails?.data?.casual_number}
                            ></CustomLabel>
                          )}
                        </Grid>
                      )}
                    </Grid>

                    {isDataLoading ? (
                      <InlineSkeleton width="80px" />
                    ) : (
                      patientDetails?.data?.dt_casualty_date && (
                        <Grid xs={12} md={12} sm={12} lg={12}>
                          <CustomLabel
                            tooltip="Casuality Date & Time"
                            label="Casuality Date"
                            value={`${patientDetails?.data?.dt_casualty_date ? isParseDateFormatter(new Date(patientDetails?.data?.dt_casualty_date), GlobalDateTimeFormat()) : ""}`}
                          ></CustomLabel>
                        </Grid>
                      )
                    )}

                    {isDataLoading ? (
                      <InlineSkeleton width="80px" />
                    ) : (
                      patientDetails?.data?.primary_consultant && (
                        <Grid xs={12} md={12} sm={12} lg={12}>
                          <CustomLabel
                            tooltip="Primary Consultant"
                            label="pri.Const."
                            value={`${patientDetails?.data?.primary_consultant ?? ""}`}
                          ></CustomLabel>
                        </Grid>
                      )
                    )}
                    {/* )} */}
                    {isDataLoading ? (
                      <InlineSkeleton width="80px" />
                    ) : (
                      patientDetails?.data?.bed_no && (
                        <Grid xs={12} md={12} sm={12} lg={12}>
                          <Tooltip
                            sx={{
                              backgroundColor: "white",
                              padding: 0,
                            }}
                            arrow
                            title={<BedToolTip data={patientDetails?.data} />}
                          >
                            <Typography
                              startDecorator={"Bed No."}
                              endDecorator={
                                <FormLabelAT
                                  sx={{
                                    fontSize: "11px",
                                    fontWeight: "600",
                                  }}
                                >
                                  {`${patientDetails?.data?.bed_no ?? ""}`}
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
                        </Grid>
                      )
                    )}
                  </Grid>
                </Skeleton>
              </Grid>
            </Grid>
          </Grid>

          <Grid
            xs={2}
            md={1.2}
            sx={{
              borderTopColor: { xs: "transparent" },
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                alignSelf: "center",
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
                  marginBottom: { xs: "20px", sm: "0px" },
                }}
              >
                <Skeleton variant="circular" loading={isLoading}>
                  {patientDetails?.data?.avtar ?? ""}
                </Skeleton>
              </Avatar>
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  );
};
export default React.memo(Dms_casuality_detail_template);
Dms_casuality_detail_template.displayName = "Dms_casuality_detail_template";
CustomLabel.displayName = "CustomLabel";
ToolTipLabel.displayName = "ToolTipLabel";
BedToolTip.displayName = "CardToolTip";
InlineSkeleton.displayName = "InlineSkeleton";
