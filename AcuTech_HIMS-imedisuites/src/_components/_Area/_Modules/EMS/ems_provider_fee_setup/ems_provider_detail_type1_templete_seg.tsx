import React from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Link,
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
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { skeleton1CSS } from "@acutech_appearance/customStyle";
import GradeIcon from "@mui/icons-material/Grade";
import { useMediaQuery, useTheme } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import HandshakeIcon from "@mui/icons-material/Handshake";
import SchoolIcon from "@mui/icons-material/School";
import CategoryIcon from "@mui/icons-material/Category";
import EmailIcon from "@mui/icons-material/Email";
export interface IPatientTemplateRes1 {
  patient_encounter_id: number;
  patient_id: number;
  doctor_id: number;
}

interface IPatientDetails {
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
}

const skeletonCSS: SxProps = {
  ...skeleton1CSS,
  minHeight: "80px",
};

const fontStyle: SxProps = { fontSize: "11px", fontWeight: "bold" };
const formAtStyle: SxProps = { width: "78px", fontSize: "11px" };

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
            Dr. Nisha Sharma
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
                Female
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
                23 yrs.
              </Typography>
            </Tooltip>
          </Stack>
          <Tooltip arrow title="Specilization" placement="top-start">
            <Typography
              startDecorator={
                <GradeIcon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              General Physician
            </Typography>
          </Tooltip>

          {/* {(patientDetails?.cell_phone &&
                    patientDetails?.cell_phone !== '') && ( */}
          <Tooltip arrow title="Mobile #" placement="top-start">
            <Link textColor={"#32383E"}>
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
                ******9867
              </Typography>
            </Link>
          </Tooltip>
          <Tooltip arrow title="E-mail" placement="top-start">
            <Link textColor={"#32383E"}>
              <Typography
                startDecorator={
                  <EmailIcon
                    sx={{
                      ...iconSize_13px,
                    }}
                  />
                }
                fontSize={11}
                fontWeight={"bold"}
              >
                ******@gmail.com
              </Typography>
            </Link>
          </Tooltip>
          {/* )} */}
        </Stack>
      </Skeleton>
    );
  }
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
        <Stack spacing={0.5}>
          <Typography
            sx={{
              color: "#20a6bb",
              fontSize: "11px",
              fontWeight: "bold",
            }}
            component="label"
          >
            {/* Dr. Nisha Sharma  */}{" "}
          </Typography>
          <Tooltip arrow title="Joining Date" placement="top-start">
            <Typography
              startDecorator={
                <CalendarMonthIcon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              02 Sept 2022
            </Typography>
          </Tooltip>
          <Tooltip arrow title="Employment Status" placement="top-start">
            <Typography
              startDecorator={
                <HandshakeIcon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              Doctor
            </Typography>
          </Tooltip>

          <Tooltip arrow title="Degree" placement="top-start">
            <Typography
              sx={{
                minWidth: "92px",
              }}
              startDecorator={
                <SchoolIcon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              MBBS,MD
            </Typography>
          </Tooltip>

          {/* {(patientDetails?.cell_phone &&
                    patientDetails?.cell_phone !== '') && ( */}
          <Tooltip arrow title="Department" placement="top-start">
            <Typography
              startDecorator={
                <CategoryIcon
                  sx={{
                    ...iconSize_13px,
                  }}
                />
              }
              fontSize={11}
              fontWeight={"bold"}
            >
              General Physician
            </Typography>
          </Tooltip>
          {/* )} */}
        </Stack>
      </Skeleton>
    );
  }
);

