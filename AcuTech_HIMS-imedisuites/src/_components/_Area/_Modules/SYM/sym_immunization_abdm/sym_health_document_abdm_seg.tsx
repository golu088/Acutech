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
interface IProps {
  aData: FhirBundle;
  patientData: {
    patientName: string;
    dob: string;
    gender: string;
    age: string;
  };
}
export function transformHealthDocumentRecordBundle(bundle: FhirBundle) {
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

  const documents = getByType("DocumentReference");
  const observations = getByType("Observation");
  const practitioners = getByType("Practitioner");
  const organizations = getByType("Organization")[0];

  return {
    /* ---------- Same as Diagnostic Report ---------- */
    title: composition?.title || "Health Document Record",
    date: composition?.date,
    patientRef: patientRef,
    visitNo: visitNo,
    patient: patient && {
      id: patient.id,
      name: patient.name?.[0]?.text,
      gender: patient.gender,
      birthDate: patient.birthDate,
    },
    organizations: organizations,
    encounter: encounter && {
      id: encounter.id,
      status: encounter.status,
      start: encounter.period?.start,
      end: encounter.period?.end,
    },

    /* ---------- Sections (identical pattern) ---------- */
    sections: [
      {
        title: "Documents",

        items: documents.map((d) => ({
          id: d.id,
          title:
            d.content?.[0]?.attachment?.title ||
            d.type?.text ||
            "Health Document",
          contentType: d.content?.[0]?.attachment?.contentType,
          created: d.content?.[0]?.attachment?.creation,
          status: d.status,
          data: d?.content?.[0]?.attachment?.data,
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
        title: "Practitioners",
        items: practitioners.map((p) => ({
          id: p.id,
          name: p.name?.[0]?.text,
        })),
      },
    ].filter((section) => section.items.length > 0),
  };
}

const Sym_health_document_abdm_seg = (props: IProps) => {
  const data = transformHealthDocumentRecordBundle(props?.aData);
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
  console.log("transformHealthDocumentRecordBundle", data);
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
                {data?.organizations?.name}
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
                      {x?.items?.map(
                        (
                          y: {
                            data?: string;
                            name?: string;
                            title?: string;
                            contentType?: string;
                          },
                          i: number,
                        ) =>
                          x?.title == "Documents" ? (
                            <Grid
                              xs={6}
                              key={x?.title}
                              display={"flex"}
                              justifyContent={"center"}
                            >
                              <Link
                                onClick={() =>
                                  downloadBase64(
                                    y?.data ?? "",
                                    `${y?.title}${y?.contentType}`,
                                  )
                                }
                              >
                                <Typography
                                  level="body-xs"
                                  sx={{ color: "#0000EE " }}
                                >
                                  {`${i + 1}.) ${y?.title} ${y?.contentType}`}
                                </Typography>
                              </Link>
                            </Grid>
                          ) : (
                            <Grid xs={12} key={x?.title}>
                              <Typography level="body-xs" textAlign={"center"}>
                                {y?.name} {y?.title ?? ""}{" "}
                                {y?.contentType ?? ""}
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
export default React.memo(Sym_health_document_abdm_seg);
Sym_health_document_abdm_seg.displayName = "Sym_health_document_abdm_seg";
