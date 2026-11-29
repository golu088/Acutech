import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";

const ControllerPath = `/BMS/bms_billing_lines`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetOPDPatientTestResultPrintEP = async ({
    HeadId,
    LineIDs,
    TempBillNo,
    InstallId,
    OrgId,
    CompanyName,
    Email,
    isHeader
}: {
    HeadId: number,
    LineIDs: string,
    TempBillNo?: string,
    InstallId: number,
    OrgId: number,
    CompanyName?: string,
    Email?: string,
    isHeader?: string
}) => {
    try {
        const res = await AxiosCore.get(
            `/dms/dms_patient_test_result_export?HeadId=${HeadId}&LineIDs=${LineIDs}&BillType=OPD&TempBillNo=${TempBillNo ?? ""}&InstallId=${InstallId}&OrgId=${OrgId}&CompanyName=${CompanyName ?? ""}&Email=${Email ?? ""}&isHeader=${isHeader ?? "Y"}`,
            {
                responseType: "blob",
            }
        );

        return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};

export const GetIPDPatientTestResultPrintEP = async ({
    HeadId,
    LineIDs,
    TempBillNo,
    InstallId,
    OrgId,
    CompanyName,
    Email,
    isHeader
}: {
    HeadId: number,
    LineIDs: string,
    TempBillNo?: string,
    InstallId: number,
    OrgId: number,
    CompanyName?: string,
    Email?: string,
    isHeader?: string
}) => {
    try {
        const res = await AxiosCore.get(
            `/dms/dms_patient_test_result_export?HeadId=${HeadId}&LineIDs=${LineIDs}&BillType=IPD&TempBillNo=${TempBillNo ?? ""}&InstallId=${InstallId}&OrgId=${OrgId}&CompanyName=${CompanyName ?? ""}&Email=${Email ?? ""}&isHeader=${isHeader ?? ""}`,
            {
                responseType: "blob",
            }
        );

        return await ResponseDataAsync(enumHttpData.OK, res.data);

    } catch (e) {
        const error = e as AxiosError;
        return await ResponseDataAsync(
            error.response?.status as number,
            {},
            error?.response?.data as string
        );
    }
};