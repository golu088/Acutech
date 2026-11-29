import { AxiosCore, vFormsAPIPath, } from "../../../Base/baseEndPoints";




const ControllerPath = `/EMR/emr_patient_intravenous_infusion_chart`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`

export const InsertUpdatePatientIntravenousInfusionChartEP = async (intravenousInfusionChart: any) => {
    try {

        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePatientIntravenousInfusionChart`, intravenousInfusionChart);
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



export const GetPatientIntravenousInfusionChartDetailEP = async (patient_encounter_id: Number) => {
    try {

        const res = await AxiosCore.get(`${fullPathv1}/GetPatientIntravenousInfusionChartDetail?patient_encounter_id=${patient_encounter_id}`);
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