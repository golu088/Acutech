/*
 * @Author: Sandeep Kumar
 * @Date: 2025-08-20 17:27:51
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2025-08-21 18:25:47
 */

import * as React from "react";
import {
  Avatar,
  Box,
  Card,
  CircularProgress,
  Grid,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { ErrorBoundary } from "react-error-boundary";
import { useQuery } from "@tanstack/react-query";
import { GetPatientRegistrationDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import {
  GlobalDateFormat,
  isParseDateFormatter,
  maskValue,
} from "@acutech_utils/appConstants";
interface IPatient {
  patient_visitor_name: string;
  patient_name?: string;
  avatar?: string;
  ssn?: string;
  gender?: string;
  age?: number;
}
type IPatientChipAT = {
  patient_id: number;
  ssn_number?: string;
  patient?: IPatient;
  showAvatar?: boolean;
  showPopUp?: boolean;
};

const PatientChipAT = (patientChipAT: IPatientChipAT) => {
  const { patient_id, ssn_number, patient, showPopUp } = patientChipAT;
  const [open, setOpen] = React.useState(false);
  const {
    isLoading: isDataLoading,
    error: error,
    data: patientDetails,
    isFetching: isFetching,
    isError: isError,
    refetch: TooltipRefetch,
  } = useQuery({
    queryKey: ["PatientDischargeDetail", patient_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientRegistrationDetailsEP(
        Number(patient_id ?? 0),
        ssn_number ?? "",
      );
    },
    enabled: false,
  });

  React.useEffect(() => {
    if (open && patient_id > 0) {
      TooltipRefetch();
    }
  }, [open, TooltipRefetch]);
  React.useEffect(() => {
    if (showPopUp && patient_id > 0) {
      TooltipRefetch();
    }
  }, [TooltipRefetch, showPopUp]);

  if (!patientDetails?.data) {
    <p>Details not available</p>;
  }

  return (
    <ErrorBoundary fallback={<p>Unable to generate preview</p>}>
      {showPopUp ? (
        isDataLoading ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 0,
              minWidth: "250px",
            }}
          >
            <CircularProgress size="sm" />
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 240,
              justifyContent: "center",
              p: 0,
            }}
          >
            <Table
              size="sm"
              sx={{
                "--TableCell-paddingX": "1px",
                "--TableCell-paddingY": "1px",
                "--TableCell-height": "20px",
                "&  td:nth-child(1)": { width: "35%" },
                "&  td:nth-child(2)": { width: "10px" },
              }}
            >
              <tbody>
                <tr>
                  <td>Patient Name</td>
                  <td>:</td>
                  <td style={{ textAlign: "left" }}>
                    {patientDetails?.data.patient_name}
                  </td>
                </tr>
                <tr>
                  <td>UHID</td>
                  <td>:</td>
                  <td style={{ textAlign: "left" }}>
                    {patientDetails?.data.ssn}
                  </td>
                </tr>
                <tr>
                  <td>Gender</td>
                  <td>:</td>
                  <td style={{ textAlign: "left" }}>
                    {patientDetails?.data.gender}
                  </td>
                </tr>
                <tr>
                  <td>Age/DOB</td>
                  <td>:</td>
                  <td style={{ textAlign: "left", whiteSpace: "nowrap" }}>
                    {patientDetails?.data.age}
                    <span className="typoDivider">|</span>{" "}
                    {patientDetails?.data?.date_of_birth
                      ? isParseDateFormatter(
                        patientDetails?.data?.date_of_birth,
                      )
                      : ""}
                  </td>
                </tr>
                <tr>
                  <td>Cellphone</td>
                  <td>:</td>
                  <td style={{ textAlign: "left", whiteSpace: "nowrap" }}>
                    {maskValue(patientDetails?.data.cell_phone ?? "", "mobile")}
                  </td>
                </tr>
              </tbody>
            </Table>
          </Box>
        )
      ) : (
        <Tooltip
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          arrow
          enterDelay={150}
          enterNextDelay={100}
          color="primary"
          variant="soft"
          placement="left"
          title={
            <React.Fragment>
              {isDataLoading ? (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    p: 0,
                    minWidth: "250px",
                  }}
                >
                  <CircularProgress size="sm" />
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    maxWidth: 240,
                    justifyContent: "center",
                    p: 0,
                  }}
                >
                  <Table
                    size="sm"
                    sx={{
                      "--TableCell-paddingX": "1px",
                      "--TableCell-paddingY": "1px",
                      "--TableCell-height": "20px",
                      "&  td:nth-child(1)": { width: "35%" },
                      "&  td:nth-child(2)": { width: "10px" },
                    }}
                  >
                    <tbody>
                      <tr>
                        <td>Patient Name</td>
                        <td>:</td>
                        <td style={{ textAlign: "left" }}>
                          {patientDetails?.data.patient_name}
                        </td>
                      </tr>
                      <tr>
                        <td>UHID</td>
                        <td>:</td>
                        <td style={{ textAlign: "left" }}>
                          {patientDetails?.data.ssn}
                        </td>
                      </tr>
                      <tr>
                        <td>Gender</td>
                        <td>:</td>
                        <td style={{ textAlign: "left" }}>
                          {patientDetails?.data.gender}
                        </td>
                      </tr>
                      <tr>
                        <td>Age/DOB</td>
                        <td>:</td>
                        <td style={{ textAlign: "left", whiteSpace: "nowrap" }}>
                          {patientDetails?.data.age}
                          <span className="typoDivider">|</span>{" "}
                          {patientDetails?.data?.date_of_birth
                            ? isParseDateFormatter(
                              patientDetails?.data?.date_of_birth,
                            )
                            : ""}
                        </td>
                      </tr>
                      <tr>
                        <td>Cellphone</td>
                        <td>:</td>
                        <td style={{ textAlign: "left", whiteSpace: "nowrap" }}>
                          {patientDetails?.data.Cell_phone}
                        </td>
                      </tr>
                    </tbody>
                  </Table>
                </Box>
              )}
            </React.Fragment>
          }
        >
          <Box
            sx={{
              height: "100%",
              display: "flex",
              justifyContent: "start",
            }}
          >
            {patientChipAT.showAvatar && (
              <Avatar
                aria-label="Avatar"
                sx={{
                  background: "#556cd6 ",
                  width: 22,
                  height: 22,
                  mt: "2px",
                  fontSize: "0.7rem",
                  padding: "5px",
                  color: "white",
                  ml: 1,
                }}
              >
                {patient?.avatar ? patient?.avatar : ""}
              </Avatar>
            )}

            <Stack
              display="flex"
              paddingBlockEnd={"2px"}
              justifyContent={"space-evenly"}
              alignItems="flex-start"
              spacing={0.5}
            >
              <Typography
                // color="primary"
                // variant="soft"
                sx={{
                  fontSize: { xs: "0.715rem", sm: "0.715rem" },
                  fontWeight: "bold",
                  color: "#C2185B",
                }}
                lineHeight={1}
              >
                {patient?.patient_name ?? patient?.patient_visitor_name}
              </Typography>
              {patient?.ssn && (

                <Box lineHeight={0.5}>
                  <Typography
                    lineHeight={0.5}
                    level="title-md"
                    sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                  >
                    {"UHID # : "}

                    <p className="typossn">{patient?.ssn}</p>

                    <p className="typoDivider">|</p>

                    {patient?.gender && patient?.gender !== "" ? (
                      <p className="typoageGender">
                        {" "}
                        {patient?.gender[0].toUpperCase()}
                      </p>
                    ) : (
                      ""
                    )}

                    <p className="typoDivider">|</p>
                    <p className="typoageGender"> {patient?.age}</p>
                  </Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Tooltip>
      )}
    </ErrorBoundary>
  );
};

export default React.memo(PatientChipAT);
