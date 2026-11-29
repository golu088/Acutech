import * as React from "react";
import { Box, Chip, Divider, Grid, Sheet, Stack, Typography } from "@mui/joy";
import {
  IComplaint,
  IDiagnosis,
  IDocumentUpload,
  IInvestigationPrescribed,
  ILabelList,
  ILabels,
  IOcularDetails,
  IOralDetails,
  IOralHabit,
  IPatientPrecaution,
  IPrescHistoryList,
  IPrescriptionDetails,
  IPrescriptionHistory,
  IServicePrescribed,
} from "./IEmr_patient_prescription_history";
import { useQuery } from "@tanstack/react-query";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SxProps } from "@mui/joy/styles/types";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { IUserInputMethod } from "./IEPrescriptionInputBox";
import Emr_history_service_item_list_sgm from "./emr_history_service_item_list_sgm";
import Emr_history_doc_file_item_list_sgm from "./emr_history_doc_file_item_list_sgm";
import { format } from "date-fns";
import { GlobalDateFormat } from "@acutech_utils/appConstants";
import { colorTealCss } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Emr_history_medication_item_list_sgm from "../common/medication/emr_history_medication_item_list_sgm";
import { IMedicationList } from "../common/medication/iemr_medication_segment";
import { GetPrescriptionHistoryAgainstRefEP } from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
const labelSize = "94px";

const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "10px",
          order: order,
          gap: "10px",
        }}
      >
        <Typography
          sx={{
            fontSize: "13px",
            fontWeight: "bold",
            alignSelf: "left",
            minWidth: labelSize,
            paddingTop: "4px",
            ...sxLabel,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{ minWidth: "10px", fontWeight: "bold", alignSelf: "left" }}
        >
          :
        </Typography>
        <Typography
          component="div"
          sx={{
            ...sxValue,
            width: "100%",
            fontSize: "13px",
            fontWeight: "500",
            paddingTop: "4px",
            alignSelf: "left",
          }}
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

const CustomBox = React.memo(
  ({
    label,
    data,
    mode,
    sxLabel,
  }: {
    label: string;
    data: string;
    mode: IUserInputMethod;
    sxLabel?: SxProps;
  }) => {
    return (
      <React.Fragment>
        {data && data !== "" && (
          <React.Fragment>
            {mode === IUserInputMethod.AUTOCOMPLETE ? (
              <Stack
                direction={"row"}
                sx={{
                  marginLeft: "10px",
                  gap: "10px",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: "bold",
                    alignSelf: "center",
                    minWidth: "94px",
                  }}
                >
                  {label}
                </Typography>
                <Typography
                  sx={{
                    minWidth: "10px",
                    fontWeight: "bold",
                    alignSelf: "center",
                  }}
                >
                  :
                </Typography>

                <Stack
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    flexWrap: "wrap",
                    gap: "10px",
                  }}
                >
                  {data &&
                    data !== "" &&
                    JSON.parse((data as string) ?? "")?.map(
                      (x: IMetaData, i: number) => (
                        <Chip
                          key={x?.metadata_id ?? x?.item_id ?? i}
                          size="sm"
                          sx={{
                            padding: "0px 12px",
                          }}
                        >
                          {x?.metadata}
                        </Chip>
                      )
                    )}
                </Stack>
              </Stack>
            ) : (
              <CustomTypography
                label={label}
                value={data ?? ""}
                sxLabel={sxLabel}
              ></CustomTypography>
            )}
          </React.Fragment>
        )}
      </React.Fragment>
    );
  }
);

