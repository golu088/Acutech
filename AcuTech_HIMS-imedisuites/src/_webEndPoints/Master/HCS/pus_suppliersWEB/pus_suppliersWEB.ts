import { AxiosCore, vGlobalAPIPath, vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/pus_suppliers`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const InsertUpdateSupplierEP = async (jsonObj: {
    flag_for: string;
    json_pus_supplier: string;
    supplier_image: string;
    web_page_url: string;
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
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateSupplier`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetSupplierListEP = async (from_date?: Date | string, to_date?: Date | string, search_string: string = '', status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSupplierList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetSupplierDetailsEP = async (supplier_id: number | null | undefined, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSupplierDetails?supplier_id=${supplier_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const GetSupplierLocationDetailsEP = async (flag_for: string | number | null, supplier_location_id: number, supplier_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSupplierLocationDetails?flag_for=${flag_for}&supplier_location_id=${supplier_location_id}&supplier_id=${supplier_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

