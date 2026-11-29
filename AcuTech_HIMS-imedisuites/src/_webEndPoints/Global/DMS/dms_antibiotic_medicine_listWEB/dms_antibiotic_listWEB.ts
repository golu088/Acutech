import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/DMS/dms_antibiotic_medicine_list`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetAntibioticMedicinesEP = async (status :boolean) => {
   
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAntibioticMedicines?status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        //  alert(error);
        // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
        return error;
    }
};
