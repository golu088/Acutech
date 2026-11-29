
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/EMR/emr_patient_encounter_report`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;



export const GetAdmittedPatientReportEP = async (
    from_Date?: Date | null | string,
    to_date?: Date | null | string,
    billing_category_ids?: string | null,
    department_ids?: string | null,
    customer_ids?: string | null,
    doctor_ids?: string | null,
    patient_status?: string | null,
    search_key?: string,
    flag?: string,
    json_filter?: string,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAdmittedPatientReport?from_Date=${from_Date}&to_date=${to_date}&billing_category_ids=${billing_category_ids}
           &department_ids=${department_ids}&customer_ids=${customer_ids}
            &doctor_ids=${doctor_ids} &patient_status=${patient_status}&search_key=${search_key}&flag=${flag}
            &json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};