const CustomOralExamBox = React.memo(
  ({ data, labels }: { data: IOralDetails; labels: ILabels }) => {
    const upperMisingTeeth = data?.upper_missing_teeths?.oral_examination
      ?.toString()
      .split(",");
    const lowerMisingTeeth = data?.lower_missing_teeths?.oral_examination
      ?.toString()
      .split(",");

    const upperCariesTeeth = data?.upper_caries_teeths?.oral_examination
      ?.toString()
      .split(",");
    const lowerCariesTeeth = data?.lower_caries_teeths?.oral_examination
      ?.toString()
      .split(",");

    const upperAttrTeeth = data?.upper_attrition_teeths?.oral_examination
      ?.toString()
      .split(",");
    const lowerAttrTeeth = data?.lower_attrition_teeths?.oral_examination
      ?.toString()
      .split(",");

    console.log("upperMisingTeeth-", data, lowerMisingTeeth);

    return (
      <Grid container spacing={3}>
        <Grid xs={12}>
          <Divider></Divider>
        </Grid>

        {((upperMisingTeeth && upperMisingTeeth[0]) ||
          (lowerMisingTeeth && lowerMisingTeeth[0])) && (
          <Grid
            xs={12}
            sm={6}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Stack
              direction={"column"}
              sx={{
                marginLeft: "10px",
                gap: "10px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  alignSelf: "center",
                  minWidth: "94px",
                }}
              >
                {labels?.missingTeethUpperLbl}
              </Typography>

              <Stack direction={"column"} gap={"7px"}>
                {upperMisingTeeth && upperMisingTeeth[0] && (
                  <Stack direction={"row"}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: "bold",
                        alignSelf: "center",
                        minWidth: "20px",
                      }}
                    >
                      {"U : "}
                    </Typography>
                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: "5px",
                      }}
                    >
                      {upperMisingTeeth &&
                        upperMisingTeeth?.map((x: string, index: number) => {
                          return <Chip key={index}>{x}</Chip>;
                        })}
                    </Stack>
                  </Stack>
                )}

                {lowerMisingTeeth && lowerMisingTeeth[0] && (
                  <Stack direction={"row"}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        fontWeight: "bold",
                        alignSelf: "center",
                        minWidth: "20px",
                      }}
                    >
                      {"L : "}
                    </Typography>
                    <Stack
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        flexWrap: "wrap",
                        gap: "5px",
                      }}
                    >
                      {lowerMisingTeeth &&
                        lowerMisingTeeth?.map((x: string, index: number) => {
                          return <Chip key={index}>{x}</Chip>;
                        })}
                    </Stack>
                  </Stack>
                )}
              </Stack>
            </Stack>
          </Grid>
        )}

        {((upperCariesTeeth && upperCariesTeeth[0]) ||
          (lowerCariesTeeth && lowerCariesTeeth[0])) && (
          <Grid
            xs={12}
            sm={6}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Stack
              direction={"column"}
              sx={{
                marginLeft: "10px",
                gap: "10px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  alignSelf: "center",
                  minWidth: "94px",
                }}
              >
                {labels?.missingTeethUpperLbl}
              </Typography>

              <Stack direction={"column"} gap={"7px"}>
                <Stack direction={"row"}>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      alignSelf: "center",
                      minWidth: "20px",
                    }}
                  >
                    {"U : "}
                  </Typography>
                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: "5px",
                    }}
                  >
                    {upperCariesTeeth &&
                      upperCariesTeeth?.map((x: string, index: number) => {
                        return <Chip key={index}>{x}</Chip>;
                      })}
                  </Stack>
                </Stack>

                <Stack direction={"row"}>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      alignSelf: "center",
                      minWidth: "20px",
                    }}
                  >
                    {"L : "}
                  </Typography>
                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: "5px",
                    }}
                  >
                    {lowerCariesTeeth &&
                      lowerCariesTeeth?.map((x: string, index: number) => {
                        return <Chip key={index}>{x}</Chip>;
                      })}
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        )}

        {((upperAttrTeeth && upperAttrTeeth[0]) ||
          (lowerAttrTeeth && lowerAttrTeeth[0])) && (
          <Grid
            xs={12}
            sm={6}
            md={4}
            sx={{
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Stack
              direction={"column"}
              sx={{
                marginLeft: "10px",
                gap: "10px",
              }}
            >
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: "bold",
                  alignSelf: "center",
                  minWidth: "94px",
                }}
              >
                {labels?.attritionLbl}
              </Typography>

              <Stack direction={"column"} gap={"7px"}>
                <Stack direction={"row"}>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      alignSelf: "center",
                      minWidth: "20px",
                    }}
                  >
                    {"U : "}
                  </Typography>
                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: "5px",
                    }}
                  >
                    {upperAttrTeeth &&
                      upperAttrTeeth?.map((x: string, index: number) => {
                        return <Chip key={index}>{x}</Chip>;
                      })}
                  </Stack>
                </Stack>

                <Stack direction={"row"}>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      fontWeight: "bold",
                      alignSelf: "center",
                      minWidth: "20px",
                    }}
                  >
                    {"L : "}
                  </Typography>
                  <Stack
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                      gap: "5px",
                    }}
                  >
                    {lowerAttrTeeth &&
                      lowerAttrTeeth?.map((x: string, index: number) => {
                        return <Chip key={index}>{x}</Chip>;
                      })}
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          </Grid>
        )}

        {data?.stain_calculas?.oral_examination &&
          data?.stain_calculas?.oral_examination !== "" && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              <CustomBox
                label={labels?.stainCalculasLbl}
                data={
                  data?.stain_calculas?.oral_examination?.replaceAll(
                    "_",
                    " "
                  ) as string
                }
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}

        {data?.mobility?.oral_examination &&
          data?.mobility?.oral_examination !== "" && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              <CustomBox
                sxLabel={{
                  minWidth: "55px",
                }}
                label={labels?.mobilityLbl}
                data={
                  data?.mobility?.oral_examination?.replaceAll(
                    "_",
                    " "
                  ) as string
                }
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}

        {data?.attrition?.oral_examination &&
          data?.attrition?.oral_examination !== "" && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              <CustomBox
                sxLabel={{
                  minWidth: "55px",
                }}
                label={labels?.attritionLbl}
                data={
                  data?.attrition?.oral_examination?.replaceAll(
                    "_",
                    " "
                  ) as string
                }
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}
      </Grid>
    );
  }
);

