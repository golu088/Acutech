import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { IGetIPDPatientBillNumberEP, IGetOPDPatientBillNumberEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_flow_status_activityWEB/Ifds_patient_flow_status_activityWEB";

export interface IFdsPatientFlowItemOption {
    item_id: number;
    item_name: string;
}

export type TDateRangeType =
    | 'today'
    | 'yesterday'
    | 'this_week'
    | 'this_month'
    | 'last_30_days'
    | 'last_90_days'
    | 'last_180_days'
    | 'custom'

export interface IFdsPatientFlowDefValue {
    bill_type: string;
    atc_search_result: IRegistrationSearchReasult;
    date_range_type: TDateRangeType;
    dt_from_date: Date | null;
    dt_to_date: Date | null;
    patient_encounter_ids: number;
    ddl_item_ids: number[];
    txt_search_key: string;
    ddl_billing_header_ids: IGetOPDPatientBillNumberEP[];

    ddl_temp_bill_nos: IGetIPDPatientBillNumberEP[];
}

export interface IFdsPatientFlowFilterPayload {
    patient_id: number | null
    from_date: string | null
    to_date: string | null
    bill_type: string
    patient_encounter_ids?: string
    item_ids: string
    search_key: string
    refreshKey: string
}