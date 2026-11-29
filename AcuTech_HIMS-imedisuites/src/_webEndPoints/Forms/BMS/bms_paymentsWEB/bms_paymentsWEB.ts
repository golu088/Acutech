import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/BMS/bms_payments`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

export const GetPaymentReturnListEP = async (
  fromDate: Date | string,
  toDate?: Date | string,
  txt_search_key?: string,
  json_filter?: string | null,
  status?: boolean,
  org_id?: number,
  installation_id?: number,
  search_key?: string,
  filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPaymentReturnList?fromDate=${fromDate}&toDate=${toDate}&search_key=${txt_search_key}&json_filter=${json_filter}&status=${status}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

export const GetPaymentReconcileListEP = async (
  payment_id: number,
  billing_header_id: number,
  department_id: number,
  fromDate: string | Date | null | undefined,
  toDate: string | Date | null | undefined,
  status?: boolean,
  search_key?: string,
  flag?: string,
  org_id?: number,
  installation_id?: number,
  json_filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPaymentReconcileList?payment_id=${payment_id}&billing_header_id=${billing_header_id}&department_id=${department_id}&fromDate=${fromDate}&toDate=${toDate}&search_key=${search_key}&status=${status}&flag=${flag}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const InsertUpdatePaymentReturnEP = async (request: {
  json_payment_bills: string;
  json_payment_details: string;
  flag: string;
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
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePaymentReturn`,
      request
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const InsertUpdatePaymentReturnReconsileEP = async (request: {
  json_reconcile_transaction: string;
  flag: string;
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
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePaymentReturnReconsile`,
      request
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const UpdateCancelPaymentReturnEP = async (request: {
  json_cancel_payment: string;
  flag: string;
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
    const res = await AxiosCore.post(
      `${fullPathv1}/UpdateCancelPaymentReturn`,
      request
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const GetPaymentReturnDetailsEP = async (
  payment_id: number,
  billing_header_id: number,
  status?: boolean,
  org_id?: number,
  installation_id?: number,
  flag?: string,
  json_filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPaymentReturnDetails?payment_id=${payment_id}&billing_header_id=${billing_header_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&flag=${flag}&json_filter=${json_filter}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};

export const GetPaymentBillsEP = async (
  billing_header_id: number | null,
  json_filter: string,
  status?: boolean,
  org_id?: number,
  installation_id?: number,
  receipt_number?: number | null,
  receipt_type?: string,
  billing_number?: number | null,
  receipt_mode?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetPaymentBills?billing_header_id=${billing_header_id}&json_filter=${json_filter}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
    );

    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
