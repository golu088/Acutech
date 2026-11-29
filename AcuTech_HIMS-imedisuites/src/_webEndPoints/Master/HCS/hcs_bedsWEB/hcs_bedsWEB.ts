import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_beds`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetBedListEP = async (room_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBedList?room_id=${room_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetBedDetailsEP = async (bed_id: number | null | undefined, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBedDetails?bed_id=${bed_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


