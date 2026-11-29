"use client";
import {
  AccordionGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Grid,
  Tooltip,
  Typography,
} from "@mui/joy";
import parse from "html-react-parser";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  accordion1CSS,
  accordion2CSS,
  iconStyle1CSS,
  iconStyle2CSS,
  mrdGridItem1CSS,
  typography1CSS,
  typography2CSS,
} from "@acutech_appearance/customStyle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import {
  isParseDateFormatter,
  GlobalDateTimeFormat,
} from "@acutech_utils/appConstants";
import ReceiptIcon from "@mui/icons-material/Receipt";
import {
  IMrdInvestigation,
  IMrdResult,
  IMrdTestResult,
} from "./iemr_patient_mrd";

interface IProps {
  radiologyList?: IMrdInvestigation[];
}

const Emr_patient_mrd_radiology_sgm = (
  {
    ref,
    radiologyList
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  return (
    <React.Fragment>
      {radiologyList?.map((inv: IMrdInvestigation) => {
        return (
          <LayoutSet2
            key={inv?.code}
            title={inv?.label}
            sx={accordion1CSS}
            expanded={false}
            toolbar={
              <Typography
                level="title-md"
                minWidth={"70px"}
                sx={{
                  ...typography1CSS,
                  color: "var(--Main-Header-Background)",
                }}
              >
                Count : {inv?.results?.length ?? 0}
              </Typography>
            }
          >
            <AccordionGroup variant="soft" sx={accordion2CSS}>
              {inv?.results?.map((result: IMrdResult, index: number) => {
                let htmlContent = "";
                result?.results?.map((testDetails: IMrdTestResult) => {
                  if (
                    testDetails &&
                    testDetails.result &&
                    testDetails.result !== ""
                  ) {
                    htmlContent += `<span class="accordionContent"> ${testDetails.result} ; </span> `;
                  }
                });

                let billNoLabel = "";

                if (result?.reference_type === "OPD") {
                  billNoLabel = "Bill No.";
                } else if (result?.reference_type === "IPD") {
                  billNoLabel = "Temp Bill No.";
                } else if (result?.reference_type === "CASUALTY") {
                  billNoLabel = "Casulty No.";
                }

                // TODO Please Add This Code to Accordion (defaultExpanded={(index === 0 || index === 1) ? true : false})
                return (
                  <Accordion
                    key={result?.id}
                    defaultExpanded={
                      index === 0 || index === 1 ? true : false
                    }
                  >
                    <AccordionSummary>
                      <Grid container xs={12}>
                        <Grid xs={12} sm={4}>
                          <Tooltip
                            arrow
                            title={`Pathology Test Date & Time`}
                            placement="bottom-start"
                          >
                            <Typography
                              level="title-md"
                              noWrap
                              sx={typography1CSS}
                              startDecorator={
                                <CalendarMonthIcon sx={iconStyle1CSS} />
                              }
                            >
                              {isParseDateFormatter(
                                result?.entry_date as string,
                                GlobalDateTimeFormat() as string
                              )}
                            </Typography>
                          </Tooltip>
                        </Grid>

                        <Grid xs={12} sm={4}>
                          {result?.reference_number &&
                            result?.reference_number !== "" && (
                              <Tooltip
                                arrow
                                title={billNoLabel}
                                placement="bottom-start"
                              >
                                <Typography
                                  level="title-md"
                                  noWrap
                                  sx={typography1CSS}
                                  startDecorator={
                                    <ReceiptIcon sx={iconStyle1CSS} />
                                  }
                                >
                                  {result?.reference_number ?? ""}
                                </Typography>
                              </Tooltip>
                            )}
                        </Grid>

                        <Grid xs={12} sm={4} sx={mrdGridItem1CSS}>
                          <Tooltip
                            arrow
                            title={"Created By"}
                            placement="bottom-start"
                          >
                            <Typography
                              level="title-md"
                              noWrap
                              sx={typography2CSS}
                              startDecorator={
                                <PersonIcon sx={iconStyle2CSS} />
                              }
                            >
                              {result?.created_by_name}
                            </Typography>
                          </Tooltip>
                        </Grid>
                      </Grid>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Divider></Divider>
                      {parse(
                        htmlContent && htmlContent != ""
                          ? `<span  style="margin:5px; margin-left: 15px">${htmlContent}</span>`
                          : "<center><p>Not Available</p></center>"
                      )}
                    </AccordionDetails>
                  </Accordion>
                );
              })}
            </AccordionGroup>
          </LayoutSet2>
        );
      })}
    </React.Fragment>
  );
};
export default React.memo(Emr_patient_mrd_radiology_sgm);
Emr_patient_mrd_radiology_sgm.displayName = "Emr_patient_mrd_radiology_sgm";
