import {
  colorTealCss,
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  Grid,
  Table,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FhirBundle } from "../sym_abdm_user_consent/ISym_abdm_user_consent_seg";
interface IProps {
  aData: FhirBundle;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
export function transformInvoiceRecordBundle(bundle: FhirBundle) {
  const entries = bundle?.entry || [];
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;

  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource?.resourceType === type)
      .map((e: any) => e.resource);

  const composition = getByType("Composition")[0];
  const patient = getByType("Patient")[0];
  const encounter = getByType("Encounter")[0];
  const invoice = getByType("Invoice")[0];
  const organizations = getByType("Organization");
  const practitioners = getByType("Practitioner");
  const organization = getByType("Organization")[0];
  const itemsData = getByType("ChargeItem");
  const Medication = getByType("Medication");

  console.log("itemsData", entries, visitNo, patientRef);

  return {
    /* ---------- SAME as Diagnostic Report ---------- */
    title: composition?.title || "Invoice Record",
    date: composition?.date,
    patient: patient && {
      id: patient.id,
      name: patient.name?.[0]?.text,
      gender: patient.gender,
      birthDate: patient.birthDate,
    },
    organization: organization,
    isParmacy: invoice?.type?.coding?.[0]?.code,
    encounter: encounter && {
      id: encounter.id,
      status: encounter.status,
      start: encounter.period?.start,
      end: encounter.period?.end,
    },
    visitNo: visitNo,
    patientRef: patientRef,
    sections: [
      {
        title: "Invoice Summary",
        items: invoice
          ? [
              {
                id: invoice.id,
                status: invoice.status,
                totalGross: invoice.totalGross?.value,
                totalNet: invoice.totalNet?.value,
                currency: invoice.totalGross?.currency,
              },
            ]
          : [],
      },
      {
        title: "Invoice Line Items",
        items:
          invoice?.lineItem?.map((li: any, index: number) => ({
            sequence: li.sequence,
            description:
              li.chargeItemCodeableConcept?.text ||
              li.chargeItemCodeableConcept?.coding?.[0]?.display,
            price: li.priceComponent?.[0]?.amount?.value,
            MRP: li.priceComponent?.find((x: any) => x?.code?.text === "MRP")
              ?.amount?.value,
            CGST: li.priceComponent?.find((x: any) => x?.code?.text === "CGST")
              ?.amount?.value,
            SGST: li.priceComponent?.find((x: any) => x?.code?.text === "SGST")
              ?.amount?.value,
            discount: li?.priceComponent?.find(
              (x: any) => x?.code?.text === "discount",
            )?.amount?.value,
            currency: li.priceComponent?.[0]?.amount?.currency,
            item_name:
              itemsData[index]?.productCodeableConcept?.text ??
              itemsData[index]?.code?.text,
            item_quantity: `${itemsData[index]?.quantity?.value ??
              ""} ${itemsData[index]?.quantity?.unit ?? ""}`,
          })) || [],
      },
      {
        title: "Practitioners",
        items: practitioners.map((p) => ({
          id: p.id,
          name: p.name?.[0]?.text,
        })),
      },
      {
        title: "Medication",
        item: Medication?.map((x) => ({
          name: x?.code?.coding?.[0]?.display,
        })),
      },
    ].filter((section) => section?.items?.length > 0),
  };
}

