import {
  Grid,
  Button,
  Box,
  Stack,
  Typography,
  List,
  ListItemButton,
} from "@mui/joy";

import React, { useCallback } from "react";
import { toast } from "react-toastify";
import { IUserInputMethod } from "../Eprescription/IEPrescriptionInputBox";
import SaveIcon from "@mui/icons-material/Save";
import Emr_DiseaseEntryBox, { IDiseaseItem } from "../Emr_diseaseEntryBox";
import Emr_PersonalHistoryBox, {
  IHabitDetails,
} from "../Emr_PersonalHistoryBox";
import { GetMetaDataEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/EMR_MetadataWEB";
import { GetVisitDateAgainstPatientEP } from "@acutech_WEP_FORMS/FDS/fds_doctor_appointmentWEB/fds_doctor_appointmentWEB";
import {
  GetFamilyHistoryEP,
  GetSelectedDiseaseEP,
  GetSeletedMedicalHistoryEP,
  SaveMedicalHistoryEP,
} from "@acutech_WEP_FORMS/EMR/emr_prescriptionWEB/emr_prescriptionWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
import {
  useQuery,
  QueryClientProvider,
  QueryClient,
} from "@tanstack/react-query";
import { IVitalList } from "../emr_patient_investigations/InvestigationListBox";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import {
  GetDiseaseDetailEP,
  GetDiseaseListEP,
} from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import {
  IEprescriptionPatientDisease,
  IPatientDisease,
} from "../Eprescription/IEprescription";
import { v4 as uuidv4 } from "uuid";
import Emr_familyHistoryBoxNew from "./Emr_familyHistoryBoxNew";

interface IProps {
  handleClose?: (isRefresh: boolean) => void;
  selectedPatientId?: number;
  selectedBookingId?: number;
  selectedBooking?: any;
  selectedDoctorId?: number;
  selectedAppointmentDate?: Date;
  selectedPrescriptionDetailId?: number;
  vhandleOnSearchClick: () => void;
}

interface IJsonMedicalHistory {
  entry_mode?: string;
  Past_medical_history?: string;
  Remarks?: string;
  booking_id?: number;
  history_as_on?: Date;
  installation_id?: number;
  patient_history_id?: number;
  status?: string | number;
  mode?: string;
}

interface IJsonFamilyHistory {
  entry_mode?: string | IUserInputMethod;
  mode?: string | IUserInputMethod;
  Past_family_history?: string | IMetaData[];
  Remarks?: string;
  booking_id?: number;
  history_as_on?: Date;
  installation_id?: number;
  patient_family_history_id?: number;
}
interface IJsonPatientDisease {
  entry_mode?: string | IUserInputMethod;
  mode?: string | IUserInputMethod;
  patient_disease_history?: string | [];
  disease_entry_date?: Date;
  installation_id?: number;
  patient_disease_id?: number;
}

interface IJsonFamilyHistory2 {
  entry_mode?: string | IUserInputMethod;
  mode?: string | IUserInputMethod;
  past_family_history?: string;
  Remarks?: string;
  booking_id?: number;
  history_as_on?: Date;
  installation_id?: number;
  patient_family_history_id?: number;
}

interface IPrescriptionInputBox {
  For: string;
  mode: string;
  value: any;
}

interface IDiseaseRef {
  submitData(): Promise<IDiseaseItem[]>;
  reset: () => void;
}
 interface IHistoryDetails {
  is_validated: boolean;
  data?: any[];
}

interface IHabitRef {
  submitData(): Promise<IHabitDetails[]>;
  reset: () => void;
}
interface IHistoryRef {
  getData(): Promise<IHistoryDetails>;
  reset: () => void;
}

const MedicalHistoryBox: React.FC<IProps> = ({
  handleClose,
  selectedPatientId,
  selectedBookingId,
  selectedBooking,
  selectedDoctorId,
  selectedAppointmentDate,
  selectedPrescriptionDetailId,
  vhandleOnSearchClick,
}) => {
  const queryClient = new QueryClient();

  const [refreshToken, setRefreshToken] = React.useState(uuidv4());

  const [
    json_patient_medical_history,
    setJson_patient_medical_history,
  ] = React.useState<IJsonMedicalHistory>({});
  const [
    json_patient_family_history,
    setJson_patient_family_history,
  ] = React.useState<IJsonFamilyHistory>({
    Past_family_history: " ",
  });
  const [json_patient_disease, setJson_patient_disease] = React.useState<
    IJsonPatientDisease
  >({
    patient_disease_history: " ",
  });
  const {
    isLoading: isMetaDataLoading,
    error: metaDataError,
    data: metaDataList,
    isFetching: isMetaDataFetching,
    isError: isMetaDataError,
  } = useQuery({
    queryKey: ["MetaDataMedHisUQH", refreshToken],
    queryFn: async () => {
      let res = await GetMetaDataEP("Disease", 5, 1);
      return (res?.data as []).slice(0, 1000);
    },
  });

  const [isLoading, setIsLoading] = React.useState(false);

  const [componentProperties, setcomponentProperties] = React.useState({
    selectedPatientId,
    selectedBookingId,
    selectedDoctorId,
    selectedAppointmentDate,
    selectedPrescriptionDetailId,
  });

  const diseaseRef = React.useRef<IDiseaseRef>(null);
  const habitRef = React.useRef<IHabitRef>(null);
  const historyRef = React.useRef<IHistoryRef>(null);


  React.useEffect(() => {
    const init = async () => {
      SeletedMedicalHistoryRefetch();
      familyHistoryRefetch();
    };

    const timer = setTimeout(() => {
      init();
    }, 150);

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, []);

  const { data: visitDate } = useQuery({
    queryKey: ["MedicalHistoryvisitDate", refreshToken],
    queryFn: async () => {
      return await GetVisitDateAgainstPatientEP(
        1,
        5,
        Number(selectedDoctorId),
        Number(selectedPatientId),
        ""
      );
    },
  });


    const {
      data: conditionList,
    } = useQuery({
      queryKey: ["vMetaDataList","CONDITION","MED_HIS"],
      queryFn: async () => {
        let res = await GetMetaDataEP("CONDITION", 5, 1);
        return res?.data as [];
      },
    });

  const {
    data: SeletedMedicalHistory,
    refetch: SeletedMedicalHistoryRefetch,
  } = useQuery({
    queryKey: [
      "MedicalHistorySeletedMedicalHistoryEP",
      componentProperties,
      refreshToken,
    ],
    queryFn: async () => {
      return await GetSeletedMedicalHistoryEP(
        1,
        5,
        Number(componentProperties.selectedBookingId),
        Number(componentProperties.selectedPatientId),
        Number(componentProperties.selectedPrescriptionDetailId ?? 0)
      );
    },
  });

  React.useEffect(() => {
    if (SeletedMedicalHistory) {
      let vTemp_json_medHistory: IJsonMedicalHistory[] =
        SeletedMedicalHistory.data;

      if (vTemp_json_medHistory && vTemp_json_medHistory[0]) {
        const temp_json_medHistory = vTemp_json_medHistory[0];

        setJson_patient_medical_history({
          ...json_patient_medical_history,
          mode: temp_json_medHistory.entry_mode as string,

          Past_medical_history:
            IUserInputMethod[
              temp_json_medHistory.entry_mode as "AUTOCOMPLETE"
            ] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_medHistory.Past_medical_history ?? "")
              : [{ metadata: temp_json_medHistory.Past_medical_history }],

          patient_history_id: temp_json_medHistory.patient_history_id,
          history_as_on: temp_json_medHistory.history_as_on,
          status: temp_json_medHistory.status,
        });
      }
    }
  }, [SeletedMedicalHistory?.data]);

  console.log("SeletedMedicalHistory-vvv", SeletedMedicalHistory?.data);

  const { data: familyHistoryDetail, refetch: familyHistoryRefetch } = useQuery(
    {
      queryKey: [
        "MedicalHistoryFamilyHistry",
        componentProperties,
        refreshToken,
      ],
      queryFn: async () => {
        return await GetFamilyHistoryEP(
          Number(componentProperties.selectedPatientId ?? 0),
          1,
          5,
          Number(componentProperties.selectedBookingId ?? 0),
          Number(componentProperties.selectedPrescriptionDetailId ?? 0)
        );
      },
    }
  );

  React.useEffect(() => {
    if (familyHistoryDetail) {
      let vTemp_json_family_history: IJsonFamilyHistory[] = familyHistoryDetail?.data as IJsonFamilyHistory[];

      if (vTemp_json_family_history && vTemp_json_family_history[0]) {
        const temp_json_family_history: IJsonFamilyHistory2 = vTemp_json_family_history[0] as IJsonFamilyHistory2;

        setJson_patient_family_history({
          ...json_patient_family_history,
          Past_family_history: [
            { metadata: temp_json_family_history?.past_family_history },
          ],
          Remarks: temp_json_family_history.Remarks,
          booking_id: temp_json_family_history.booking_id,

          history_as_on: temp_json_family_history.history_as_on,
          installation_id: temp_json_family_history.installation_id,

          patient_family_history_id:
            temp_json_family_history.patient_family_history_id,
        });
      }
    }
  }, [familyHistoryDetail?.data]);
  /////////////////////

  const {
    data: diseaseHistoryDetail,
    refetch: diseaseHistoryDetailRefetch,
  } = useQuery({
    queryKey: [
      "diseaseHistoryDetailMedicalHis",
      componentProperties,
      refreshToken,
      componentProperties.selectedPrescriptionDetailId,
    ],
    queryFn: async () => {
      return await GetSelectedDiseaseEP(
        Number(componentProperties.selectedPatientId ?? 0),
        1,
        5,
        Number(componentProperties.selectedBookingId ?? 0),
        Number(componentProperties.selectedPrescriptionDetailId ?? 0)
      );
    },
  });

  React.useEffect(() => {
    if (diseaseHistoryDetail) {
      debugger;
      let vTemp_json_patient_disease: IJsonPatientDisease[] = diseaseHistoryDetail?.data as IJsonPatientDisease[];

      if (vTemp_json_patient_disease && vTemp_json_patient_disease[0]) {
        const temp_json_patient_disease: IJsonPatientDisease = vTemp_json_patient_disease as IJsonPatientDisease;
        console.log("temp_json_patient_disease", temp_json_patient_disease);
        setJson_patient_disease({
          ...json_patient_disease,
          patient_disease_history: temp_json_patient_disease as [],
          patient_disease_id: temp_json_patient_disease.patient_disease_id,
        });
      } else {
        setJson_patient_disease({
          ...json_patient_disease,
          patient_disease_history: [],
          patient_disease_id: 0,
        });
      }
    }
  }, [diseaseHistoryDetail?.data]);
  console.log("json_patient_disease", json_patient_disease);
  /////////
  const onEPrescriptionInputBoxChange = useCallback(
    (data: IPrescriptionInputBox) => {
      if (data.For === "json_patient_medical_history") {
        setJson_patient_medical_history({
          ...json_patient_medical_history,
          Past_medical_history: data.value,
          mode: data.mode,
        });
      }
      if (data.For === "json_patient_family_history") {
        setJson_patient_family_history({
          ...json_patient_family_history,
          Past_family_history: data.value,
          mode: data.mode,
        });
      }
      if (data.For === "json_patient_disease") {
        setJson_patient_disease({
          ...json_patient_disease,
          patient_disease_history: data.value,
          mode: data.mode,
        });
      }
    },
    [
      json_patient_medical_history,
      json_patient_family_history,
      json_patient_disease,
    ]
  );

  const handleOnSave = async () => {
    debugger;
    const json_obj_habit = await habitRef.current?.submitData();
    const json_obj_history = await historyRef.current?.getData();
    console.log("historyRef",json_obj_history)

    ///added
    let json_obj_disease = [
      {
        mode: json_patient_disease.mode,
        // prescription_detail_id:componentProperties.selectedPrescriptionDetailId,
        patient_disease_id: 0,
        disease_entry_date: new Date(),
        status: true,
        patient_disease_history: json_patient_disease.patient_disease_history,
      },
    ];
    let json_obj_family = [
      {
        booking_id: componentProperties.selectedBookingId,
        // prescription_detail_id: componentProperties.selectedPrescriptionDetailId,
        past_family_history: json_obj_history?.data,
        mode: 'Autocomplete',
        history_as_on: new Date(),
        Remarks: null,
        installation_id: 0,
        status: true,
      },
    ];
    let json_obj_patient = [
      {
        mode: json_patient_medical_history.mode,
        // prescription_detail_id:componentProperties.selectedPrescriptionDetailId,
        patient_history_id: 0,
        history_as_on: new Date(),
        status: true,
        Past_medical_history: json_patient_medical_history.Past_medical_history,
      },
    ];

    try {
      let res = await SaveMedicalHistoryEP(
        1,
        5,
        Number(componentProperties.selectedBookingId ?? 0),
        0,
        Number(componentProperties.selectedPrescriptionDetailId ?? 0),
        json_obj_patient,
        json_obj_disease,
        json_obj_habit,
        json_obj_family
      );
      toast[res.action as "success"](res.error);

      if (res.action === "success") {
        queryClient.removeQueries();

        setRefreshToken(uuidv4());
        await diseaseRef.current?.reset();
        await habitRef.current?.reset();
        queryClient.clear(); // Clear all cache

        SeletedMedicalHistoryRefetch();
        familyHistoryRefetch();
        diseaseHistoryDetailRefetch();
        handleClose && handleClose(true);
        vhandleOnSearchClick();
      }
    } catch (error) {
      toast.error(
        "Something went wrong. Please contact AcuTech Solutions Pvt. Ltd."
      );
    }
    setIsLoading(false);
  };

  const handleOnClickDate = async (
    evtVisitDateBookingId: number,
    evtAppointmentDate: Date | number,
    evtVisitPrescriptionDetailId: number
  ) => {
    await diseaseRef.current?.reset();
    await habitRef.current?.reset();
    setcomponentProperties({
      selectedDoctorId: 0,
      selectedBookingId: evtVisitDateBookingId,
      selectedPatientId,
      selectedAppointmentDate: evtAppointmentDate as Date,
      selectedPrescriptionDetailId: evtVisitPrescriptionDetailId,
    });

    // alert(evtVisitDateBookingId);

    SeletedMedicalHistoryRefetch();
    familyHistoryRefetch();
  };
  console.log(
    "json_patient_medical_history.patient_history_id",
    json_patient_medical_history.patient_history_id
  );

  //added by vishal on 01 aug 24
  const { data: diseaseList } = useQuery({
    queryKey: ["MedicalHistoryEprescDiseaseListKey", refreshToken],
    queryFn: async () => {
      return await GetDiseaseListEP("", true, 5, 1);
    },
  });

  const GetDiseaseList = React.useMemo(() => {
    const vData = diseaseList?.data;

    if (vData) {
      const vDiseaseList = vData?.map((x: IPatientDisease) => ({
        ...x,
        patient_disease_id: 0,
      }));

      return vDiseaseList;
    } else {
      return [];
    }
  }, [diseaseList?.data]);

  console.log("diseaseList-nnn", json_patient_disease);
  console.log("json_patient_family_history", json_patient_family_history);

  return (
    <Grid container spacing={1} mt={1}>
      <Grid xs={12} sm={10}>
        <Stack sx={{ display: "flex", height: "80%" }}>
          <Stack spacing={1}>
           
           {/* TODO Please Remove Comment After ABDM Approval */}
            {/* <AutoCompleteInputBox
              key="json_patient_disease"
              For="json_patient_disease"
              onBlur={onEPrescriptionInputBoxChange}
              label="Disease"
              keyValue={{
                key: "disease_id",
                value: "disease_name",
              }}
              list={GetDiseaseList as []}
              toggleHide={true}
              selectedValue={
                json_patient_disease?.patient_disease_history as []
              }
              selectedMode={
                IUserInputMethod[json_patient_disease.mode as "AUTOCOMPLETE"]
              }
              // toolbarHide={bookingStatus?.isFinal}
            ></AutoCompleteInputBox> */}

 {/* TODO Please Remove Comment After ABDM Approval */}
            {/* <Emr_PersonalHistoryBox
              selectedPrescriptionDetailId={Number(
                componentProperties.selectedPrescriptionDetailId
              )}
              selectedBookingId={componentProperties.selectedBookingId}
              selectedPatientId={componentProperties.selectedPatientId}
              ref={habitRef}
            ></Emr_PersonalHistoryBox> */}

            <AutoCompleteInputBox
              key={"json_patient_medical_history"}
              For="json_patient_medical_history"
              onBlur={onEPrescriptionInputBoxChange}
              label={"Past Medical History"}
              list={conditionList as []}
              selectedValue={json_patient_medical_history.Past_medical_history}
              // selectedMode={
              //   IUserInputMethod[
              //     json_patient_medical_history.mode as "AUTOCOMPLETE"
              //   ]
              // }
              toggleDisabled={
                Number(json_patient_medical_history.patient_history_id) > 0
              }

              selectedMode={
                IUserInputMethod.AUTOCOMPLETE
              }
              toggleHide={true}
              
            ></AutoCompleteInputBox>
{/* 
      <AutoCompleteInputBox
              key={"json_patient_family_history"}
              For="json_patient_family_history"
              onBlur={onEPrescriptionInputBoxChange}
              label={"Family History"}
              list={[]}
              selectedValue={
                json_patient_family_history.Past_family_history as []
              }
              selectedMode={IUserInputMethod.TRIBUTE}
              toggleDisabled={true}
              toggleHide={true}
            ></AutoCompleteInputBox>  */}
            
            <Emr_familyHistoryBoxNew ref={historyRef} json_family_history={familyHistoryDetail?.data}></Emr_familyHistoryBoxNew>

            <Grid container spacing={2} marginTop={1.5}>
              <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
                <Button
                  fullWidth
                  color="primary"
                  size="sm"
                  sx={{
                    mr: 1,
                    backgroundColor: "#e6e6e6",
                    minHeight: "0.4rem",
                    "&.Mui-focused, &:hover": {
                      backgroundColor: "Highlight",
                      color: "white",
                      cursor: "pointer",
                    },
                  }}
                  variant="soft"
                  onClick={() => {
                    handleClose && handleClose(false);
                  }}
                >
                  Close
                </Button>
              </Grid>
              <Grid xs={12} sm={6} sx={{ width: "-webkit-fill-available" }}>
                {isLoading ? (
                  <Button
                    fullWidth
                    variant="outlined"
                    color="primary"
                    size="sm"
                    sx={{
                      backgroundColor: "#e6e6e6",
                      minHeight: "0.4rem",
                      "&.Mui-focused, &:hover": {
                        backgroundColor: "Highlight",
                        color: "white",
                        cursor: "pointer",
                      },
                    }}
                    startDecorator={
                      <SaveIcon
                        sx={{
                          fontSize: "16px",
                        }}
                      ></SaveIcon>
                    }
                  >
                    Saving...
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    color="primary"
                    variant="soft"
                    onClick={() => {
                      setIsLoading(true);
                      handleOnSave();
                    }}
                    size="sm"
                    sx={{
                      backgroundColor: "#e6e6e6",
                      minHeight: "0.4rem",
                      "&.Mui-focused, &:hover": {
                        backgroundColor: "Highlight",
                        color: "white",
                        cursor: "pointer",
                      },
                    }}
                    startDecorator={
                      <SaveIcon
                        sx={{
                          fontSize: "16px",
                        }}
                      ></SaveIcon>
                    }
                  >
                    Save & Close
                  </Button>
                )}
              </Grid>
            </Grid>
          </Stack>
        </Stack>
      </Grid>

      <Grid xs={12} sm={2}>
        <LayoutSet1 title="Date" sx={{ maxHeight: 400, overflow: "auto" }}>
          <List>
            {visitDate &&
              visitDate?.map((x: IVitalList) => (
                <ListItemButton
                  component="a"
                  // key={x.booking_id}
                  key={x.prescription_detail_id}
                  selected={
                    componentProperties.selectedAppointmentDate ===
                      x.appointment_date &&
                    componentProperties.selectedBookingId === x.booking_id
                  }
                  onClick={(evt) => {
                    handleOnClickDate(
                      x.booking_id,
                      x.appointment_date as Date,
                      x.prescription_detail_id
                    );
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: { xs: "0.815rem", sm: "0.815rem" },
                      }}
                    >
                      {x.appointment_date as string}
                    </Typography>
                    <Typography
                      level="title-md"
                      color="danger"
                      sx={{
                        fontSize: {
                          xs: "0.785rem",
                          sm: "0.785rem",
                          fontWeight: "bold",
                          minWidth: "123px",
                        },
                      }}
                      lineHeight={1}
                    >
                      {/* {x.booking_number} */}
                      {x.prescription_number}
                    </Typography>
                  </Box>
                </ListItemButton>
              ))}
          </List>
        </LayoutSet1>
      </Grid>
    </Grid>
  );
};
export default MedicalHistoryBox;
