import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_buildings`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetBuildingDetailsEP = async (building_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBuildingDetails?building_id=${building_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};


export const GetBuildingFloorListEP = async (status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBuildingFloorList?status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const InsertUpdateBuildingRoomBedEP = async (jsonObj: {
    flag: string;
    json_buildings: string;
    json_floors: string;
    json_floor_section: string;
    json_rooms: string;
    json_beds: string;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    installation_id: number;
    org_id: number;
    json_filter: string;
}) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateBuildingRoomBed`, jsonObj);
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
