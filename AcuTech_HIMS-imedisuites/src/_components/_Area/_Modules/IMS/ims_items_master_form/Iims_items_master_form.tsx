import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
export interface IRegistrationFormTab {

    tab_employee_master_form_sub_header?: IRegistrationFormTabDetails;
    tab_Item_basic_details?: IRegistrationFormTabDetails;
    tab_uom_and_price_setup?: IRegistrationFormTabDetails;
tab_additional_details?: IRegistrationFormTabDetails;
tab_uom_setup?: IRegistrationFormTabDetails;
tab_uom_price_list_setup?: IRegistrationFormTabDetails;
tab_auto_po_setup?: IRegistrationFormTabDetails;
tab_price_list?: IRegistrationFormTabDetails;
tab_price_setup?: IRegistrationFormTabDetails;
tab_additional?: IRegistrationFormTabDetails;
tab_characteristics?: IRegistrationFormTabDetails;
tab_category?: IRegistrationFormTabDetails;
tab_qoh_level?: IRegistrationFormTabDetails;
tab_e_commerce?: IRegistrationFormTabDetails;
tab_catalog?: IRegistrationFormTabDetails;
tab_rack_setup?: IRegistrationFormTabDetails;
    





}

export type IRegistrationFormTabDetails = {
    columns?: IEPrescriptionColumnDetails;
} & ISegmentTabs;

export interface IEPrescriptionColumnDetails {


 
    tab_Item_basic_details: ISegmentColumnValue,
    ddl_product_family: ISegmentColumnValue,
    txt_item_id: ISegmentColumnValue,
    txt_item_code: ISegmentColumnValue,
    txt_item_name: ISegmentColumnValue,
    txt_display_name: ISegmentColumnValue,
    txt_print_name: ISegmentColumnValue,
    ddl_default_billing_department: ISegmentColumnValue,
    ddl_item_type: ISegmentColumnValue,
    ddl_power_type: ISegmentColumnValue,
    txt_medicine_name: ISegmentColumnValue,
    ddl_group_uom: ISegmentColumnValue,
    ddl_primary_uom: ISegmentColumnValue,
    ddl_hsn_code: ISegmentColumnValue,
    lbl_price_list_status:ISegmentColumnValue,
    ddl_status: ISegmentColumnValue,
    txt_power_type: ISegmentColumnValue,
    tab_uom_and_price_setup: ISegmentColumnValue,
    tab_additional_details: ISegmentColumnValue,
    lbl_uom_setup: ISegmentColumnValue,
    lbl_uom_price_list_setup: ISegmentColumnValue,
    lbl_auto_po_setup: ISegmentColumnValue,
    lbl_price_list: ISegmentColumnValue,
    lbl_additional: ISegmentColumnValue,
    lbl_characteristics: ISegmentColumnValue,
    lbl_category: ISegmentColumnValue,
    lbl_qoh_level: ISegmentColumnValue,
    lbl_e_commerce: ISegmentColumnValue,
    lbl_catalog: ISegmentColumnValue,
    lbl_rack_setup: ISegmentColumnValue,
    tab_uom_setup: ISegmentColumnValue,
    tab_uom_price_list_setup: ISegmentColumnValue,
    tab_auto_po_setup: ISegmentColumnValue,
    tab_price_list: ISegmentColumnValue,
    ddl_uom: ISegmentColumnValue,
    swt_uom_status:ISegmentColumnValue,
    swt_saleable_uom: ISegmentColumnValue,
    swt_purchasable_uom: ISegmentColumnValue,
    swt_is_primary: ISegmentColumnValue,
    swt_uom_conversion: ISegmentColumnValue,
    btn_add: ISegmentColumnValue,
    lbl_sl_number: ISegmentColumnValue,
    lbl_unit: ISegmentColumnValue,
    lbl_to_unit: ISegmentColumnValue,
    lbl_of_cp: ISegmentColumnValue,
    lbl_fix_amount: ISegmentColumnValue,
    lbl_from_date: ISegmentColumnValue,
    lbl_to_date: ISegmentColumnValue,
    ddl_supplier: ISegmentColumnValue,
    ddl_supplier_location: ISegmentColumnValue,
    ddl_supplier_item: ISegmentColumnValue,
    txt_supplier_item_qty: ISegmentColumnValue,
    txt_supplier_item_price: ISegmentColumnValue,
    swt_generate_auto_po: ISegmentColumnValue,
    btn_current_active: ISegmentColumnValue,
    btn_future_only: ISegmentColumnValue,
    btn_all: ISegmentColumnValue,
    btn_new: ISegmentColumnValue,
    tab_price_setup: ISegmentColumnValue,
    ddl_price_list_name: ISegmentColumnValue,
    txt_price_amount: ISegmentColumnValue,
    txt_price_uom: ISegmentColumnValue,
    dt_effective_from: ISegmentColumnValue,
    dt_effective_to: ISegmentColumnValue,
    swt_discount_allowed: ISegmentColumnValue,
    txt_max_discount_allowed: ISegmentColumnValue,
    swt_overwrite_allowed: ISegmentColumnValue,
    swt_Status: ISegmentColumnValue,
    btn_submit: ISegmentColumnValue,
    tab_additional: ISegmentColumnValue,
    ddl_company: ISegmentColumnValue,
    txt_description: ISegmentColumnValue,
    txt_sms_code: ISegmentColumnValue,
    atc_customer: ISegmentColumnValue,
    swt_exclusive_item: ISegmentColumnValue,
swt_purchase_item: ISegmentColumnValue,
swt_opd_saleable_Item: ISegmentColumnValue,
swt_stockable_item: ISegmentColumnValue,
swt_online_saleable: ISegmentColumnValue,
swt_production_item: ISegmentColumnValue,
swt_internal_order: ISegmentColumnValue,
swt_pathology_entry: ISegmentColumnValue,
swt_drug_item: ISegmentColumnValue,
swt_negative_allow: ISegmentColumnValue,
swt_exp_date: ISegmentColumnValue,
swt_batch_no: ISegmentColumnValue,
swt_serial_number: ISegmentColumnValue,
swt_mrp_inclusive_of_tax: ISegmentColumnValue,
swt_ipd_saleable_item: ISegmentColumnValue,
swt_diagnostic_consumable: ISegmentColumnValue,
swt_is_in_house: ISegmentColumnValue,
swt_is_out_house: ISegmentColumnValue,
swt_is_saleable_item: ISegmentColumnValue,

ddl_hazarad: ISegmentColumnValue,
ddl_category_type: ISegmentColumnValue,
ddl_category_value: ISegmentColumnValue,
txt_watt: ISegmentColumnValue,
txt_volt: ISegmentColumnValue,
txt_maximum: ISegmentColumnValue,
txt_minimum: ISegmentColumnValue,
txt_critical: ISegmentColumnValue,
txt_reorder: ISegmentColumnValue,
total_available_qty: ISegmentColumnValue,
ddl_bin_name: ISegmentColumnValue,
ddl_rack_no: ISegmentColumnValue,
ddl_default_rack: ISegmentColumnValue,
ddl_default_column: ISegmentColumnValue,
ddl_default_row: ISegmentColumnValue,
lbl_sl_no: ISegmentColumnValue,
lbl_rack_no: ISegmentColumnValue,
lbl_shelf: ISegmentColumnValue,
lbl_qty: ISegmentColumnValue,
lbl_row_column: ISegmentColumnValue,
dt_uom_effective_from:ISegmentColumnValue,
dt_uom_effective_to:ISegmentColumnValue
lbl_composition:ISegmentColumnValue
txt_snomed_code:ISegmentColumnValue


}




