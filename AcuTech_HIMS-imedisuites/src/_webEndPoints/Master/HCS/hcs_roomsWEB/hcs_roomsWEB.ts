import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_rooms`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetRoomListEP = async (floor_section_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRoomList?floor_section_id=${floor_section_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetRoomDetailsEP = async (room_id: number | null | undefined, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRoomDetails?room_id=${room_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


