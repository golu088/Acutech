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
import { id } from "date-fns/locale";
interface IProps {
  aData: FhirBundle;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
export function transformFhirBundleToHierarchy(bundle: FhirBundle) {
  const entries = bundle?.entry || [];
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  console.log("bundle--", bundle);
  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource?.resourceType === type)
      .map((e: any) => e.resource);

  const patient = getByType("Patient")[0];
  const encounter = getByType("Encounter")[0];
  const organization = getByType("Organization")[0];
  const composition = getByType("Composition")[0];
  const observations = getByType("Observation").map((o: any) => ({
    id: o.id,
    name: o.code?.text || o.code?.coding?.[0]?.display,
    value:
      o.valueQuantity?.value ||
      o.valueCodeableConcept?.text ||
      o.valueString ||
      "",
    unit: o.valueQuantity?.unit || "",
  }));

  const conditions = getByType("Condition").map((c: any) => ({
    id: c.id,
    name: c.code?.text || c.code?.coding?.[0]?.display,
    status: c.clinicalStatus?.coding?.[0]?.code,
  }));

  const medications = getByType("MedicationRequest").map((m: any) => ({
    id: m.id,
    name:
      m.medicationCodeableConcept?.text ||
      m.medicationCodeableConcept?.coding?.[0]?.display,
    status: m.status,
  }));
  const Practitioner = getByType("Practitioner")?.map((p: any) => ({
    id: p?.id,
    name: p?.name?.[0]?.text,
  }));

  const documents = getByType("DocumentReference").map((d: any) => ({
    id: d.id,
    title: d.content?.[0]?.attachment?.title,
    type: d.content?.[0]?.attachment?.contentType,
    created: d.content?.[0]?.attachment?.creation,
    data: d?.content?.[0]?.attachment?.data,
  }));

  return {
    title: composition?.title ?? "Wellness Record",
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
    },
    organization: organization,

    sections: [
      { type: "Observations", items: observations },
      { type: "Conditions", items: conditions },
      { type: "Medications", items: medications },
      { type: "Documents", items: documents },
      {
        title: "Practitioners",
        items: Practitioner,
      },
    ].filter((section) => section.items.length > 0),
  };
}

const Sym_wellness_abdm_seg = (props: IProps) => {
  const data = transformFhirBundleToHierarchy(props?.aData);
  console.log("data--wellness", data);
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
            {data?.sections?.map((section, sIndex) =>
              section?.title == "Practitioners" ? (
                <Grid xs={12} key={section?.title}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{section?.title}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {section?.items?.map((y: { name: string }) => (
                        <Typography level="body-xs" key={y?.name}>
                          {y?.name}
                        </Typography>
                      ))}
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              ) : section?.type === "Documents" ? (
                <Grid xs={12} key={section?.type}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{section?.type}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails>
                      <Grid
                        container
                        sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                        display={"flex"}
                        justifyContent={"center"}
                        xs={12}
                      >
                        {section?.items?.map(
                          (
                            x: {
                              title?: string;
                              type?: string;
                              data?: string;
                            },
                            i: number,
                          ) => (
                            <Grid
                              key={x?.title}
                              xs={6}
                              display={"flex"}
                              justifyContent={"center"}
                            >
                              <Link
                                onClick={() =>
                                  downloadBase64(
                                    x?.data ?? "",
                                    `${x?.title}${x?.type}`,
                                  )
                                }
                              >
                                <Typography
                                  level="body-xs"
                                  sx={{ color: "#0000EE " }}
                                >
                                  {`${i + 1}.) ${x?.title} ${x?.type}`}
                                </Typography>
                              </Link>
                            </Grid>
                          ),
                        )}
                      </Grid>
                    </AccordionDetails>
                  </Accordion>
                </Grid>
              ) : (
                <Grid xs={12} key={section?.type}>
                  <Accordion>
                    <AccordionSummary
                      sx={{
                        backgroundColor: "#ddecef",
                        borderRadius: "4px",
                        pl: 1,
                      }}
                    >
                      <FormLabelAT>{section?.type}</FormLabelAT>
                    </AccordionSummary>

                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {section?.items?.map(
                        (
                          x: {
                            name?: string;
                            value?: string;
                            unit?: string;
                          },
                          index: number,
                        ) =>
                          x?.value && (
                            <Typography
                              key={x?.name}
                              level="body-xs"
                              sx={{ fontWeight: "500", color: "black" }}
                            >
                              {" "}
                              {`${index + 1}.)`} {x?.name} :{" "}
                              <Typography
                                level="body-xs"
                                sx={{ color: "black", fontWeight: "400" }}
                              >
                                {x?.value} {x?.unit}
                              </Typography>
                            </Typography>
                          ),
                      )}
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
export default React.memo(Sym_wellness_abdm_seg);
Sym_wellness_abdm_seg.displayName = "Sym_wellness_abdm_seg";
