import {
  colorTealCss,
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
  Link,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FhirBundle } from "../sym_abdm_user_consent/ISym_abdm_user_consent_seg";
export function transformDischargeSummaryBundle(bundle: FhirBundle) {
  const entries = bundle?.entry || [];
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource?.resourceType === type)
      .map((e: any) => e.resource);

  const patient = getByType("Patient")[0];
  const encounter = getByType("Encounter")[0];
  const organization = getByType("Organization")[0];
  const practitioner = getByType("Practitioner")[0];
  const composition = getByType("Composition")[0];
  const conditions = getByType("Condition").map((c: any) => ({
    id: c.id,
    name: c.code?.text || c.code?.coding?.[0]?.display,
    clinicalStatus: c.clinicalStatus?.coding?.[0]?.code,
  }));

  const procedures = getByType("Procedure").map((p: any) => ({
    id: p.id,
    reason: p?.reasonCode[0]?.text,
    outcome: p?.outcome?.text,
    name: p.code?.text || p.code?.coding?.[0]?.display,
    status: p.status,
  }));

  const medications = getByType("MedicationRequest").map((m: any) => ({
    id: m.id,
    name:
      m.medicationCodeableConcept?.text ||
      m.medicationCodeableConcept?.coding?.[0]?.display,
    status: m.status,
    dosage: m.dosageInstruction?.[0]?.text,
  }));

  const observations = getByType("Observation").map((o: any) => ({
    id: o.id,
    name: o.code?.text || o.code?.coding?.[0]?.display,
    value:
      o.valueQuantity?.value || o.valueCodeableConcept?.text || o.valueString,
    unit: o.valueQuantity?.unit,
  }));

  const documents = getByType("DocumentReference").map((d: any) => ({
    id: d.id,
    title: d.content?.[0]?.attachment?.title,
    type: d.content?.[0]?.attachment?.contentType,
    created: d.content?.[0]?.attachment?.creation,
    data: d.content?.[0]?.attachment?.data,
  }));
  console.log("conditions", documents);
  return {
    title: composition?.title ?? "Discharge Summary",
    date: composition?.date,
    patientRef: patientRef,
    visitNo: visitNo,
    patient: patient && {
      id: patient.id,
      name: patient.name?.[0]?.text,
      gender: patient.gender,
      birthDate: patient.birthDate,
    },
    encounter: encounter && {
      id: encounter.id,
      status: encounter.status,
      start: encounter.period?.start,
      end: encounter.period?.end,
    },
    hospital: organization && {
      id: organization.id,
      name: organization.name,
    },
    doctor: practitioner && {
      id: practitioner.id,
      name: practitioner.name?.[0]?.text,
    },
    sections: [
      { title: "Diagnoses", items: conditions },
      { title: "Procedures", items: procedures },
      { title: "Discharge Medications", items: medications },
      { title: "Observations", items: observations },
      { title: "Documents", items: documents },
      {
        title: "Practitioners",
        items: [
          {
            id: practitioner.id,
            name: practitioner.name?.[0]?.text,
          },
        ],
      },
    ].filter((section) => section.items.length > 0),
  };
}
interface IProps {
  aData: FhirBundle;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
interface ISection {
  id: string;
  name: string;
  clinicalStatus: string;
}
interface ISection1 {
  id: string;
  name: string;
  status: string;
}
interface ISection2 {
  id: string;
  name: string;
  value: string;
  unit: string;
}
interface ISection3 {
  id: string;
  title: string;
  type: string;
  created: string;
}
const Sym_discharge_summary_abdm_seg = (props: IProps) => {
  const data = transformDischargeSummaryBundle(props?.aData);
  console.log("data----2", data);

  function downloadBase64(base64: string, fileName: string) {
    const base64Data = base64.includes(",") ? base64.split(",")[1] : base64;

    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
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
                {data?.hospital?.name}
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
              x?.title == "Practitioners" ? (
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
                      {x?.items?.map((y: { id?: string; name?: string }) => (
                        <Typography key={y?.id} level="body-xs">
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
                    <AccordionDetails>
                      <Grid
                        xs={12}
                        container
                        sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                        display={"flex"}
                        justifyContent={"center"}
                      >
                        {x?.title === "Documents"
                          ? x?.items?.map(
                              (
                                y: {
                                  title?: string;
                                  type?: string;
                                  data?: string;
                                },
                                i: number,
                              ) => (
                                <Grid
                                  key={y?.title}
                                  xs={6}
                                  display={"flex"}
                                  justifyContent={"center"}
                                >
                                  <Link
                                    onClick={() =>
                                      downloadBase64(
                                        y?.data ?? "",
                                        `${y?.title}${y?.type}`,
                                      )
                                    }
                                  >
                                    <Typography
                                      level="body-xs"
                                      sx={{ color: "#0000EE " }}
                                    >
                                      {`${i + 1}.) ${y?.title} ${y?.type}`}
                                    </Typography>
                                  </Link>
                                </Grid>
                              ),
                            )
                          : x?.items?.map(
                              (y: {
                                name?: string;
                                value?: string;
                                unit?: string;
                                dosage?: string;
                                outcome?: string;
                                reason?: string;
                              }) => (
                                <Grid xs={12} key={y?.name}>
                                  <Typography
                                    level="body-xs"
                                    textAlign={"center"}
                                  >
                                    {y?.name ?? ""} {y?.value ?? ""}{" "}
                                    {y?.unit ?? ""} {y?.dosage ?? ""}{" "}
                                    {y?.reason ?? ""} {y?.outcome ?? ""}
                                  </Typography>
                                </Grid>
                              ),
                            )}
                      </Grid>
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
export default React.memo(Sym_discharge_summary_abdm_seg);
Sym_discharge_summary_abdm_seg.displayName = "Sym_discharge_summary_abdm_seg";