const AdmissionDetails = React.memo(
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
            {"Billing Services"}
          </Typography>

          {/* <Tooltip arrow
                    title={"Primary Doctor Name ( Deparment )"}>

                    <Typography
                        startDecorator={<PersonIcon sx={{
                            ...iconSize_15px
                        }} />}
                        fontSize={11} fontWeight={'bold'}  >{checkIFNotNullANDNotEmpty(patientDetails?.doctor_name ?? "") ? patientDetails?.doctor_name + (patientDetails?.department_name && patientDetails?.department_name !== '' ? ' ( ' + (patientDetails?.department_name ?? '') + ' )' : "") : ""}</Typography>
                </Tooltip>


                <Stack
                    spacing={0.5}
                    sx={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        flex: '1 1 auto'
                    }}>
                    {checkIFNotNullANDNotEmpty(patientDetails?.ib_number ?? "") && (
                        <Stack
                            sx={{
                                flexGrow: 1,
                                alignSelf: 'center'

                            }}>
                            <Tooltip arrow
                                title={checkIFNotNullANDNotEmpty(patientDetails?.ip_number ?? "") && (

                                    <CustomTypograpgy label='IP #' value={patientDetails?.ip_number as string}></CustomTypograpgy>
                                )}>
                                <CustomTypograpgy
                                    label='IB #'
                                    value={patientDetails?.ib_number as string}
                                    sxStack={{
                                        alignSelf: 'flex-start'
                                    }}
                                    sxValue={{
                                        minWidth: '113px'
                                    }}

                                ></CustomTypograpgy>
                            </Tooltip>
                        </Stack>
                    )}

                    {checkIFNotNullANDNotEmpty(patientDetails?.bed_number ?? "") && (
                        <Stack
                            sx={{
                                flexGrow: 1,
                                alignSelf: 'center'
                            }}>
                            <Tooltip arrow
                                title={
                                    <Box
                                        sx={{
                                            padding: '5px',
                                            backgroundColor: 'white',
                                            borderColor: '#20a6bb',
                                            borderWidth: '1px',
                                            borderStyle: 'solid',
                                            borderRadius: '3px',

                                        }}
                                        width={'270px'}>
                                        <Typography sx={{ ...fontStyle }} startDecorator={
                                            <FormLabelAT sx={{ ...formAtStyle }}>Room Name </FormLabelAT>
                                        }
                                        >: {patientDetails?.room_name}</Typography>

                                        <Typography sx={{ ...fontStyle }} startDecorator={
                                            <FormLabelAT sx={{
                                                ...formAtStyle
                                            }}>Bed Name</FormLabelAT>
                                        }
                                        >: {patientDetails?.bed_name}</Typography>

                                        <Typography sx={{ ...fontStyle }} startDecorator={
                                            <FormLabelAT sx={{
                                                ...formAtStyle
                                            }}>Bed #</FormLabelAT>
                                        }
                                        >: {patientDetails?.bed_number}</Typography>

                                        <Typography sx={{ ...fontStyle }} startDecorator={
                                            <FormLabelAT sx={{
                                                ...formAtStyle
                                            }}>Floor #</FormLabelAT>
                                        }
                                        >: {patientDetails?.floor_number}</Typography>

                                        <Divider></Divider>

                                        <Stack alignItems={'center'}

                                        > <Button variant='plain' sx={{
                                            ...fontStyle, color: '#20a6bb', padding: '0px', minHeight: '0px',
                                            '&.Mui-focused, &:hover': {
                                                backgroundColor: 'transparent',
                                                color: '#167483'
                                            },
                                            backgroundColor: 'transparent'
                                        }}
                                        >Click to view more details</Button></Stack>

                                    </Box>
                                }>
                                <CustomTypograpgy
                                    label='Bed #'
                                    value={patientDetails?.bed_number + ' (' + patientDetails?.facility_name + ' )'}
                                    sxLabel={{
                                        minWidth: '57px'
                                    }}

                                ></CustomTypograpgy>


                            </Tooltip>

                        </Stack>
                    )}

                </Stack>

                <Stack >

                    {
                        patientDetails?.encounter_type === "IPD" ? (
                            <Tooltip arrow title="Admission #" placement="top-start">
                                <CustomTypograpgy label='Adm. #' value={patientDetails?.admission_number as string}></CustomTypograpgy>
                            </Tooltip>
                        ) : (
                            <Tooltip arrow title="Registration #" placement="top-start">
                                <CustomTypograpgy label='Reg. #' value={patientDetails?.registration_number as string}></CustomTypograpgy>
                            </Tooltip>
                        )
                    }
                </Stack>

                <Stack >
                    {
                        patientDetails?.encounter_type === "IPD" ?
                            (
                                <Tooltip arrow title="Admission Date" placement="top-start">

                                    <CustomTypograpgy label='Adm. Date' value={patientDetails?.admission_date as string}></CustomTypograpgy>

                                </Tooltip>
                            ) :
                            (<Tooltip arrow title="Registration Date" placement="top-start">
                                <CustomTypograpgy label='Reg. Date' value={patientDetails?.registration_date as string}></CustomTypograpgy>
                            </Tooltip>)

                    }
                </Stack> */}
        </Stack>
      </Skeleton>
    );
  }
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
  }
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
  handleGetpatientDetail?: (vPatientData: IPatientTemplateRes1) => void;
  admission_number?: string;
  onHandleLoading?: ({ isLoading }: { isLoading: boolean }) => void;
  reafresToken?: string;
  ssn?: string;
  isPatientSectionVisible?: boolean;
  isAddressSectionVisible?: boolean;
  isAdmissionSectionVisible?: boolean;
  isAvtarSectionVisible?: boolean;
}

