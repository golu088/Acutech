import {
  colorTealCss,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card,
  CardContent,
  Grid,
  Link,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FhirBundle } from "../sym_abdm_user_consent/ISym_abdm_user_consent_seg";
import { title } from "node:process";
interface IProps {
  aData: FhirBundle;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
export function transformOPConsultNoteBundle(bundle: FhirBundle) {
  const entries = bundle?.entry || [];
  console.log("bundle--", bundle?.entry);
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource?.resourceType === type)
      .map((e: any) => e.resource);

  const composition = getByType("Composition")[0];
  const patient = getByType("Patient")[0];
  const encounter = getByType("Encounter")[0];
  const organization = getByType("Organization")[0];
  const conditions = getByType("Condition");
  const allergies = getByType("AllergyIntolerance");
  const medications = [
    ...getByType("MedicationRequest"),
    ...getByType("MedicationStatement"),
  ];
  const observations = getByType("Observation");
  const procedures = getByType("Procedure");
  const documents = getByType("DocumentReference");
  const practitioner = getByType("Practitioner");
  return {
    title: composition?.title || "OP Consultation Note",
    date: composition?.date,
    /* ---------- Patient (same as Diagnostic Report) ---------- */
    patient: patient && {
      id: patient.id,
      name: patient.name?.[0]?.text,
      gender: patient.gender,
      birthDate: patient.birthDate,
    },
    patientRef: patientRef,
    visitNo: visitNo,
    encounter: encounter && {
      id: encounter.id,
      status: encounter.status,
      start: encounter.period?.start,
    },
    organization: organization,
    /* ---------- Sections (same format) ---------- */
    sections: [
      {
        title: "Chief Complaints",
        items: conditions
          .filter((c) => c.category?.[0]?.coding?.[0]?.code === "complaint")
          .map((c) => ({
            id: c.id,
            text: c.code?.text || c.code?.coding?.[0]?.display,
          })),
      },
      {
        title: "Diagnoses",
        items: conditions
          .filter((c) => !c.category)
          .map((c) => ({
            id: c.id,
            text: c.code?.text || c.code?.coding?.[0]?.display,
            status: c.clinicalStatus?.coding?.[0]?.code,
          })),
      },
      {
        title: "Allergies",
        items: allergies.map((a) => ({
          id: a.id,
          text: a.code?.text || a.code?.coding?.[0]?.display,
        })),
      },
      {
        title: "Medications",
        items: medications.map((m) => ({
          id: m.id,
          name:
            m.medicationCodeableConcept?.text ||
            m.medicationCodeableConcept?.coding?.[0]?.display,
          dosage: m.dosageInstruction?.[0]?.text,
          status: m.status,
        })),
      },
      {
        title: "Observations",
        items: observations.map((o) => ({
          id: o.id,
          name: o.code?.text || o.code?.coding?.[0]?.display,
          value:
            o.valueQuantity?.value ||
            o.valueCodeableConcept?.text ||
            o.valueString,
          unit: o.valueQuantity?.unit,
        })),
      },
      {
        title: "Procedures",
        items: procedures.map((p) => ({
          id: p.id,
          name: p.code?.text || p.code?.coding?.[0]?.display,
          status: p.status,
        })),
      },
      {
        title: "Practitioners",
        items: practitioner.map((p) => ({
          id: p.id,
          name: p.name?.[0]?.text,
        })),
      },
      {
        title: "Documents",
        items: documents.map((d) => ({
          id: d.id,
          title: d.content?.[0]?.attachment?.title,
          type: d.content?.[0]?.attachment?.contentType,
          data: d?.content?.[0]?.attachment?.data,
        })),
      },
    ].filter((section) => section.items.length > 0),
  };
}

const Sym_opconsultation_abdm_seg = (props: IProps) => {
  const data = transformOPConsultNoteBundle(props?.aData);
  console.log("transformFhirBundleToHierarchy", data);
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
            {data?.sections?.map((x) => (
              <Grid key={x?.title} xs={12}>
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
                      {x?.items?.map(
                        (
                          y: {
                            text?: string;
                            name?: string;
                            title?: string;
                            type?: string;
                            data?: string;
                          },
                          i: number,
                        ) =>
                          x?.title == "Documents" ? (
                            <Grid
                              key={y?.name}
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
                          ) : (
                            <Grid key={y?.name} xs={12}>
                              <Typography
                                level="body-xs"
                                sx={{ textAlign: "center" }}
                              >
                                {y?.text ?? ""} {y?.name ?? ""} {y?.title ?? ""}{" "}
                                {y?.type ?? ""}
                              </Typography>
                            </Grid>
                          ),
                      )}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
export default React.memo(Sym_opconsultation_abdm_seg);
Sym_opconsultation_abdm_seg.displayName = "Sym_opconsultation_abdm_seg";
