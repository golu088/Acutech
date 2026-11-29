import { AxiosCore, vFormsAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_patient_history`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Raja Ray 26 April 2025
export const GetPatientVisitListEP = async (Patient_id: number) => {
  try {
    debugger;
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPatientVisit?Patient_id=${Patient_id}&status=true`
    );
    return res.data;
  } catch (error) {
    return error;
  }
};