const Ems_provider_detail_type1_templete_seg = ({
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
}: IPatientProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [isLoading, setLoading] = React.useState(true);
  const [patientDetails, setPatientDetails] = React.useState<IPatientDetails>();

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

      patient_encounter_id,
      doctor_id,
      patient_id,
      ssn,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientAdmissionBillDetailsEP(
        patient_id ?? 0,
        patient_encounter_id ?? 0,
        admission_number,
        ssn
      );
    },
  });

  React.useEffect(() => {
    const vPatientDetails = patientDetailsData?.data;
    setPatientDetails(vPatientDetails);
    setLoading((isError || isDataLoading) && !vPatientDetails);

    handleGetpatientDetail &&
      handleGetpatientDetail({
        patient_encounter_id: vPatientDetails?.patient_encounter_id ?? 0,
        patient_id: vPatientDetails?.patient_id ?? 0,
        doctor_id: vPatientDetails?.doctor_id ?? 0,
      });
  }, [isDataLoading, patientDetailsData]);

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
    [patientDetails]
  );

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("md"));

  const dividerColor = "var(--Main-Header-Background)";
  const sectionPadding = "5px";

  return (
    <Stack
      alignItems={"center"}
      flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
      sx={{
        "& .MuiDivider-root": {
          "--Divider-lineColor": dividerColor,
        },
      }}
    >
      <Stack
        sx={{
          flexWrap: { xs: "wrap", md: "nowrap" },
          flexDirection: "row",
          columnGap: 1,
          flexGrow: 1,
        }}
      >
        {/* {(isPatientSectionVisible === true) && ( */}

        <Box
          sx={{
            padding: sectionPadding,
            flexGrow: 3,
            flexShrink: 2,
            flexBasis: { xs: "30%", sm: "25%", md: "40%", lg: "30%" },
            display: "flex",
          }}
        >
          <PatientDetails
            isLoading={isLoading}
            patientDetails={patientDetails}
          ></PatientDetails>
        </Box>

        {/* )} */}

        {/* {(isAddressSectionVisible === true) && ( */}

        <React.Fragment>
          {isPatientSectionVisible === true && (
            <Divider orientation="vertical"></Divider>
          )}

          <Box
            sx={{
              padding: sectionPadding,
              flexGrow: 2,
              flexShrink: 1,
              flexBasis: "25%",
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

        {/* )} */}

        {/* {(isAdmissionSectionVisible === true) && ( */}

        <React.Fragment>
          {isLargeScreen &&
            (isPatientSectionVisible === true ||
              isAddressSectionVisible === true) && (
              <Divider orientation="vertical"></Divider>
            )}

          <Box
            sx={{
              marginTop: { xs: "5px", md: "0px" },
              padding: sectionPadding,
              flexGrow: 3,
              flexShrink: 3,
              flexBasis: { xs: "auto", lg: "40%" },
              display: "flex",
            }}
          >
            <AdmissionDetails
              isLoading={isLoading}
              patientDetails={patientDetails}
            ></AdmissionDetails>
          </Box>
        </React.Fragment>

        {/* )} */}

        {/* {(isLargeScreen && (isAvtarSectionVisible === true || (isAdmissionSectionVisible === true))) && ( */}
        <Divider orientation="vertical"></Divider>
        {/* )} */}
      </Stack>

      {/* {(isAvtarSectionVisible === true) && ( */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          padding: "10px",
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
            marginBottom: { xs: "20px", md: "0px" },
          }}
        >
          <Skeleton variant="circular" loading={isLoading}>
            {"N"}
          </Skeleton>
        </Avatar>
      </Box>

      {/* )} */}
    </Stack>
  );
};

export default React.memo(Ems_provider_detail_type1_templete_seg);
Ems_provider_detail_type1_templete_seg.displayName =
  "Ems_provider_detail_type1_templete_seg";
