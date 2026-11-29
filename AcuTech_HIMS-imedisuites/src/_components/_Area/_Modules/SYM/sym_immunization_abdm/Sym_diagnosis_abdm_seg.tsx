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
export function transformFhirToHierarchy(bundle: FhirBundle) {
  const entries = bundle.entry || [];
  const patientRef = bundle?.patient_visit_reference;
  const visitNo = bundle?.visit_no;
  const getResource = (type: string) =>
    entries
      .filter((e: any) => e.resource.resourceType === type)
      .map((e: any) => e.resource);

  const patient = getResource("Patient")[0];
  const encounter = getResource("Encounter")[0];
  const composition = getResource("Composition")[0];
  const organization = getResource("Organization")[0];
  const observations = getResource("Observation");
  const diagnosticReports = getResource("DiagnosticReport");
  const documents = getResource("DocumentReference");
  const practitioner = getResource("Practitioner");

  const observationMap = new Map(observations.map((o: any) => [o.id, o]));

  const diagnosticReportList = diagnosticReports.map((dr: any) => ({
    id: dr.id,
    category: dr.category?.[0]?.text,
    testName: dr.code?.text,
    status: dr.status,
    conclusion: dr.conclusion,
    observations: (dr.result || []).map((r: any) => {
      const obs = observationMap.get(r.reference.split("/")[1]);
      return {
        id: obs?.id,
        name: obs?.code?.text,
        label: obs?.valueCodeableConcept?.text,
        value: obs?.valueQuantity?.value
          ? `${obs.valueQuantity.value} ${obs.valueQuantity.unit}`
          : "",
      };
    }),
  }));

  return {
    document: {
      title: composition?.title,
      date: composition?.date,
      organization: organization,
      patient: {
        id: patient?.id,
        name: patient?.name?.[0]?.text,
        gender: patient?.gender,
        birthDate: patient?.birthDate,
      },
      encounter: {
        id: encounter?.id,
        status: encounter?.status,
        class: encounter?.class?.display,
        start: encounter?.period?.start,
      },
      diagnosticReports: diagnosticReportList,
      patientRef: patientRef,
      visitNo: visitNo,
      practitioner: practitioner?.map((p: any) => ({
        id: p.id,
        name: p.name?.[0]?.text,
      })),
      documents: documents.map((d: any) => ({
        id: d.id,
        title: d.content?.[0]?.attachment?.title,
        type: d.content?.[0]?.attachment?.contentType,
        data: d.content?.[0]?.attachment?.data,
      })),
    },
  };
}

const Sym_diagnosis_abdm_seg = (props: IProps) => {
  const data = transformFhirToHierarchy(props?.aData);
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
  console.log("hierarchyJson---", data);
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
              {data?.document?.title}
              {data?.document?.patientRef &&
                ` | Patient Ref No. : ${data?.document?.patientRef}`}
              {data?.document?.visitNo &&
                ` | Visit No. : ${data?.document?.visitNo}`}
              {data?.document?.date &&
                ` | Visit Date : ${new Date(
                  data?.document?.date,
                ).toLocaleDateString("en-GB")}`}
            </FormLabelAT>
          </Grid>
          <Grid xs={12}>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Organization :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {data?.document?.organization?.name}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Patient Name :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {data?.document?.patient?.name}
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
                {data?.document?.patient?.gender}
              </Typography>
            </Typography>
            <Typography level="title-sm" sx={{ fontWeight: "600" }}>
              Visit Date :{" "}
              <Typography sx={{ fontWeight: "500" }}>
                {new Date(data?.document?.date).toLocaleDateString("en-GB")}
              </Typography>
            </Typography>
          </Grid>

          <Grid xs={12} container sx={containerSpacing2CSS}>
            {data?.document?.diagnosticReports?.map((section, sIndex) => (
              <Grid xs={12} key={section?.id}>
                <Accordion>
                  <AccordionSummary
                    sx={{
                      backgroundColor: "#ddecef",
                      borderRadius: "4px",
                      pl: 1,
                    }}
                  >
                    <FormLabelAT>{section?.testName}</FormLabelAT>
                  </AccordionSummary>

                  <AccordionDetails sx={{ justifyContent: "center" }}>
                    <Typography level="body-xs">
                      {" "}
                      {section?.conclusion ?? ""}
                    </Typography>
                    {section?.observations?.map(
                      (x: { name: string; label: string; value: string }) =>
                        x?.name &&
                        x?.value && (
                          <Typography
                            key={x?.name}
                            level="body-xs"
                            sx={{ fontWeight: "500", color: "black" }}
                          >
                            {" "}
                            {x?.name ?? ""}
                            <Typography
                              level="body-xs"
                              sx={{ color: "black", fontWeight: "400" }}
                            >
                              : {x?.value ?? ""}
                            </Typography>
                          </Typography>
                        ),
                    )}
                  </AccordionDetails>
                </Accordion>
              </Grid>
            ))}
            {data?.document?.documents?.length > 0 && (
              <Grid xs={12}>
                <Accordion>
                  <AccordionSummary
                    sx={{
                      backgroundColor: "#ddecef",
                      borderRadius: "4px",
                      pl: 1,
                    }}
                  >
                    <FormLabelAT>{"Documents"}</FormLabelAT>
                  </AccordionSummary>

                  <AccordionDetails>
                    <Grid
                      xs={12}
                      container
                      sx={{ ...containerSpacing2CSS, paddingTop: "6px" }}
                      display={"flex"}
                      justifyContent={"center"}
                    >
                      {data?.document?.documents?.map((x, i) => (
                        <Grid
                          xs={6}
                          key={x?.title}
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
                              key={x?.title}
                              sx={{ color: "#0000EE " }}
                            >
                              {`${i + 1}.) ${x?.title}
                            ${x?.type}`}
                            </Typography>
                          </Link>
                        </Grid>
                      ))}
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Grid>
            )}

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
                  {data?.document?.practitioner?.map((y: { name: string }) => (
                    <Typography level="body-xs" key={y?.name}>
                      {y?.name}
                    </Typography>
                  ))}
                </AccordionDetails>
              </Accordion>
            </Grid>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};
export default React.memo(Sym_diagnosis_abdm_seg);
Sym_diagnosis_abdm_seg.displayName = "Sym_diagnosis_abdm_seg";
