import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/SYM/sym_referral_to`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`



export const GetReferralToLocationWiseEP = async (
    referral_to_id: number = 0,
    referral_to_location_id: number = 0,
    product_family_ids: string = '',
    flag?: string,
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReferralToLocationWise?referral_to_id=${referral_to_id}&referral_to_location_id=${referral_to_location_id}&product_family_ids=${product_family_ids}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetReferralToPriceListEP = async (
    referral_to_location_id: number = 0,
    referral_to_price_list_id: number = 0,
    search_key: string = '',
    flag?: string,
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReferralToPriceList?referral_to_location_id=${referral_to_location_id}&referral_to_price_list_id=${referral_to_price_list_id}&search_key=${search_key}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const GetReferralToItemsEP = async (
    referral_to_location_id: number = 0,
    customer_location_id: number = 0,
    price_list_id: number = 0,
    billing_header_id: number = 0,
    flag: string = '',
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReferralToItems?referral_to_location_id=${referral_to_location_id}&customer_location_id=${customer_location_id}&price_list_id=${price_list_id}&billing_header_id=${billing_header_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

// Added By Sakshi on 28-Aug-2025
export const GetReferralToEP = async (

    flag: string = '',
    status?: boolean,
    org_id: number = 0,
    installation_id: number = 0,
    json_filter: string = ''
) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReferralTo?flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};