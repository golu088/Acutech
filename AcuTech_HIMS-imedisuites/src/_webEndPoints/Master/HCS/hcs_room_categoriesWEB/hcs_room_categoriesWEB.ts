import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/HCS/hcs_room_categories`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetRoomCatagoriesEP = async (status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRoomCatagories?status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


