import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/FDS/fds_doctor_visit`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetDoctorVisitTimeEP = async (doctor_id:number,for_days:number,visit_type: string, status: boolean, org_id:number,installation_id:number,jsonFilter:string = "") => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetDoctorVisitTime?doctor_id=${doctor_id}&for_days=${for_days}&visit_type=${visit_type}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${jsonFilter ?? ""}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};