import React from "react";
import { AxiosCore,  vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/DMS/dms_culture_test_headers`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`


export const InsertUpdateCultureTestHeaderLinesEP = async (vData:any) => {
   
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateCultureTestHeaderLines`,vData);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
       
        return error;
    }
};
export const GetCultureTestHeadersDetailsEP = async (culture_test_header_id:number|null|undefined,test_component_id: number | null | undefined, status: boolean, org_id: number, installation_id: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCultureTestHeadersDetails?culture_test_header_id=${culture_test_header_id}&test_component_id=${test_component_id}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};





const ControllerPath1 = `/DMS/dms_culture_test_lines`
const fullPathv = `${vMasterAPIPath}/v1${ControllerPath1}`
export const GetCultureTestLinesEP = async (culture_test_header_id: number | null | undefined) => {

    try {
        const res = await AxiosCore.get(`${fullPathv}/GetCultureTestLinesList?culture_test_header_id=${culture_test_header_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
