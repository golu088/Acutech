import React from "react";
import { AxiosCore,  vMasterAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `SYM/sym_banks`;
const fullPathv1 = `${vMasterAPIPath}/v1/${ControllerPath}`


export const InsertUpdateBankAccounts = async (vData:any) => {
   
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateBankAccounts`,vData);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
       
        return error;
    }
};
export const GetBankAccountDetails = async (bank_account_id:number|null,status:boolean=true) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBankAccountDetails?bank_account_id=${bank_account_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetBanksDetails = async (bank_id:number|null,status:boolean=true) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBanksDetails?bank_id=${bank_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

    export const GetBankAccountList = async (bank_id:number|null,search_string:string="",org_id:number,installation_id:number) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBankAccountList?search_string=${search_string}&bank_id=${bank_id}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

export const GetBankList = async (search_string:string="",status:boolean=true) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetBankList?search_string=${search_string}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};


