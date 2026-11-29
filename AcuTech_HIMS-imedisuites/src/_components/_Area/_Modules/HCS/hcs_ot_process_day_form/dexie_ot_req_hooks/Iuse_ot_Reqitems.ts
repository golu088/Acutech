import { IEmployee } from "@acutech_modules/EMS/ems_employee_master_form/Iems_employee_master_form_rule";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";

export interface IBillingItemWithUom {
    id?: number;
    item_id: number ;
    item_name: string ;
    department_name?:string;
    department_group_id?:null|string
    item_description: string | undefined | null;
    uom_list: IItemUomList[]
    uom_conversion_allowed: string | undefined | null;
    item_type: string | undefined | null;
    stockable_item: string | undefined | null;
    saleable_item: string | undefined | null;
    internal_order_item: string | undefined | null;
    consumable_item: string | undefined | null;
    service_item: string | undefined | null;
    drug_item: string | undefined | null;
    bom_item: string | undefined | null;
    catalog_item: string | undefined | null;
    asset_item: string | undefined | null;
    warrantable_item: string | undefined | null;
    maintenance_required: string | undefined | null;
    maintenance_frequency: string | undefined | null;
    lot_control: string | undefined | null;
    serial_number_control: string | undefined | null;
    self_life_control: string | undefined | null;
    maximum_qty_level: number | undefined | null;
    mimimum_qty_level: number | undefined | null;
    critical_qty_level: number | undefined | null;
    reorder_qty_level: number | undefined | null;
    inventory_location_required: string | undefined | null;
    bin_info_required: string | undefined | null;
    ar_taxable_item: string | undefined | null;
    ap_taxable_item: string | undefined | null;
    purchasable_item: string | undefined | null;
    Quotation_required: string | undefined | null;
    quality_control_required: string | undefined | null;
    Individual_qa_required: string | undefined | null;
    inspection_approval_required: string | undefined | null;
    maximum_order_qty: number | undefined | null;
    minimum_order_qty: number | undefined | null;
    receipt_required: string | undefined | null;
    days_early_receipt_allowed: string | undefined | null;
    days_late_receipt_allowed: string | undefined | null;
    receipt_tolerance_plus: string | undefined | null;
    receipt_tolerance_minus: string | undefined | null;
    weight: string | undefined | null;
    height: string | undefined | null;
    volume: string | undefined | null;
    dimensions_length: number | undefined | null;
    dimensions_width: number | undefined | null;
    dimensions_height: number | undefined | null;
    mrp: number | undefined | null;
    department_id: number | undefined | null;
    department_code: string | undefined | null;
    item_code: string | undefined | null;
    manufacturer_barcode: string | undefined | null;
    client_barcode: string | undefined | null;
    cost_price_required: string | undefined | null;
    sale_price_required: string | undefined | null;
    tax_required: string | undefined | null;
    define_price_required: string | undefined | null;
    mrp_required: string | undefined | null;
    emergency_item: string | undefined | null;
    budget_flag: string | undefined | null;
    forecast_flag: string | undefined | null;
    doctor_appointment_required: string | undefined | null;
    receipt_without_po: string | undefined | null;
    ap_invoice_without_receipt: string | undefined | null;
    sales_credit: string | undefined | null;
    from_to_datetime_required: string | undefined | null;
    production_item: string | undefined | null;
    online_saleable_item: string | undefined | null;
    h1_drug: string | undefined | null;
    manufacture_date_required: string | undefined | null;
    is_entry_required: string | undefined | null;
    status: boolean | null;
    is_mrp_inclusive_tax: string | undefined | null;
    is_ipd_saleable: string | undefined | null;
    is_opd_saleable: string | undefined | null;
    is_checked: boolean;
}

export interface IItemUomList {
    uom_id: number;
    uom_code: string;
    uom_desc: string;
    display_name: string;
    sequence_no: number;
    is_primary: boolean | number;
}

export interface IBillingItemRef {
    getData: () => Promise<IBillingItemWithUom>;
    clearData: () => void;
    setFocus: () => void
}

