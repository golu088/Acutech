import * as React from "react";
import { Stack, Tooltip, Typography } from "@mui/joy";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientResult, IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import Image from "next/image";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import { ISearchFlag } from "./casual_return/bms_bill_cr_with_sgm";
import format from "date-fns/format";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";


export const BillingPatientSubTitle = React.memo(
  ({
    patientDetail,
    getSearchPatient,
    billType,
    searchResultWatch
  }: {
    patientDetail:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null | undefined;
    getSearchPatient: IPatientResult | null | undefined;
    billType: string;
    searchResultWatch: IRegistrationSearchReasult | undefined;
  }) => {

    const searchFlag = React.useMemo(
      () => searchResultWatch?.search_flag as ISearchFlag,
      [searchResultWatch?.search_flag],
    );

  
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "5px",
        }}
      >
        <Typography>

          {(billType === "OPD" || searchFlag === "registration"|| searchFlag === "OPD_BILL_NUMBER") && (
            <React.Fragment>
              {(patientDetail?.ssn ?? patientDetail?.registration_number) && (
                <React.Fragment>
                  <Tooltip arrow title={"UHID Number"} style={{ fontWeight: "bold" }}>
                    <span>
                      {patientDetail?.ssn ?? patientDetail?.registration_number}
                    </span>
                  </Tooltip>
                  {" "}
                  ( <Tooltip arrow title={"Registration Date"}>
                    <span style={{ fontWeight: "bold" }}>
                      {patientDetail?.registration_date_with_time?.split(" ")[0] ?? ""}
                    </span>
                  </Tooltip> )
                </React.Fragment>
              )}

              {(searchFlag === "OPD_BILL_NUMBER" && getSearchPatient?.opd_bill_number) && (
                <React.Fragment>
                  {" "}|{" "}
                  <Tooltip arrow title={"OPD Bill. Number"} style={{ fontWeight: "bold" }}>
                    <span>
                      {getSearchPatient?.opd_bill_number}
                    </span>
                  </Tooltip>
                  {" "}
                  ( <Tooltip arrow title={"Billing Date"}>
                    <span style={{ fontWeight: "bold" }}>
                      {format(new Date(getSearchPatient?.billing_date as ""), GlobalDateTimeFormat())}
                    </span>
                  </Tooltip> )
                </React.Fragment>
              )}

            </React.Fragment>
          )}

          {((billType === "IPD" || searchFlag === "admission")) && (
            <React.Fragment>
              {getSearchPatient?.admission_number && (
                <React.Fragment>
                  <Tooltip arrow title={"Admission Number"}>
                    <span style={{ fontWeight: "bold" }}>{getSearchPatient?.admission_number}</span>
                  </Tooltip>
                  {" "}
                  ( <Tooltip arrow title={"Admission Date"}>
                    <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_date}</span>
                  </Tooltip>)
                </React.Fragment>
              )}

              {patientDetail?.customer_number && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Company Name"}>
                    <Typography> 
                    <span style={{ fontWeight: "bold" }}>{patientDetail?.customer_name}</span>
                    {" "}
                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.customer_number}</span>)
                    </Typography>
                  </Tooltip>
                  
                </>
              )}

              {patientDetail?.bed_number && (
                <>
                  {" | "}
                  <Tooltip arrow title={"Bed Number ( Category )"}>
                    <Typography> 
                    <span style={{ fontWeight: "bold" }}>{patientDetail?.bed_number}</span>
                    {" "}
                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.facility_name}</span>)
                    </Typography>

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

export const BillingwidgetIcon = React.memo(({ gender }: { gender: string }) => {
  return (
    <React.Fragment>
      {gender?.toUpperCase() === "MALE" ? (
        <SVG_Male_Icon fontColor="#077263" fontSize="sm" />
      ) : gender?.toUpperCase() === "FEMALE" ? (
        <SVG_Female_Icon fontColor="#077263" fontSize="sm"  />
      ) : (
        <Image
          width={15}
          height={15}
          alt="Patient"
          src="/images/patient_img.svg"
        />
      )}
    </React.Fragment>
  );
});

BillingPatientSubTitle.displayName = "BillingPatientSubTitle";
BillingwidgetIcon.displayName = "BillingwidgetIcon";