export interface IDefaultValue {
    ddl_setup_uom_id:number,
    swt_is_saleable_uom:boolean,
    swt_is_purchasable_uom:boolean,
    swt_is_primary_uom:boolean,
    swt_is_conversion_allowed_uom:boolean,
    swt_uom_status:boolean,
    txt_setup_uom:string,
    dt_effective_date_from:Date|null|string
    dt_effective_date_to:Date|null
     reference_id: string
     ims_item_uom_id:number|null


}
export interface IUOMGrid {
    reference_id:string
    sl_no:number;
      txt_setup_uom:string
      to_unit:number
      percent_of_cp:string;
      fix_amount:string
      from_date:Date| string |null;
      to_date:Date|string | null;
      status:boolean;
  
    }
    export interface IPopFacility {
        item_id: number;
        item_name: string | null;
        item_code: string | null;
        display_name: string | null;
        
        department_group_name: string | null;
        department_name: string | null;
        uom_code: string | null;
        primary_uom_id: number | null;
        is_ipd_saleable: string | null;
        is_opd_saleable: string | null;
        tense_with_data: IPopupGrid[];
      }

      export interface IPopupGrid {
        reference_id:string
          serial_no:number;
          item_id:number;
          item_price_list_id:number;
          price_uom_id: string |number;
          price_amount:string | null;
          is_discount_allowed:boolean;
          max_discount_allowed:string |null;
          ddl_overwrite:string|null;
          effective_date_from:Date| string |null;
          effective_date_from_v:Date|string | null;
          effective_date_to:Date| string |null;
          effective_date_to_v:Date|string | null;
          status_new:boolean;
          tense:string;
        }