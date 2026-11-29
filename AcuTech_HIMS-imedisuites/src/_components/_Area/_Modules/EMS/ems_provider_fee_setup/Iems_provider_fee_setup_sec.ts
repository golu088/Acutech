import {
    ISegmentColumnValue,
    ISegmentTabs,
  } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
  export interface IProviderFeeTabs {
   tab_provider_fee_setup?:IProviderFeeSetupTabDetails
   tab_provider_detail?:IProviderTabDetails
   tab_services?:IServicesTabDetails
   tab_clinical_services?:IClinicalServicesTabDetails
   tab_opd_fee_setups?:IOPDFeeSetupTabDetails
   tab_ipd_fee_setups?:IIPDFeeSetupTabDetails
   tab_healthcare_services?:IHealthCareServiceTabDetails
   tab_healthcare_service_table?:IHealthCareTableTabDetails
  }

  export interface IHealthCareTableColumnDetails {
    sl_no: ISegmentColumnValue;
    location: ISegmentColumnValue;
    service: ISegmentColumnValue;
    provider_type: ISegmentColumnValue;
    gender: ISegmentColumnValue;
    degree: ISegmentColumnValue;
    experience: ISegmentColumnValue;
    price: ISegmentColumnValue;
    quantity: ISegmentColumnValue;
    service_type: ISegmentColumnValue;
    minimum_order_quantity: ISegmentColumnValue;
    minimum_booking_on: ISegmentColumnValue;
    first_booking: ISegmentColumnValue;
    choose_from_time: ISegmentColumnValue;
    choose_to_time: ISegmentColumnValue;
    duration_calculate: ISegmentColumnValue;
    effective_from: ISegmentColumnValue;
    effective_to: ISegmentColumnValue;
    action:ISegmentColumnValue;
    
  }
  export type IHealthCareTableTabDetails = {
    columns?: IHealthCareTableColumnDetails;
  } & ISegmentTabs;



  
  export interface IProviderFeeSetupColumnDetails {
    btn_new: ISegmentColumnValue;
    btn_save: ISegmentColumnValue;
  }
  export type IProviderFeeSetupTabDetails = {
    columns?: IProviderFeeSetupColumnDetails;
  } & ISegmentTabs;

 export interface IProviderColumnDetails{
    ddl_provider_type:ISegmentColumnValue;
    atc_provider_name:ISegmentColumnValue;
    ddl_location:ISegmentColumnValue;
    btn_search:ISegmentColumnValue;
    btn_clear:ISegmentColumnValue;
 }
 export type  IProviderTabDetails = {
    columns?: IProviderColumnDetails;
  } & ISegmentTabs;

  export interface IServicesColumnDetails {
  }
  export type IServicesTabDetails = {
    columns?: IServicesColumnDetails;
  } & ISegmentTabs;

  export interface IClinicalServicesColumnDetails {
    ddl_location:ISegmentColumnValue;
    atc_default_opd_ragular_fee:ISegmentColumnValue;
    ddl_default_opd_emergency_fee:ISegmentColumnValue;
}
export type IClinicalServicesTabDetails = {
  columns?: IClinicalServicesColumnDetails;
} & ISegmentTabs;


export interface IOPDFeeSetupColumnDetails {
    sl_no:ISegmentColumnValue;
    from_day:ISegmentColumnValue;
    to_day:ISegmentColumnValue;
    fees:ISegmentColumnValue;
    status:ISegmentColumnValue;
    action:ISegmentColumnValue;
}
export type IOPDFeeSetupTabDetails = {
  columns?: IOPDFeeSetupColumnDetails;
} & ISegmentTabs;


export interface IIPDFeeSetupColumnDetails {
  btn_add_column:ISegmentColumnValue;
    sl_no:ISegmentColumnValue;
    facilities:ISegmentColumnValue;
    first_consultation:ISegmentColumnValue;
    next_consultation:ISegmentColumnValue;
}
export type IIPDFeeSetupTabDetails = {
  columns?: IIPDFeeSetupColumnDetails;
} & ISegmentTabs;


export interface IHealthCareServiceColumnDetails {
    ddl_location:ISegmentColumnValue;
    ddl_service:ISegmentColumnValue;
    ddl_provider_type:ISegmentColumnValue;
    ddl_gender:ISegmentColumnValue;
    ddl_degree:ISegmentColumnValue;
    ddl_experience:ISegmentColumnValue;
    ddl_price:ISegmentColumnValue;
    txt_quantity:ISegmentColumnValue;
    ddl_service_type:ISegmentColumnValue;
    txt_minimum_quantity_order:ISegmentColumnValue;
    ddl_minimum_booking_on:ISegmentColumnValue;
    first_booking:ISegmentColumnValue;
    swt_choose_from_time:ISegmentColumnValue;
    swt_choose_to_time:ISegmentColumnValue;
    swt_duration_calculate:ISegmentColumnValue;
    dt_effective_from:ISegmentColumnValue;
    dt_effective_to:ISegmentColumnValue;
    btn_save:ISegmentColumnValue;
    btn_update:ISegmentColumnValue;
}
export type IHealthCareServiceTabDetails = {
  columns?: IHealthCareServiceColumnDetails;
} & ISegmentTabs;