export interface IItemResult {
    ddl_bill_cate_group_id: number;
    ddl_bill_caterory_id: number;
    ddl_employee_id: number;
    ddl_sort_by?: string;
    txt_notes: string;
    items?: IBillingItemWithUom | undefined;
    bill_category_group: IDepartmentGroup;
    bill_category: IDepartment;
    doctor?: IEmployees1;
    department: string;
    item: string | null | undefined;
    doctor_name?: string;
    quantity: number;
    uom: string;
    price: number;
    line_amount: number;
    discount_precentage: number;
    discount_amount: number;
    payable_amount: number;
    batch_number: string;
    expiry_date: Date | string;
    added_date_time: Date;
}

export interface IItemSort {
    value: string,
    label: string,
    src: React.ReactNode | undefined
}

export interface IPatientBillDtDefVal {
    ddl_sponser_type_id: number,
    ddl_customer_id: number,
    ddl_tpa_id: number,
    atc_consultant: IEmployees1 | null,
    ddl_department_id: number
}

export interface IPatientBillDetailsRes {
    isValidate: boolean,
    data: IPatientBillDtDefVal | undefined
}


import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IPatientReqDetailsTabs {
    tab_action_details?: IPatientReqDetailsTabDetails | undefined;
    tab_patient_details?: IPatientReqDetailsTabDetails | undefined;
    tab_Requisition_details?: IPatientReqDetailsTabDetails | undefined;
    tab_requisition_list?: IPatientReqDetailsTabDetails | undefined;
    tab_nav_details_tab?: IPatientReqDetailsTabDetails | undefined;
    tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
}
export interface IPatientReqDetailsColumnDetails {
    // action
    btn_new?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    btn_print?: ISegmentColumnValue;
    // reqisition_column
    ddl_product_category_id?: ISegmentColumnValue;
    ddl_department_id?: ISegmentColumnValue;
    ddl_doctor_id?: ISegmentColumnValue;
    atc_item_name?: ISegmentColumnValue;
    ddl_request_to_id?: ISegmentColumnValue;
    txt_quantity?: ISegmentColumnValue;
    txt_notes?: ISegmentColumnValue;
    btn_add?: ISegmentColumnValue;
    ddl_sort_by?: ISegmentColumnValue;
    lbl_chip?: ISegmentColumnValue;
    lbl_total_qty?: ISegmentColumnValue;
    lbl_fullfilled?: ISegmentColumnValue;
    ddl_umo?: ISegmentColumnValue;
    // requisition_list
    lbl_chk_box?: ISegmentColumnValue;
    lbl_sl_no?: ISegmentColumnValue;
    lbl_department?: ISegmentColumnValue;
    lbl_item_name?: ISegmentColumnValue;
    lbl_doctor?: ISegmentColumnValue;
    lbl_request_to?: ISegmentColumnValue;
    lbl_quantity?: ISegmentColumnValue;
    lbl_fullfilled_qty?: ISegmentColumnValue;
    lbl_notes?: ISegmentColumnValue;
    lbl_action?: ISegmentColumnValue;
    // navigator
    txt_search_key?: ISegmentColumnValue;
    ddl_status?: ISegmentColumnValue;
    btn_search?: ISegmentColumnValue;
    btn_clear?: ISegmentColumnValue;
    dt_from_date?: ISegmentColumnValue;
    dt_to_date?: ISegmentColumnValue;
    // MultipleDataEntry
    ddl_bill_caterory_group_id?: ISegmentColumnValue;
    ddl_bill_caterory_id?: ISegmentColumnValue;
    ddl_test_category_id?: ISegmentColumnValue;
    swt_selection_mode?: ISegmentColumnValue;
    atc_referral_to_location_id?: ISegmentColumnValue;
    txt_filter?: ISegmentColumnValue;
    lbl_selected_item?: ISegmentColumnValue;
    btn_clear_all?: ISegmentColumnValue;
    btn_multi_close?: ISegmentColumnValue;
    btn_multi_submit?: ISegmentColumnValue;
}
export type IPatientReqDetailsTabDetails = {
    columns?: IPatientReqDetailsColumnDetails
} & ISegmentTabs;
