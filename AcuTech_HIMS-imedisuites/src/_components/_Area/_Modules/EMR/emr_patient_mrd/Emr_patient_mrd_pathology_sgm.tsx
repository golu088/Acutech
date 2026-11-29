"use client";
import * as React from "react";
import parse from "html-react-parser";
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
  Button,
  Divider,
  Grid,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  accordion1CSS,
  accordion2CSS, containerSpacing3CSS,
  iconStyle1CSS,
  iconStyle2CSS,
  mrdGridItem1CSS,
  typography1CSS,
  typography2CSS
} from "@acutech_appearance/customStyle";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  isParseDateFormatter,
  GlobalDateTimeFormat,
} from "@acutech_utils/appConstants";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import ReceiptIcon from "@mui/icons-material/Receipt";
import {
  IInvestigationParam,
  IMrdComponentName,
  IMrdFilterDefaultValue,
  IMrdInvestigation,
  IMrdResult,
  IMrdTestResult,
} from "./iemr_patient_mrd";
import { OldHIMSPath } from "../../../../../_app_config/acutech_system_config";
interface IProps {
  pathologyList?: IMrdInvestigation[];
  filterData?: IMrdFilterDefaultValue;
}

const Emr_patient_mrd_pathology_sgm = (
  {
    ref,
    pathologyList,
    filterData
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {

  const openTestResultPrint = async ({
    billingHeaderId,
    billingLineId,
    tempBillNumber,
    org_id,
    installation_id,
  }: IInvestigationParam) => {
    const url = `${OldHIMSPath}/dms/dms_patient_test_result_export?HeadId=${billingHeaderId}&LineIDs=${billingLineId}&BillType=${filterData?.tgl_btn_bill_type
      }&TempBillNo=${filterData?.tgl_btn_bill_type === "OPD" ? "" : tempBillNumber
      }&Download=&InstallId=${installation_id}&OrgId=${org_id}&CompanyName=&Email=`;

    window.open(url, "_blank");


    // const printJS = await import("print-js").then((mod) => mod.default);
    // printJS({
    //     printable: url, type: "pdf", onError: () => {
    //         return window.open(url, "_blank")
    //     }
    // });
  };

  const onHandleViewButtonClick = (data: IMrdResult) => {
    console.log("onHandleViewButtonClick-", data);

    const billingLineIds = data?.component_names
      .map((com: IMrdComponentName) => com.billing_line_id)
      .join(",");

    openTestPrint({
      billingHeaderId: `${data?.billing_header_id ?? 0}`,
      billingLineId: `${billingLineIds ?? 0}`,
      tempBillNumber: `${data?.reference_number}`,
    });
  };

  const onHandleComponentItemClick = ({
    billingHeaderId,
    billingLineId,
    tempBillNumber,
  }: {
    billingHeaderId: string;
    billingLineId: string;
    tempBillNumber: string;
  }) => {
    openTestPrint({
      billingHeaderId: billingHeaderId,
      billingLineId: billingLineId,
      tempBillNumber: tempBillNumber,
    });
  };

  const openTestPrint = ({
    billingHeaderId,
    billingLineId,
    tempBillNumber,
  }: {
    billingHeaderId: string;
    billingLineId: string;
    tempBillNumber: string;
  }) => {
    openTestResultPrint({
      billingHeaderId: billingHeaderId,
      billingLineId: billingLineId,
      tempBillNumber: tempBillNumber,
      org_id: 5,
      installation_id: 1,
    });
  };

  return (
    <React.Fragment>
      {pathologyList?.map((inv: IMrdInvestigation, tIndex: number) => {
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
                const vIsExpended = index === 0 || index === 1 ? true : false;

                //const [isExpended, setExpended] = React.useState<boolean>(vIsExpended);

                //let isExpended = vIsExpended[]

                let htmlContent = "";
                result?.results?.map((testDetails: IMrdTestResult) => {
                  if (
                    testDetails &&
                    testDetails.result &&
                    testDetails.result !== ""
                  ) {
                    htmlContent += `<span class="accordionContent"> ${testDetails.result} ; </span>`;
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

                return (
                  <Accordion
                    key={result?.id}
                    // expanded={isExpended}
                    defaultExpanded={true}
                    onChange={(e: React.SyntheticEvent, ev) => {
                      if (
                        e.target &&
                        ((e.target as unknown) as HTMLDivElement)
                          .parentElement &&
                        ((e.target as unknown) as HTMLDivElement)
                          .parentElement?.attributes[
                        ("about" as unknown) as number
                        ] &&
                        ((e.target as unknown) as HTMLDivElement)
                          .parentElement?.attributes[
                          ("about" as unknown) as number
                        ].value === "accordionToolbarContainer"
                      ) {
                        return;
                      }
                      //  setExpended(!isExpended);

                      // isExpended =
                    }}
                  >
                    <AccordionSummary>
                      <Grid container xs={12} sx={containerSpacing3CSS}>
                        <Grid xs={12} sm={4.5}>
                          <Stack spacing={2} direction={'row'}>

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
                                  result?.entry_date,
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

                        <Grid xs={12} sm={2.5} sx={mrdGridItem1CSS}>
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

                        <Grid
                          about="accordionToolbarContainer"
                          xs={12}
                          sm={0.9}
                          sx={mrdGridItem1CSS}
                        >
                          <Button
                            size="sm"
                            color="primary"
                            sx={{
                              height: "25px",
                              alignSelf: "center",
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onHandleViewButtonClick(result);
                            }}
                          >
                            View
                          </Button>
                        </Grid>

                        <Grid xs={12}>
                          <Divider></Divider>
                        </Grid>

                        <Grid xs={12}>
                          <Stack
                            about="accordionToolbarContainer"
                            sx={{
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: "7px",
                              marginLeft: "22px",
                            }}
                          >
                            {result?.component_names?.map(
                              (comItem: IMrdComponentName) => {
                                return (
                                  <React.Fragment
                                    key={comItem?.billing_line_id}
                                  >
                                    {comItem?.item_name &&
                                      comItem?.item_name !== "" && (
                                        <Button
                                          size="sm"
                                          variant="soft"
                                          sx={{ padding: "0px 5px 0px 5px" }}
                                          onClick={() => {
                                            onHandleComponentItemClick({
                                              billingHeaderId: `${result?.billing_header_id}`,
                                              tempBillNumber: `${result?.reference_number}`,
                                              billingLineId: `${comItem?.billing_line_id}`,
                                            });
                                          }}
                                        >
                                          {comItem?.item_name}
                                        </Button>
                                      )}
                                  </React.Fragment>
                                );
                              }
                            )}
                          </Stack>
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
                      <Stack spacing={0.1}>
                        {<Divider></Divider>}
                        {parse(
                          htmlContent && htmlContent != ""
                            ? `<span  style="margin:5px; margin-left: 15px">${htmlContent}</span>`
                            : "<center><p>Not Available</p></center>"
                        )}
                      </Stack>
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

export default React.memo(Emr_patient_mrd_pathology_sgm);
Emr_patient_mrd_pathology_sgm.displayName = "Emr_patient_mrd_pathology_sgm";
