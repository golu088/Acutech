import {
    AxiosCore,
    vFormsAPIPath,
} from "../../../Base/baseEndPoints";

const ControllerPath: string = `/EMR/emr_patient_mrd`;

const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 09 Aug 2024
export const GetPatientMRDListEP = async (
    patient_encounter_id: number,
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientMRDList?patient_encounter_id=${patient_encounter_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};

// Added By Pradum On 09 Aug 2024
export const GetPatientMRDInvestigationDetailsEP = async (
    adm_number: string,
    reg_number: string,
    causality_number: string,
    booking_number: string,
    encounter_id: number,
    causality_id: number,
    from_date: string | undefined,
    to_date: string | undefined,
    prescription_detail_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag?: string,
    user_id: number = 0,
    session_id: string = '',
    language_id: number = 0,
    location_id: number = 0,
    json_filter: string = ''
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientMRDInvestigationDetails?flag=${flag}&adm_number=${adm_number}&reg_number=${reg_number}&causality_number=${causality_number}&booking_number=${booking_number}&encounter_id=${encounter_id}&causality_id=${causality_id}&from_date=${from_date}&to_date=${to_date}&prescription_detail_id=${prescription_detail_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};

// Added By Pradum On 09 Aug 2024
export const GetPatientMRDMedicationDetailsEP = async (
    adm_number: string,
    reg_number: string,
    causality_number: string,
    booking_number: string,
    encounter_id: number,
    causality_id: number,
    from_date: string | undefined,
    to_date: string | undefined,
    prescription_detail_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag?: string,
    user_id: number = 0,
    session_id: string = '',
    language_id: number = 0,
    location_id: number = 0,
    json_filter: string = ''
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientMRDMedicationDetails?flag=${flag}&adm_number=${adm_number}&reg_number=${reg_number}&causality_number=${causality_number}&booking_number=${booking_number}&encounter_id=${encounter_id}&causality_id=${causality_id}&from_date=${from_date}&to_date=${to_date}&prescription_detail_id=${prescription_detail_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};


// Added By Pradum On 09 Aug 2024
export const GetPatientMRDMetaDataDetailsEP = async (
    adm_number: string,
    reg_number: string,
    causality_number: string,
    booking_number: string,
    encounter_id: number,
    causality_id: number,
    from_date: string | undefined,
    to_date: string | undefined,
    prescription_detail_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag?: string,
    user_id: number = 0,
    session_id: string = '',
    language_id: number = 0,
    location_id: number = 0,
    json_filter: string = ''
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientMRDMetaDataDetails?flag=${flag}&adm_number=${adm_number}&reg_number=${reg_number}&causality_number=${causality_number}&booking_number=${booking_number}&encounter_id=${encounter_id}&causality_id=${causality_id}&from_date=${from_date}&to_date=${to_date}&prescription_detail_id=${prescription_detail_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};

// Added By Pradum On 14 Aug 2024
export const GetPatientMRDVitalDetailsEP = async (
    adm_number: string,
    reg_number: string,
    causality_number: string,
    booking_number: string,
    encounter_id: number,
    causality_id: number,
    from_date: string | undefined,
    to_date: string | undefined,
    prescription_detail_id: number,
    status: boolean,
    org_id: number,
    installation_id: number,
    flag?: string,
    user_id: number = 0,
    session_id: string = '',
    language_id: number = 0,
    location_id: number = 0,
    json_filter: string = ''
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientMRDVitalDetails?flag=${flag}&adm_number=${adm_number}&reg_number=${reg_number}&causality_number=${causality_number}&booking_number=${booking_number}&encounter_id=${encounter_id}&causality_id=${causality_id}&from_date=${from_date}&to_date=${to_date}&prescription_detail_id=${prescription_detail_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&user_id=${user_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&json_filter=${json_filter}`
        );
        return res.data;
    } catch (error) {
        return error;
    }
};