const Sym_invoice_record_abdm_seg = (props: IProps) => {
  const data = transformInvoiceRecordBundle(props?.aData);

  console.log("datadata--", data);
  return (
    <Card variant="outlined">
      <CardContent>
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12}>
            <FormLabelAT
              sx={{
                justifyContent: "center",
                ...colorTealCss,
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {data?.title}
              {data?.patientRef && ` | Patient Ref No. : ${data?.patientRef}`}
              {data?.visitNo && ` | Visit No. : ${data?.visitNo}`}
              {data?.date &&
                ` | Visit Date : ${new Date(data?.date).toLocaleDateString(
                  "en-GB",
                )}`}
            </FormLabelAT>
          </Grid>

          <Grid xs={12}>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Organization :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {data?.organization?.name}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Patient Name :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {data?.patient?.name}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Age / D.O.B. :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {props?.patientData?.age} /{" "}
                {props?.patientData?.dob
                  ? new Date(props?.patientData?.dob).toLocaleDateString(
                      "en-GB",
                    )
                  : ""}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Gender :{" "}
              <Typography
                sx={{ fontWeight: "500", textTransform: "capitalize" }}
              >
                {data?.patient?.gender}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Visit Date :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {new Date(data?.date).toLocaleDateString("en-GB")}
              </Typography>
            </Typography>
          </Grid>

          <Grid xs={12} container sx={containerSpacing2CSS}>
            {data?.sections?.map((x) =>
              x?.title == "Invoice Summary" ? (
                <Grid xs={12} key={x?.title}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{x?.title}</FormLabelAT>
                    </AccordionSummary>
                    {x?.items?.map(
                      (y: {
                        text?: string;
                        name?: string;
                        title?: string;
                        type?: string;
                        price?: string;
                        totalGross?: string;
                        totalNet?: string;
                        currency?: string;
                      }) => (
                        <AccordionDetails
                          key={y?.name}
                          sx={{ paddingInline: "2px" }}
                        >
                          <Grid
                            container
                            display={"flex"}
                            justifyContent={"center"}
                            sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                          >
                            <Grid
                              xs={12}
                              sm={6}
                              display={"flex"}
                              justifyContent={"center"}
                            >
                              <Typography
                                level="body-xs"
                                sx={{ fontWeight: "500", color: "black" }}
                              >
                                {" "}
                                Total Net :{" "}
                                <Typography
                                  level="body-xs"
                                  sx={{ color: "black", fontWeight: "400" }}
                                >
                                  {y?.totalNet ?? ""} {y?.currency ?? ""}
                                </Typography>
                              </Typography>
                            </Grid>
                            <Grid
                              xs={12}
                              sm={6}
                              display={"flex"}
                              justifyContent={"center"}
                            >
                              <Typography
                                level="body-xs"
                                sx={{ fontWeight: "500", color: "black" }}
                              >
                                {" "}
                                Total Gross :{" "}
                                <Typography
                                  level="body-xs"
                                  sx={{ color: "black", fontWeight: "400" }}
                                >
                                  {y?.totalGross ?? ""} {y?.currency ?? ""}
                                </Typography>
                              </Typography>
                            </Grid>
                          </Grid>
                        </AccordionDetails>
                      ),
                    )}
                  </Accordion>
                </Grid>
              ) : x?.title == "Invoice Line Items" ? (
                <Grid xs={12} key={x?.title}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{x?.title}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails
                      sx={{ justifyContent: "center", paddingInline: "2px" }}
                    >
                      {data?.isParmacy == "01" ? (
                        <Table
                          stickyHeader
                          stripe={"odd"}
                          size="sm"
                          borderAxis="both"
                          className="list_table"
                          sx={{
                            borderCollapse: "collapse",
                            borderRadius: "100px",
                            "& th": {
                              backgroundColor: "var(--Main-Header-Background)",
                              color: "white",
                              minHeight: 0,
                              height: "0.4rem",
                              fontSize: "11px",
                              padding: "3px",
                            },
                            "& td": {
                              height: "unset !important",
                            },
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                scope="col"
                                style={{
                                  width: 50,
                                }}
                              >
                                Sl No.
                              </th>
                              <th>Item Name</th>
                              <th>Item Quantity</th>
                              <th>Rate</th>
                              <th>MRP</th>
                              <th>SGST</th>
                              <th>CGST</th>
                              <th>Discount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {x?.items?.map(
                              (
                                y: {
                                  text?: string;
                                  name?: string;
                                  title?: string;
                                  type?: string;
                                  price?: string;
                                  totalGross?: string;
                                  currency?: string;
                                  item_name?: string;
                                  item_quantity: string;
                                  MRP?: string;
                                  SGST?: string;
                                  CGST?: string;
                                  discount?: string;
                                },
                                index: number,
                              ) => (
                                <tr key={y?.name}>
                                  <td style={{ textAlign: "center" }}>
                                    {index + 1}
                                  </td>
                                  <td>{y?.item_name ?? ""}</td>
                                  <td>{y?.item_quantity ?? ""}</td>
                                  <td>{`${y?.price ?? ""} ${y?.currency ??
                                    ""}`}</td>
                                  <td>{`${y?.MRP ?? ""} ${y?.currency ??
                                    ""}`}</td>
                                  <td>{`${y?.SGST ?? ""} ${y?.currency ??
                                    ""}`}</td>
                                  <td>{`${y?.CGST ?? ""} ${y?.currency ??
                                    ""}`}</td>
                                  <td>{`${y?.discount ?? ""} ${y?.currency ??
                                    ""}`}</td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </Table>
                      ) : (
                        <Table
                          stickyHeader
                          stripe={"odd"}
                          size="sm"
                          borderAxis="both"
                          className="list_table"
                          sx={{
                            borderCollapse: "collapse",
                            borderRadius: "100px",
                            "& th": {
                              backgroundColor: "var(--Main-Header-Background)",
                              color: "white",
                              minHeight: 0,
                              height: "0.4rem",
                              fontSize: "11px",
                              padding: "3px",
                            },
                            "& td": {
                              height: "unset !important",
                            },
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                scope="col"
                                style={{
                                  width: 50,
                                }}
                              >
                                Sl No.
                              </th>
                              <th>Item Name</th>
                              <th>Item Quantity</th>
                              <th>Rate</th>
                            </tr>
                          </thead>
                          <tbody>
                            {x?.items?.map(
                              (
                                y: {
                                  text?: string;
                                  name?: string;
                                  title?: string;
                                  type?: string;
                                  price?: string;
                                  totalGross?: string;
                                  currency?: string;
                                  item_name?: string;
                                  item_quantity: string;
                                },
                                index: number,
                              ) => (
                                <tr key={y?.name}>
                                  <td style={{ textAlign: "center" }}>
                                    {index + 1}
                                  </td>
                                  <td>{y?.item_name}</td>
                                  <td>{y?.item_quantity}</td>
                                  <td>{`${y?.price} ${y?.currency}`}</td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </Table>
                      )}
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              ) : x?.title == "Practitioners" ? (
                <Grid xs={12} key={x?.title}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{x?.title}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {x?.items?.map((y: { name: string }) => (
                        <Typography level="body-xs" key={y?.name}>
                          {y?.name}
                        </Typography>
                      ))}
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              ) : (
                <Grid xs={12} key={x?.title}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{x?.title}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {x?.items?.map((y: { name?: string }) => (
                        <Typography level="body-xs" key={y?.name}>
                          {y?.name ?? ""}
                        </Typography>
                      ))}
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              ),
            )}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
export default React.memo(Sym_invoice_record_abdm_seg);
Sym_invoice_record_abdm_seg.displayName = "Sym_invoice_record_abdm_seg";