const FollowUpDetails = React.memo(
  ({ data, labels }: { data: IPrescriptionDetails; labels: ILabels }) => {
    console.log("IPrescriptionDetails-data", data);

    const foloowUpDate =
      data?.Follow_Up_date && data?.Follow_Up_date !== ""
        ? format(
            new Date(data?.Follow_Up_date as string) as Date,
            GlobalDateFormat()
          )
        : "";

    return (
      <Box>
        <Grid container spacing={2} xs={12}>
          {data?.referral_department_name &&
            data?.referral_department_name !== "" && (
              <Grid xs={12} sm={6} md={4}>
                <CustomBox
                  sxLabel={{
                    minWidth: "158px",
                  }}
                  label={labels?.referralDeptLbl}
                  data={data?.referral_department_name as string}
                  mode={IUserInputMethod.TRIBUTE}
                ></CustomBox>
              </Grid>
            )}

          {data?.referral_doctor_name && data?.referral_doctor_name !== "" && (
            <Grid xs={12} sm={6} md={4}>
              <CustomBox
                sxLabel={{
                  minWidth: "124px",
                }}
                label={labels?.referralDoctorLbl}
                data={data?.referral_doctor_name as string}
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}

          {data?.referral_notes && data?.referral_notes !== "" && (
            <Grid xs={12} sm={6} md={4}>
              <CustomBox
                sxLabel={{
                  minWidth: "117px",
                }}
                label={labels?.referralNotesLbl}
                data={data?.referral_notes as string}
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}

          {(data?.Follow_Up_value && data?.Follow_Up_value !== 0) ||
            (data?.Follow_Up_unit && data?.Follow_Up_unit !== "" && (
              <Grid xs={12} sm={6} md={4}>
                <CustomBox
                  sxLabel={{
                    minWidth: "70px",
                  }}
                  label={labels?.followUpLbl?.replaceAll(":", "")}
                  data={`${data?.Follow_Up_value ??
                    ""} ${data?.Follow_Up_unit ?? ""}`}
                  mode={IUserInputMethod.TRIBUTE}
                ></CustomBox>
              </Grid>
            ))}

          {foloowUpDate && foloowUpDate !== "" && (
            <Grid xs={12} sm={6} md={4}>
              <CustomBox
                label={"Follow Up Date"}
                sxLabel={{
                  minWidth: "110px",
                }}
                data={`${foloowUpDate ?? ""}`}
                mode={IUserInputMethod.TRIBUTE}
              ></CustomBox>
            </Grid>
          )}
        </Grid>
      </Box>
    );
  }
);

const CustomSheet = React.memo(
  ({ children, title }: { children: React.ReactNode; title: string }) => {
    return (
      <Sheet
        variant="outlined"
        color="neutral"
        sx={{ p: 1, borderRadius: "8px" }}
      >
        <Box>
          <Stack direction={"column"} spacing={0.5}>
            <FormLabelAT sx={colorTealCss}>{title}</FormLabelAT>
            <Divider></Divider>
          </Stack>
          {children}
        </Box>
      </Sheet>
    );
  }
);

const CustomTitleTypo = React.memo(
  ({ label, value }: { label: string; value: string }) => {
    return (
      <Box>
        <FormLabelAT sx={colorTealCss}>{label}</FormLabelAT>
        <FormLabelAT>{value}</FormLabelAT>
      </Box>
    );
  }
);

const CustomTitle = React.memo(
  ({ prescriptionDetails }: { prescriptionDetails: IPrescriptionDetails }) => {
    return (
      <Grid container xs={12} sx={{ width: "100%" }}>
        {prescriptionDetails?.history_date &&
          prescriptionDetails?.history_date != "" && (
            <Grid xs={6} md={1.5}>
              <CustomTitleTypo
                label="History Date"
                value={
                  prescriptionDetails?.history_date &&
                  prescriptionDetails?.history_date != ""
                    ? format(
                        new Date(prescriptionDetails?.history_date as string),
                        GlobalDateFormat()
                      )
                    : ""
                }
              ></CustomTitleTypo>
            </Grid>
          )}

        {prescriptionDetails?.referred_by_department_name &&
          prescriptionDetails?.referred_by_department_name !== "" && (
            <Grid xs={6} md={2.5}>
              <CustomTitleTypo
                label="Department Name"
                value={prescriptionDetails?.referred_by_department_name ?? ""}
              ></CustomTitleTypo>
            </Grid>
          )}

        {prescriptionDetails?.treatment_by &&
          prescriptionDetails?.treatment_by !== "" && (
            <Grid xs={6} md={2.5}>
              <CustomTitleTypo
                label="Treatment By"
                value={prescriptionDetails?.treatment_by ?? ""}
              ></CustomTitleTypo>
            </Grid>
          )}

        {prescriptionDetails?.booking_number &&
          prescriptionDetails?.booking_number !== "" && (
            <Grid xs={6} md={2.5}>
              <CustomTitleTypo
                label="Booking No."
                value={prescriptionDetails?.booking_number ?? ""}
              ></CustomTitleTypo>
            </Grid>
          )}

        {prescriptionDetails?.prescription_number &&
          prescriptionDetails?.prescription_number !== "" && (
            <Grid xs={6} md={2.5}>
              <CustomTitleTypo
                label="Prescription No."
                value={prescriptionDetails?.prescription_number ?? ""}
              ></CustomTitleTypo>
            </Grid>
          )}
      </Grid>
    );
  }
);

const Emr_patient_prescription_history = ({
  historyList,
  prescription_detail_id,
}: {
  historyList: IPrescriptionHistory;
  prescription_detail_id?: number;
}) => {

  const labels = React.useMemo(() => {
    const labelList = historyList?.label_list || [];

    const findLabel = (id: string) =>
      labelList.find((x) => x?.internal_control_id === id)?.display_name_1 ||
      "";

    const findLabelSeq = (id: string) =>
      labelList.find((x) => x?.internal_control_id === id)?.sequence_no || 0;

    return {
      complainHeaderLbl: findLabel("tba_eprescription_complain"),
      investigationHeaderLbl: findLabel("tba_eprescription_investigation"),
      followUpHeaderLbl: findLabel("tba_eprescription_follow_up"),
      treatmentLbl: findLabel("lib_eprescription_management_plan"),
      diagnosisLbl: findLabel("lib_eprescription_diagnosis"),
      followUpLbl: findLabel("lib_eprescription_follow_up"),
      investigationLbl: findLabel("lib_eprescription_investigation"),
      complainLbl: findLabel("lib_eprescription_complain"),
      referralDeptLbl: findLabel("ddl_referral_department_id"),
      referralDoctorLbl: findLabel("ddl_referral_doctor_id"),
      referralNotesLbl: findLabel("txt_referral_notes"),
      procedureServiceLbl: findLabel("tab_procedure_service"),
      documentFileLbl: findLabel("tab_document_file"),
      oralExamLbl: findLabel("tab_oral_examnation"),
      dentalHistoryLbl: findLabel("lib_dental_history"),
      oralHabitLbl: findLabel("atc_oral_habit"),
      missingTeethUpperLbl: findLabel("txt_missing_teeth_upper"),
      missingTeethLowerLbl: findLabel("txt_missing_teeth_lower"),
      dentalCariesUpperLbl: findLabel("txt_dental_caries_upper"),
      dentalCariesLowerLbl: findLabel("txt_dental_caries_lower"),
      stainCalculasLbl: findLabel("tgl_btn_stain_calculas_code"),
      mobilityLbl: findLabel("tgl_btn_mobility_code"),
      gingivalLbl: findLabel("tgl_btn_gingival_recession_code"),
      attritionLbl: findLabel("tgl_btn_attrition_code"),
      attritionTeethUpperLbl: findLabel("txt_attrition_teeth_upper"),
      attritionTeethLowerLbl: findLabel("txt_attrition_teeth_lower"),
      missingTeethDentalCariesLbl: findLabel("txt_missing_teeth_dental_caries"),
      medicineHeader: findLabel("tab_medication"),

      complainHeaderSeq: findLabelSeq("tba_eprescription_complain"),
      investigationHeaderSeq: findLabelSeq("tba_eprescription_investigation"),
      followUpHeaderSeq: findLabelSeq("tba_eprescription_follow_up"),
      medicineHeaderSeq: findLabelSeq("tab_medication"),
      procedureServiceSeq: findLabelSeq("tab_procedure_service"),
      documentFileSeq: findLabelSeq("tab_document_file"),
      oralExamSeq: findLabelSeq("tab_oral_examnation"),
    };
  }, [historyList?.label_list]);

  function hasAnyValue(obj: any) {
    return Object.values(obj).some((value) => value !== null);
  }

  const gridRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    if (prescription_detail_id) {
      const node = gridRefs.current[prescription_detail_id];
      if (node) {
        node?.focus();
      }
    }
  }, [prescription_detail_id]);

  return (
    <Grid container spacing={2}>
      {historyList &&
        historyList?.history_list?.map((x: IPrescHistoryList) => {
          const prescriptionDetails = x?.json_prescription_details as IPrescriptionDetails;
          const complaint = x?.json_complaint as IComplaint;
          const diagnosis = x?.json_diagnosis as IDiagnosis;
          const precaution = x?.json_patient_precaution as IPatientPrecaution;
          const oralExamObj = x?.patient_oral_details as IOralDetails;

          const oralHabitListList: IMetaData[] =
            oralExamObj &&
            ((oralExamObj?.patient_habit as IOralHabit[])?.map(
              (x: IOralHabit) => {
                const res: IMetaData = {
                  item_id: x.patient_habit_history_id,
                  metadata: x?.habit_name,
                };
                return res;
              }
            ) as IMetaData[]);

          const investigation = x?.json_investigation_prescribed as IInvestigationPrescribed;
          const investigationList: IMetaData[] =
            investigation &&
            (investigation?.investigations?.map(
              (x: { item_id: number; item_name: string }) => {
                const res: IMetaData = {
                  item_id: x.item_id,
                  metadata: x?.item_name,
                };
                return res;
              }
            ) as IMetaData[]);

          const procedureList: IServicePrescribed[] = x?.json_service_prescribed as IServicePrescribed[];
          const documentList: IDocumentUpload[] = x?.json_documents as IDocumentUpload[];
          const medicineList = x.json_medication_prescribed;

          const data = prescriptionDetails;

          return (
            <Grid xs={12} key={x?.prescription_detail_id} tabIndex={-1}>
              <Box
                tabIndex={-1}
                ref={(el: HTMLDivElement | null) => {
                  gridRefs.current[x?.prescription_detail_id ?? 0] = el;
                }}
                sx={{
                  "&:focus": {
                    border: "2px solid #007475",
                    padding: 0.5,
                    outline: "none",
                    borderRadius: "8px",
                  },
                }}
              >
                <LayoutSet2
                  title={null}
                  toolbar={
                    <CustomTitle
                      prescriptionDetails={prescriptionDetails}
                    ></CustomTitle>
                  }
                  toolbarSx={{
                    flexGrow: 1,
                  }}
                  expanded={
                    x?.prescription_detail_id === prescription_detail_id
                  }
                >
                  <Grid container spacing={1.5}>
                    {(complaint?.complaint_detail ||
                      diagnosis?.doctor_note ||
                      precaution?.Precaution) && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.complainHeaderSeq,
                        }}
                      >
                        <CustomSheet title={labels?.complainHeaderLbl}>
                          <Grid container spacing={1}>
                            {complaint &&
                              complaint?.complaint_detail &&
                              complaint?.complaint_detail !== "" && (
                                <Grid xs={12}>
                                  <CustomBox
                                    label={labels?.complainLbl}
                                    data={complaint?.complaint_detail}
                                    mode={
                                      IUserInputMethod[
                                        complaint?.entry_mode as "TRIBUTE"
                                      ]
                                    }
                                  ></CustomBox>
                                </Grid>
                              )}

                            {diagnosis &&
                              diagnosis?.doctor_note &&
                              diagnosis?.doctor_note !== "" && (
                                <React.Fragment>
                                  <Grid
                                    xs={12}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Divider
                                      sx={{
                                        marginLeft: "16px",
                                        marginRight: "16px",
                                        width: "50%",
                                      }}
                                    ></Divider>
                                  </Grid>

                                  <Grid xs={12}>
                                    <CustomBox
                                      label={labels?.diagnosisLbl}
                                      data={diagnosis?.doctor_note}
                                      mode={
                                        IUserInputMethod[
                                          diagnosis?.entry_mode as "TRIBUTE"
                                        ]
                                      }
                                    ></CustomBox>
                                  </Grid>
                                </React.Fragment>
                              )}

                            {precaution &&
                              precaution?.Precaution &&
                              precaution?.Precaution !== "" && (
                                <React.Fragment>
                                  <Grid
                                    xs={12}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Divider
                                      sx={{
                                        marginLeft: "16px",
                                        marginRight: "16px",
                                        width: "50%",
                                      }}
                                    ></Divider>
                                  </Grid>
                                  <Grid xs={12}>
                                    <CustomBox
                                      label={labels?.treatmentLbl}
                                      data={precaution?.Precaution}
                                      mode={
                                        IUserInputMethod[
                                          precaution?.entry_mode as "TRIBUTE"
                                        ]
                                      }
                                    ></CustomBox>
                                  </Grid>
                                </React.Fragment>
                              )}
                          </Grid>
                        </CustomSheet>
                      </Grid>
                    )}

                    {(prescriptionDetails?.Additional_info_field5_data ||
                      oralHabitListList ||
                      hasAnyValue(oralExamObj)) && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.oralExamSeq,
                        }}
                      >
                        <CustomSheet title={labels?.oralExamLbl}>
                          <Grid container spacing={1}>
                            {prescriptionDetails?.Additional_info_field5_data &&
                              prescriptionDetails?.Additional_info_field5_data !==
                                "" && (
                                <Grid xs={12}>
                                  <CustomBox
                                    label={labels?.dentalHistoryLbl}
                                    data={
                                      prescriptionDetails?.Additional_info_field5_data
                                    }
                                    mode={IUserInputMethod.TRIBUTE}
                                  ></CustomBox>
                                </Grid>
                              )}

                            {oralHabitListList && oralHabitListList[0] && (
                              <React.Fragment>
                                <Grid
                                  xs={12}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                  }}
                                >
                                  <Divider
                                    sx={{
                                      marginLeft: "16px",
                                      marginRight: "16px",
                                      width: "50%",
                                    }}
                                  ></Divider>
                                </Grid>

                                <Grid xs={12}>
                                  <CustomBox
                                    label={labels?.oralHabitLbl}
                                    data={JSON.stringify(oralHabitListList)}
                                    mode={IUserInputMethod.AUTOCOMPLETE}
                                  ></CustomBox>
                                </Grid>
                              </React.Fragment>
                            )}

                            {oralExamObj && (
                              <Grid xs={12} mt={"10px"}>
                                <CustomOralExamBox
                                  data={oralExamObj}
                                  labels={labels}
                                ></CustomOralExamBox>
                              </Grid>
                            )}
                          </Grid>
                        </CustomSheet>
                      </Grid>
                    )}

                    {medicineList && medicineList[0] && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.medicineHeaderSeq,
                        }}
                      >
                        <CustomSheet
                          title={
                            labels?.medicineHeader &&
                            labels?.medicineHeader !== ""
                              ? labels?.medicineHeader
                              : "Medication"
                          }
                        >
                          {medicineList && medicineList[0] && (
                            <Box paddingTop={1}>
                              <Emr_history_medication_item_list_sgm
                                defaultData={medicineList as IMedicationList[]}
                              ></Emr_history_medication_item_list_sgm>
                            </Box>
                          )}
                        </CustomSheet>
                      </Grid>
                    )}

                    {investigationList && investigationList[0] && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.investigationHeaderSeq,
                        }}
                      >
                        <CustomSheet title={labels?.investigationHeaderLbl}>
                          {investigationList && investigationList[0] && (
                            <Box paddingTop={1}>
                              <CustomBox
                                label={labels?.investigationLbl}
                                data={JSON.stringify(investigationList)}
                                mode={IUserInputMethod.AUTOCOMPLETE}
                              ></CustomBox>
                            </Box>
                          )}
                        </CustomSheet>
                      </Grid>
                    )}

                    {procedureList && procedureList?.length > 0 && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.procedureServiceSeq,
                        }}
                      >
                        <CustomSheet title={labels?.procedureServiceLbl}>
                          <Stack paddingTop={1}>
                            <Emr_history_service_item_list_sgm
                              itemList={procedureList}
                            ></Emr_history_service_item_list_sgm>
                          </Stack>
                        </CustomSheet>
                      </Grid>
                    )}

                    {documentList && documentList?.length > 0 && (
                      <Grid
                        xs={12}
                        sx={{
                          order: labels?.documentFileSeq,
                        }}
                      >
                        <CustomSheet title={labels?.documentFileLbl}>
                          <Box paddingTop={1}>
                            <Emr_history_doc_file_item_list_sgm
                              itemList={documentList}
                            ></Emr_history_doc_file_item_list_sgm>
                          </Box>
                        </CustomSheet>
                      </Grid>
                    )}

                    {(data?.prescription_date &&
                      data?.prescription_date !== "") ||
                      (data?.Follow_Up_value && data?.Follow_Up_value !== 0) ||
                      (data?.Follow_Up_unit && data?.Follow_Up_unit !== "") ||
                      (data?.referral_notes && data?.referral_notes !== "") ||
                      (data?.referral_doctor_name &&
                        data?.referral_doctor_name !== "") ||
                      (data?.referral_department_name &&
                        data?.referral_department_name !== "" && (
                          <Grid
                            xs={12}
                            sx={{
                              order: labels?.followUpHeaderSeq,
                            }}
                          >
                            <CustomSheet title={labels?.followUpHeaderLbl}>
                              <Box>
                                <FollowUpDetails
                                  labels={labels}
                                  data={prescriptionDetails}
                                ></FollowUpDetails>
                              </Box>
                            </CustomSheet>
                          </Grid>
                        ))}
                  </Grid>
                </LayoutSet2>
              </Box>
            </Grid>
          );
        })}
    </Grid>
  );
};

export default React.memo(Emr_patient_prescription_history);
Emr_patient_prescription_history.displayName =
  "Emr_patient_prescription_history";

CustomTypography.displayName = "CustomTypography";
CustomBox.displayName = "CustomBox";
CustomOralExamBox.displayName = "CustomOralExamBox";
FollowUpDetails.displayName = "FollowUpDetails";
CustomSheet.displayName = "CustomSheet";
CustomTitleTypo.displayName = "CustomTitleTypo";
CustomTitle.displayName = "CustomTitle";
