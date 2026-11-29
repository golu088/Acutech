import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";




const ControllerPath = `/EMR/emr_patient_doctor_progress_sheet`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const InsertUpdatePatientDoctorProgressSheetEP = async (requesty: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientDoctorProgressSheet`, requesty);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};



export const GetPatientDoctorProgressSheetDetailEP = async (patient_encounter_id: Number) => {
    try {

        const res = await AxiosCore.get(`${fullPathv1}/GetPatientDoctorProgressSheetDetail?patient_encounter_id=${patient_encounter_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

        //  return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};