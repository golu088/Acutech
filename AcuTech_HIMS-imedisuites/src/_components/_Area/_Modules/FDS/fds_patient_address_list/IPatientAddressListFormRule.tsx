/*
 * @Author: Pradum Kumar 
 * @Date: 2024-04-27 00:09:46 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-27 10:02:13
 */

import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IRegistrationFormTabDetails } from "../fds_patient_registration_form/IRegistrationFormRules";

export interface IPatientAddressTabs {
    tab_address_details?: IPatientAddressTabDetails;
    tba_registration_form_address_details?: IRegistrationFormTabDetails;
}

export type IPatientAddressTabDetails = {
    columns?: IPatientAddressColumnDetails;
} & ISegmentTabs;

export interface IPatientAddressColumnDetails {

    lbl_location_name?: ISegmentColumnValue,
    lbl_adddress1?: ISegmentColumnValue;
    lbl_adddress2?: ISegmentColumnValue,
    lbl_adddress3?: ISegmentColumnValue,
    lbl_landmark?: ISegmentColumnValue,
    lbl_country_name?: ISegmentColumnValue,
    lbl_state_name?: ISegmentColumnValue,
    lbl_district_name?: ISegmentColumnValue,
    lbl_city?: ISegmentColumnValue,
    lbl_zip_code?: ISegmentColumnValue,
    lbl_geo_longitude?: ISegmentColumnValue,
    lbl_geo_latitude?: ISegmentColumnValue,
    lbl_address_type?: ISegmentColumnValue,
    img_add_address_icon?: ISegmentColumnValue,
    lbl_add_address?: ISegmentColumnValue,
    btn_edit_address?: ISegmentColumnValue,
    btn_make_default?: ISegmentColumnValue,
    btn_show_action_btn?: ISegmentColumnValue,
    lbl_address_status?: ISegmentColumnValue,
    lbl_address_divider?: ISegmentColumnValue,

}