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
  Divider,
  Grid,
  Link,
  Sheet,
  Typography,
} from "@mui/joy";
import AddIcon from "@mui/icons-material/Add";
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

export function createResourceIndex(bundle: FhirBundle) {
  const index: Record<string, any[]> = {};

  bundle?.entry?.forEach((e: any) => {
    const r = e.resource;
    if (!r?.resourceType) return;

    if (!index[r.resourceType]) {
      index[r.resourceType] = [];
    }
    index[r.resourceType].push(r);
  });

  return index;
}

export function getByType(
  index: Record<string, any[]>,
  type: string,
  single = false,
) {
  const resources = index[type] || [];
  return single ? resources[0] : resources;
}

export function transformImmunizationBundle(bundle: FhirBundle) {
  const index = createResourceIndex(bundle);
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  const composition = getByType(index, "Composition", true);
  const patient = getByType(index, "Patient", true);
  const encounter = getByType(index, "Encounter", true);
  const immunizations = getByType(index, "Immunization");
  const documents = getByType(index, "DocumentReference");
  const practitioners = getByType(index, "Practitioner");
  const organizations = getByType(index, "Organization")[0];

  return {
    /* ---------- SAME AS DIAGNOSTIC REPORT ---------- */
    title: composition?.title || "Immunization Record",
    date: composition?.date,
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
    },
    patientRef: patientRef,
    visitNo: visitNo,
    sections: [
      {
        title: "Immunizations",
        items: immunizations.map((i: any) => ({
          id: i.id,
          vaccine: i.vaccineCode?.text || i.vaccineCode?.coding?.[0]?.display,
          date: i.occurrenceDateTime,
          dose: i.protocolApplied?.[0]?.doseNumberPositiveInt,
          quantity: i.doseQuantity?.value,
          manufacturer: i.manufacturer?.display,
          lotNumber: i.lotNumber,
          status: i.status,
        })),
      },
      {
        title: "Documents",
        items: documents.map((d: any) => ({
          id: d.id,
          title: d.content?.[0]?.attachment?.title,
          contentType: d.content?.[0]?.attachment?.contentType,
          created: d.content?.[0]?.attachment?.creation,
          status: d.status,
          data: d?.content?.[0]?.attachment?.data,
        })),
      },
      {
        title: "Practitioners",
        items: practitioners.map((p: any) => ({
          id: p.id,
          name: p.name?.[0]?.text,
        })),
      },
    ].filter((section) => section.items.length > 0),
  };
}
const Sym_immunization_abdm_seg = (props: IProps) => {
  const sampleData = props?.aData;
  const data = transformImmunizationBundle(sampleData);
  console.log("transformImmunizationBundle--", data);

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
            {data?.sections?.map((section, sIndex) => (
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
                  {section?.title === "Immunizations" ? (
                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {section?.items?.map(
                        (x: {
                          vaccine: string;
                          lotNumber: string;
                          quantity: string;
                          dose: string;
                        }) => (
                          <Grid sm={12} key={x?.vaccine}>
                            <Typography level="body-xs">
                              <Typography level="title-sm">
                                {" "}
                                Vaccine :{" "}
                              </Typography>
                              {x?.vaccine}
                            </Typography>
                            <Typography level="body-xs">
                              <Typography level="title-sm">
                                Lot Number :{" "}
                              </Typography>
                              {x?.lotNumber}
                            </Typography>
                            <Typography level="body-xs">
                              <Typography level="title-sm">Dose : </Typography>
                              {x?.dose}
                            </Typography>
                            <Typography level="body-xs">
                              <Typography level="title-sm">
                                Quantity :{" "}
                              </Typography>
                              {x?.quantity}
                            </Typography>
                          </Grid>
                        ),
                      )}
                    </AccordionDetails>
                  ) : section?.title === "Documents" ? (
                    <AccordionDetails>
                      <Grid
                        xs={12}
                        container
                        sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                        display={"flex"}
                        justifyContent={"center"}
                      >
                        {section?.items?.map(
                          (
                            x: {
                              name: string;
                              title: string;
                              contentType: string;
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
                                    `${x?.title}${x?.contentType}`,
                                  )
                                }
                              >
                                <Typography
                                  level="body-xs"
                                  sx={{ color: "#0000EE " }}
                                >
                                  {`${i + 1}.) ${x?.title ?? ""}
                                  ${x?.contentType ?? ""}`}
                                </Typography>
                              </Link>
                            </Grid>
                          ),
                        )}
                      </Grid>
                    </AccordionDetails>
                  ) : section?.title === "Practitioners" ? (
                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {section?.items?.map(
                        (x: {
                          name: string;
                          title: string;
                          contentType: string;
                        }) => (
                          <Typography level="body-xs" key={x?.name}>
                            {x?.name ?? ""}
                          </Typography>
                        ),
                      )}
                    </AccordionDetails>
                  ) : (
                    <AccordionDetails sx={{ justifyContent: "center" }}>
                      {section?.items?.map(
                        (x: {
                          name: string;
                          title: string;
                          contentType: string;
                        }) => (
                          <Typography level="body-xs" key={x?.name}>
                            {x?.name ?? ""}
                            {x?.title ?? ""}
                            {x?.contentType ?? ""}
                          </Typography>
                        ),
                      )}
                    </AccordionDetails>
                  )}
                </Accordion>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
export default React.memo(Sym_immunization_abdm_seg);
Sym_immunization_abdm_seg.displayName = "Sym_immunization_abdm_seg";
