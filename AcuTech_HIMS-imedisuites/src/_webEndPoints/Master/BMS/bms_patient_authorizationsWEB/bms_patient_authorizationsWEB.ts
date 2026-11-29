import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/BMS/bms_patient_authorizations`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetAuthorizationAmountEP = async (patient_encounter_id?: Number, customer_location_id?: number, status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAuthorizationAmount?patient_encounter_id=${patient_encounter_id}&customer_location_id=${customer_location_id}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
