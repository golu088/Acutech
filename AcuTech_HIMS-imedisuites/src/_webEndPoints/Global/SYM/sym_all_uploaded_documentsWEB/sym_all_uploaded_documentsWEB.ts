import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import { AxiosError } from "axios";
import { enumHttpData } from "@acutech_utils/appConstants";
import { ApiErrorResponse } from "../../../../_components/Interface/ApiErrorResponse";


const ControllerPath = `/SYM/sym_all_uploaded_documents`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const InsertAllDocumentsEP = async (status: boolean, user_id: number, org_id: number, installation_id: number, formData: FormData, flag?: string) => {

  try {
    const res = await AxiosCore.post
      (`${fullPathv1}/InsertAllDocuments?status=${status}&user_id=${user_id}&org_id=${org_id}&installation_id=${installation_id}&flag=${flag ?? ""}`, formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );


    try {
      return {
        ...res.data, data: res.data.data
      };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error: unknown) {
    const err = error as AxiosError<ApiErrorResponse>;

    if (err.response) {
      return err.response.data;
    }

    return {
      action: "error",
      title: "Unexpected Error",
      data: null,
      message: {
        isShow: true,
        toastType: "toast",
        description: null,
        errorCode: "UNKNOWN_ERROR",
        exception: err.message,
        severity: "high",
      },
    } as ApiErrorResponse;
  }
};


export const GetPDFEP = async ({
  flag,
  id,
}: {
  flag: string;
  id: number;
}) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPDF?flag=${flag}&id=${id}`,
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