//@ts-nocheck
//@ts-ignore
import { Grid, Button } from "@mui/material";
import React, { useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import { enumHttpData } from "../../myUtils/appConstants";
import useUser from "../../Repository/Auth/useUser";
// import { GetSeletedMedicalHistoryEP, SaveMedicalHistoryEP } from "../../WebEndPoints/EMR/WEB_emr_investigation";
import {
  GetPrescriptionDetail_EP,
  GetSeletedMedicalHistoryEP,
  SaveMedicalHistoryEP,
} from "../../WebEndPoints/EMR/WEB_emr_prescriptions";
import { GetMetaData } from "../../WebEndPoints/EMR/WEP_emr_metadata";
import EPrescriptionInputBox from "./Eprescription/EPrescriptionInputBox";
import { IUserInputMethod } from "./Eprescription/IEPrescriptionInputBox";

// import { IUserInputMethod } from "./IEPrescriptionInputBox";

const Emr_familyHistory: React.FC<Props> = ({
  handleClose,
  selectedPatientId,
  selectedBookingId,
  mappedDisease,
  mappedPersonalHabit,
  handleOnSubmitHabit,
}) => {
  const [json_patient_medical_history, setJson_patient_medical_history] = React.useState<object>({});
  const [ChiefComplaintlist, setChiefComplaintList] = React.useState<[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const diseaseRef = React.useRef(null);
  const habitRef = React.useRef(null);
  habitRef;
  const { user } = useUser({
    redirectIfFound: false,
  });
  const [json_chief_complaint, setJson_chief_complaint] = React.useState<object>({
    mode: IUserInputMethod.AUTOCOMPLETE,
  });


  React.useEffect(() => {
    const init = async () => {
      getSeletedMedicalHistory(user?.user_id, user?.org_id, selectedBookingId, selectedPatientId);
    };

    const timer = setTimeout(() => {
      init();
    }, 150);

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [user]);

  useEffect(() => {
    const init = async () => {
      //	getUOMTime();

      let CCL = await getChiefComplaint();
      setChiefComplaintList((CCL as []).slice(0, 1000));
    };
    let timerOut = setTimeout(() => {
      init();
    }, 1);
  });

  const getChiefComplaint = async () => {
    let disease = await GetMetaData("disease");
    if (disease.status === enumHttpData.OK) {
      //   setChiefComplaintList((disease.body as []).slice(0, 1000));
      return disease.body;
    }
    return [];
  };
  const getSeletedMedicalHistory = async (user_id: number, org_id: number, booking_id: number, patient_id: number) => {
    let historyDetail = await GetSeletedMedicalHistoryEP(
      user?.user_id,
      user?.org_id,
      selectedBookingId,
      selectedPatientId
    );
    if (historyDetail.status === enumHttpData.OK) {
      let temp_json_history = historyDetail.body as [];

      console.log("temp_json_history", temp_json_history);

      if (historyDetail.status === enumHttpData.OK) {
        let temp_json_medHistory = temp_json_history;

        if (temp_json_medHistory !== undefined && temp_json_medHistory !== null && temp_json_medHistory != "") {
          setJson_patient_medical_history({
            ...json_patient_medical_history,
            mode: temp_json_medHistory.entry_mode,

            Past_medical_history:
              IUserInputMethod[temp_json_medHistory.entry_mode as string] === IUserInputMethod.AUTOCOMPLETE
                ? JSON.parse(temp_json_medHistory.Past_medical_history)
                : [{ metadata: temp_json_medHistory.Past_medical_history }],

            patient_history_id: temp_json_medHistory.patient_history_id,
            history_as_on: temp_json_medHistory.history_as_on,
            status: temp_json_medHistory.status,
          });
        }
      }
    } else {
    }
    // console.log("rowData", rowData);
  };
  const onEPrescriptionInputBoxChange = useCallback(
    (data) => {
      console.log("data", data);
      if (data.For === "json_patient_medical_history") {
        setJson_patient_medical_history({
          ...json_patient_medical_history,
          Past_medical_history: data.value,
          mode: data.mode,
        });
      }
      // handle the click event
    },
    [json_patient_medical_history]
  );

  const getPrescriptionDetail = async (bookId: number) => {
    let prescriptionDetail = await GetPrescriptionDetail_EP(bookId, 0, 0);
    if (prescriptionDetail.status === enumHttpData.OK) {
      let temp_json_medHistory = JSON.parse(prescriptionDetail.body[0].json_patient_history);

      if (temp_json_medHistory !== undefined && temp_json_medHistory !== null && temp_json_medHistory != "") {
        setJson_patient_medical_history({
          ...json_patient_medical_history,
          mode: temp_json_medHistory.entry_mode,

          Past_medical_history:
            IUserInputMethod[temp_json_medHistory.entry_mode as string] === IUserInputMethod.AUTOCOMPLETE
              ? JSON.parse(temp_json_medHistory.Past_medical_history)
              : temp_json_medHistory.Past_medical_history,
          patient_history_id: temp_json_medHistory.patient_history_id,
          history_as_on: temp_json_medHistory.history_as_on,
          status: temp_json_medHistory.status,
        });
      }
    }
  };
  const handleOnSave = async () => {
    // console.log("json_patient_medical_history", json_patient_medical_history.Past_medical_history.metadata);
    // const filledValues = getValues();

    // let json_obj = [
    //   {
    //     mode: "AUTOCOMPLETE",
    //   },
    // ];


    // handleOnSubmitHabit();
    const json_obj_disease = diseaseRef.current.submitData();
    const json_obj_habit = habitRef.current.submitData();
    // const json_obj_habit = data;
    // console.log("json_obj_habit", handleOnSubmitHabit());

    if (json_patient_medical_history.Past_medical_history === undefined) {
      toast.error("Please Enter Past Medical History !");
      return;
    }

    let json_obj = [
      {
        mode: json_patient_medical_history.mode,
        patient_history_id: 0,
        history_as_on: new Date(),
        status: true,
        Past_medical_history: json_patient_medical_history.Past_medical_history,
        // newValue.map(function (x) {
        //   var info = { item_id: x.item_id, item_name: x.item_name };
        //   return info;
        // }),
      },
    ];

    // console.log("jsonobjhistory", json_obj_disease);
    let res = await SaveMedicalHistoryEP(
      user?.user_id,
      user?.org_id,
      //   selectedPatientId,
      selectedBookingId,
      //   currentPatientInvestigationId,
      0,
      //   JSON.stringify(json_patient_medical_history)
      json_obj,
      json_obj_disease,
      json_obj_habit
    );

    setIsLoading(false);
    console.log("jsondata2", res.status);
    if (res.status === enumHttpData.OK) {
      let result = res.body;

      console.log("result", result);
      if (result.action === "success") {
        toast.success(result.error);
        // handleOnUpdate();
        handleClose();
        // getInvestigationListEP(selectedPatientId, user?.org_id);
      } else {
        toast.error(result.error);
      }
    } else {
    }

    // console.log("saveEprescriptionData", result);
  };
  console.log("json_patient_medical_history", json_patient_medical_history);
  return (
    <div>
      <EPrescriptionInputBox
        For="json_family_history"
        onBlur={onEPrescriptionInputBoxChange}
        label={"Famiily Medical History "}
        list={[]}
        // selectedValue={json_patient_exercise.prescribed_exercises}
        selectedMode={IUserInputMethod.TRIBUTE}
        toggleDisabled={true}
        // toolbarHide={bookingStatus.isFinal}
        toggleHide={true}
      ></EPrescriptionInputBox>
    </div>
  );
};
export default Emr_familyHistoryBox;
