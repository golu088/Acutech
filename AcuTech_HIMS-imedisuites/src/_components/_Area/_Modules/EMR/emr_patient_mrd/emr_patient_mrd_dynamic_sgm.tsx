import * as React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
  Divider,
  Grid,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import parse from "html-react-parser";
import {
  accordion1CSS,
  accordion2CSS,
  containerSpacing1CSS,
  iconStyle1CSS,
  iconStyle2CSS,
  mrdGridItem1CSS,
  typography1CSS,
  typography2CSS,
} from "@acutech_appearance/customStyle";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import { IMrdDynamicField, IMrdFilterDefaultValue, IMrdOnSearch } from "./iemr_patient_mrd";
import { GetPatientMRDMetaDataDetailsEP } from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/emr_patient_mrdWEB";
import { useQuery } from "@tanstack/react-query";

interface IProps {
  filterData?: IMrdOnSearch;
}

const Emr_patient_mrd_dynamic_sgm = ({ filterData }: IProps) => {
  const { data: filedList } = useQuery({
    queryKey: ["EmrFiledListList", filterData?.uid],
    refetchOnWindowFocus: false,
    enabled: Boolean(filterData?.tgl_btn_bill_type && filterData?.tgl_btn_bill_type !== ""),
    queryFn: async () => {
      return await GetPatientMRDMetaDataDetailsEP(
        filterData?.txt_admission_number ?? "",
        filterData?.txt_registration_number ?? "",
        "",
        filterData?.txt_booking_number ?? "",
        0,
        0,
        filterData?.dt_from_date?.toLocaleString() ?? "",
        filterData?.dt_to_date?.toLocaleString() ?? "",
        0,
        true,
        5,
        1,
        filterData?.tgl_btn_bill_type,
        0,
        "",
        0,
        3,
        ""
      );
    },
  });

  const getSymbol = (displayMode: string): string => {
    let symbol = ";";

    if (displayMode === "PIPE") {
      symbol = "|";
    } else if (displayMode === "COMMA") {
      symbol = ",";
    } else if (displayMode === "COLON") {
      symbol = ":";
    } else if (displayMode === "SEMI_COLON") {
      symbol = ";";
    }

    return symbol;
  };

  return (
    <Grid container sx={containerSpacing1CSS}>
      {filedList?.data?.map((x: IMrdDynamicField) => {
        return (
          <Grid xs={12} key={x?.code}>
            <LayoutSet2
              title={x?.label}
              sx={accordion1CSS}
              expanded={true}
              toolbar={
                <Typography
                  level="title-md"
                  minWidth={"70px"}
                  sx={{
                    ...typography1CSS,
                    color: "var(--Main-Header-Background)",
                  }}
                >
                  Count : {x?.results?.length ?? 0}
                </Typography>
              }
            >
              <AccordionGroup variant="soft" sx={accordion2CSS}>
                {x?.results?.map((result, resIndex) => {
                  const res = result?.values?.split(",");
                  let htmlText = "",
                    billNoLabel = "",
                    empNameLabel = "";

                  if (result?.reference_type === "OPD") {
                    billNoLabel = "Bill No.";
                    empNameLabel = "Visited To";
                  } else if (result?.reference_type === "IPD") {
                    billNoLabel = "Temp Bill No.";
                    empNameLabel = "Admitted Under";
                  } else if (result?.reference_type === "CASUALTY") {
                    billNoLabel = "Casulty No.";
                    empNameLabel = ""; // TODO Pending Form Sandeep Sir
                  }

                  {
                    if (x?.display_mode === "LIST") {
                      htmlText += `<ul class="mrd_ul">`;
                      res?.map((y, yIndex) => {
                        htmlText += `<li>${y}</li>`;
                      });
                      htmlText += "</ul> ";
                    } else {
                      htmlText += `<span class="accordionContent" style="margin-left: 7px;">`;
                      let count = res?.length ?? 0;
                      res?.map((y, yIndex) => {
                        htmlText += `<span style="fontWeight:500">${y}</span>`;
                        if (yIndex + 1 !== count) {
                          htmlText += `<span  style="margin-left: 2px; margin-right:2px;">${getSymbol(
                            x?.display_mode
                          )}</span>`;
                        }
                      });
                      htmlText += "</span>";
                    }
                  }

                  return (
                    (x?.results?.length ?? 0) > 0 && (
                      <Accordion
                        key={result?.id}
                        defaultExpanded={
                          resIndex === 0 || resIndex === 1 ? true : false
                        }
                      >
                        <AccordionSummary>
                          <Grid container xs={12}>
                            <Grid xs={12} sm={8.55}>

                              <Stack spacing={2} direction={'row'}>
                              <Tooltip
                                arrow
                                title={`${x?.label} Date & Time`}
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

                                <Tooltip
                                  arrow
                                  title="Advice By"
                                  placement="bottom-start"
                                >
                                  <Typography
                                    level="title-md"
                                    noWrap
                                    sx={typography2CSS}
                                    startDecorator={<PersonIcon sx={iconStyle2CSS} />}
                                  >
                                    {result?.employee_name}
                                  </Typography>
                                </Tooltip>
                                </Stack>
                            </Grid>
                            


                            <Grid xs={12} sm={3.4} sx={mrdGridItem1CSS}>
                              {result?.created_by_name &&
                                result?.created_by_name !== "" && (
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
                                      {result?.created_by_name ?? ""}
                                    </Typography>
                                  </Tooltip>
                                )}
                            </Grid>
                          </Grid>
                        </AccordionSummary>
                        <AccordionDetails
                          sx={{
                            "& .MuiAccordionDetails-content": {
                              padding: "0px",
                            },
                          }}
                        >
                          <Divider></Divider>

                          {parse(
                            htmlText && htmlText !== ""
                              ? `<span  style="margin: 5px 5px 5px 8px" >${htmlText}</span>`
                              : "<center><p>Not Available</p></center>"
                          )}
                        </AccordionDetails>
                      </Accordion>
                    )
                  );
                })}
              </AccordionGroup>
            </LayoutSet2>
          </Grid>
        );
      })}
    </Grid>
  );
};
export default React.memo(Emr_patient_mrd_dynamic_sgm);
Emr_patient_mrd_dynamic_sgm.displayName = "Emr_patient_mrd_dynamic_sgm";
