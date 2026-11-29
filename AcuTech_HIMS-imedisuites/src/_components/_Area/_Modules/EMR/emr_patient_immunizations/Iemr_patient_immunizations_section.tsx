import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";


export interface IPatientReqDetailsTabs {
    tab_action_details?: IPatientImmDetailsTabDetails | undefined;
    tab_Immunizations_details?: IPatientImmDetailsTabDetails | undefined;
    tab_Immunizations_list?: IPatientImmDetailsTabDetails | undefined;


    
}
export interface IPatientReqDetailsColumnDetails {
    // action
    btn_new?: ISegmentColumnValue;
    btn_save?: ISegmentColumnValue;
    btn_print?: ISegmentColumnValue;
    ddl_Immunizations ?: ISegmentColumnValue;
dt_date ?: ISegmentColumnValue;
ddl_Sequence ?: ISegmentColumnValue;
dt_next_due_date ?: ISegmentColumnValue;
txt_volume ?: ISegmentColumnValue;
ddl_body_side_of_inj ?: ISegmentColumnValue;
ddl_route ?: ISegmentColumnValue;
txt_precaution ?: ISegmentColumnValue;
txt_lot_number ?: ISegmentColumnValue;
txt_company ?: ISegmentColumnValue;
txt_exp_date ?: ISegmentColumnValue;
lbl_sl ?: ISegmentColumnValue;
ibl_date_of_inj ?: ISegmentColumnValue;
lbl_visit_number ?: ISegmentColumnValue;
lbl_type ?: ISegmentColumnValue;
lbl_Immunization ?: ISegmentColumnValue;
lbl_seq ?: ISegmentColumnValue;
lbl_volume ?: ISegmentColumnValue;
lbl_next_due_date ?: ISegmentColumnValue;
lbl_company ?: ISegmentColumnValue;
lbl_exp_date ?: ISegmentColumnValue;
lbl_action ?: ISegmentColumnValue;
ddl_uom ?: ISegmentColumnValue;
lbl_lot_number ?: ISegmentColumnValue;


} 

export type IPatientImmDetailsTabDetails = {
    columns?: IPatientReqDetailsColumnDetails
} & ISegmentTabs;
