import * as React from "react";
import { Box, Grid, Option, Sheet, Stack, Tooltip, Typography } from "@mui/joy";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import Image from "next/image";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";


export const OtPatientSubTitle = React.memo(
  ({
    patientDetail,
    getSearchPatient,
    billType,
  }: {
    patientDetail:
      | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
      | null | undefined;
    getSearchPatient: IPatientResult | null | undefined;
    billType: string;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "5px",
        }}
      >
        <Typography>
          {(patientDetail?.ssn ?? patientDetail?.registration_number) && (
            <React.Fragment>
              <Tooltip arrow title={"UHID Number"}>
                <span>
                  {patientDetail?.ssn ?? patientDetail?.registration_number} 
                </span>
              </Tooltip>
              {" "}
              ( <Tooltip arrow title={"Registration Date"}>
                  <span>
                    {patientDetail?.registration_date_with_time?.split(" ")[0] ?? ""}
                  </span>
                </Tooltip> )
            </React.Fragment>
          )}

          {billType === "IPD" && (
            <React.Fragment>
              {getSearchPatient?.admission_number && (
                <React.Fragment>
                  {" | "}
                  <Tooltip arrow title={"Admission Number"}>
                    <span>{getSearchPatient?.admission_number}</span>
                  </Tooltip>
                </React.Fragment>
              )}
              {getSearchPatient?.admission_date && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Admission Date"}>
                    <span>{getSearchPatient?.admission_date}</span>
                  </Tooltip>
                </>
              )}
              {getSearchPatient?.bed_number && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Bed Number"}>
                    <span>{getSearchPatient?.bed_number}</span>
                  </Tooltip>
                </>
              )}
            </React.Fragment>
          )}
        </Typography>
      </Stack>
    );
  }
);

export const OtwidgetIcon = React.memo(({ gender }: { gender: string }) => {
  return (
    <React.Fragment>
      {gender?.toUpperCase() === "MALE" ? (
        <SVG_Male_Icon fontColor="#077263" />
      ) : gender?.toUpperCase() === "FEMALE" ? (
        <SVG_Female_Icon fontColor="#077263" />
      ) : (
        <Image
          width={20}
          height={20}
          alt="Patient"
          src="/images/patient_img.svg"
        />
      )}
    </React.Fragment>
  );
});

OtPatientSubTitle.displayName="OtPatientSubTitle";
OtwidgetIcon.displayName="OtwidgetIcon";
