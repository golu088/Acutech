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
export function transformPrescriptionBundle(bundle: FhirBundle) {
  const entries = bundle?.entry || [];
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource?.resourceType === type)
      .map((e: any) => e.resource);
  const organization = getByType("Organization")[0];
  const composition = getByType("Composition")[0];
  const patient = getByType("Patient")[0];
  const encounter = getByType("Encounter")[0];
  const practitioner = getByType("Practitioner")[0];

  const medicationRequests = getByType("MedicationRequest").map((m: any) => ({
    id: m.id,
    medication:
      m.medicationCodeableConcept?.text ||
      m.medicationCodeableConcept?.coding?.[0]?.display,
    status: m.status,
    intent: m.intent,
    dosage: m.dosageInstruction?.map((d: any) => ({
      text: d.text,
      timing: d.timing?.repeat?.frequency
        ? `${d.timing.repeat.frequency} times / day`
        : undefined,
      route: d.route?.text,
    })),
  }));

  const documents = getByType("Binary").map((d: any) => ({
    id: d.id,
    title: "Medication",
    type: d?.contentType,
    created: d.content?.[0]?.attachment?.creation,
    data: d?.data,
  }));
  console.log("getByType--", getByType("Binary"));
  return {
    title: composition?.title ?? "Prescription Record",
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
    practitioner: practitioner && {
      id: practitioner.id,
      name: practitioner.name?.[0]?.text,
    },
    medications: medicationRequests,
    documents,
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
const Sym_prescription_abdm_seg = (props: IProps) => {
  const data = transformPrescriptionBundle(props?.aData);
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
  console.log("console---2", data);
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
            {data?.medications?.map((x) => (
              <Grid xs={12} key={x?.id}>
                <Accordion>
                  <AccordionSummary
                    sx={{
                      backgroundColor: "#ddecef",
                      borderRadius: "4px",
                      pl: 1,
                    }}
                  >
                    <FormLabelAT>{x?.medication}</FormLabelAT>
                  </AccordionSummary>
                  {x?.dosage?.map((y: { text?: string; timing?: string }) => (
                    <AccordionDetails
                      sx={{ justifyContent: "center" }}
                      key={y?.text}
                    >
                      <Typography level="body-xs">
                        {y?.text} {y?.timing}
                      </Typography>
                    </AccordionDetails>
                  ))}
                </Accordion>
              </Grid>
            ))}

            <Grid xs={12}>
              <Accordion>
                <AccordionSummary
                  sx={{
                    backgroundColor: "#ddecef",
                    borderRadius: "4px",
                    pl: 1,
                  }}
                >
                  <FormLabelAT>{"Practitioners"}</FormLabelAT>
                </AccordionSummary>

                <AccordionDetails sx={{ justifyContent: "center" }}>
                  <Typography level="body-xs">
                    {data?.practitioner?.name}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </Grid>
            {data?.documents?.length > 0 && (
              <Grid xs={12}>
                <Accordion>
                  <AccordionSummary
                    sx={{
                      backgroundColor: "#ddecef",
                      borderRadius: "4px",
                      pl: 1,
                    }}
                  >
                    <FormLabelAT>Documents</FormLabelAT>
                  </AccordionSummary>
                  <AccordionDetails>
                    {" "}
                    <Grid
                      container
                      sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                      display={"flex"}
                      justifyContent={"center"}
                      xs={12}
                    >
                      {data?.documents?.map(
                        (
                          x: {
                            type?: string;
                            title?: string;
                            data?: string;
                          },
                          i: number,
                        ) => (
                          <Grid
                            xs={6}
                            key={x?.type}
                            display={"flex"}
                            justifyContent={"center"}
                          >
                            <Link
                              onClick={() =>
                                downloadBase64(
                                  x?.data ?? "",
                                  `${x?.title} ${x?.type}`,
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
            )}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
export default React.memo(Sym_prescription_abdm_seg);
Sym_prescription_abdm_seg.displayName = "Sym_prescription_abdm_seg";
