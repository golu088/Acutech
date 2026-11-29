
import { SetStateAction, hookstate, none, useHookstate } from '@hookstate/core';
import { v4 as uuidv4 } from "uuid";
import { devtools } from '@hookstate/devtools';
import { isParseISODate } from '@acutech_utils/appConstants';
import { IPhoneInput } from '@acutech_lib/PhoneInputRF';
import { IBusinessPurpose } from './Ibms_sponsor_master_section';

export interface ISponsorlocList {
    reference_id?: string;
    txt_location?: string;
    sponsor_location_id?: number,
    sequence_no?: number,
    sponsor_reference_id?: string;
    txt_address1?: string;
    txt_address2?: string;
    txt_address3?: string;
    ddl_country_id?: null | number,
    ddl_state_id?: null | number,
    ddl_district_id?: null | number,
    ddl_city_id?: number,
    txt_pincode?: string;
    swt_address_status?: boolean
    sponsor_id?: number;
    txt_location_reference?: string | number
    txt_location_system_reference?: string | number
    txt_location_url?: string;
    txt_longitude?: string | number;
    atc_business_purpose?: IBusinessPurpose[];
    txt_location_description?: string | number;
    txt_latitude?: string | number;
    ddl_payment_term_id?: number | null;
    ddl_payment_method_id?: number | null;
    ddl_price_list_id?: number | null;
    ddl_sales_person_id?: number | null;
    txt_credit_limit_invoice?: string | number;
    txt_credit_limit_total?: string | number;
    txt_invoice_approval_limit?: string | number;
    swt_credit_check?: boolean;
    swt_force_price_list?: boolean;
    txt_reg_no?: number | string;
    txt_gst_number?: number | string;
    ddl_payable_tax_code_id?: number | null;
    hdn_revenue_account_id?: number | null;
    hdn_receivable_account_id?: number | null;
    txt_account_description?: string | number;
    txt_receivable_account?: string;
    txt_revenue_account?: string;
    sponsor_location_org_assignment_id?: number;
    txt_bank_account_name?: string | number;
    txt_bank_account_no?: string | number;
    ddl_bank_name_id?: string | number;
    txt_bank_number?: string | number;
    ddl_branch_name?: string | number;
    txt_branch_code?: string | number;
    txt_ifsc_code?: string | number;
    txt_swift_code?: string | number;
    txt_routing_no?: string | number;
    txt_upi_id?: string | number;
    txt_branch_address1?: string | number;
    txt_branch_address2?: string | number;
    ddl_bankdetails_country_id?: number | null;
    ddl_bankdetails_state_id?: number | null;
    ddl_bankdetails_district_id?: number | null;
    ddl_bankdetails_city_id?: number | null;
    txt_bankdetails_pincode?: number | string;
    swt_bankdetails_status?: boolean;
    txt_micr_code?: number | string;
    sponsor_bank_id?: number
    ddl_department_group_id?: number | null;
    ddl_department_id?: number[];
    ddl_discount_code_ipd_id?: number | null;
    ddl_discount_code_opd_id?: number | null;
    dt_effect_date_from?: Date | string;
    dt_effect_date_to?: Date | string;
    swt_discountrule_status?: boolean;
    sponsor_discount_id?: number;
    swt_contact_for_all_location?: boolean;
    location_reference_id?: string;
}
export interface IcontactList {
    sponsor_location_contact_card_id?: number;
    sponsor_id?: number;
    sponsor_location_contact_id?: number;
    location_reference_id?: string;
    sponsor_reference_id?: string;
    swt_contact_for_all_location?: boolean;
    ddl_contact_name_salutation_id?: number;
    txt_contact_name?: string;
    txt_designation?: string;
    txt_job_title?: string;
    txt_contact_number?: IPhoneInput,
    txt_alternate_contact_number?: IPhoneInput,
    txt_fax_number?: string | number;
    txt_contactinfo_email?: string;
    txt_role_discription?: string;
    swt_contactinfo_status?: boolean,
    txt_status?: string;
    reference_id?: string;

}
export interface IDiscountRules {
    ddl_department_group_id?: number;
    ddl_department_id?: number[];
    ddl_discount_code_ipd_id?: number;
    ddl_discount_code_opd_id?: number;
    dt_effect_date_from?: string | Date | null;
    dt_effect_date_to?: string | Date | null;
    swt_discountrule_status?: boolean;
    txt_status?: string;
    sponsor_discount_id?: number;
    location_reference_id?: string;
    sponsor_reference_id?: string;
    department_group_name?: string;
    department_name?: string;
    discount_code_name_ipd?: string;
    discount_code_name_opd?: string;
    reference_id?: string;
    sponsor_id?: number
}
export interface Itermnotes {
    reference_id?: string;
    sponsor_location_term_note_id?: number;
    term_note_id?: number;
    term_type?: string;
    term_notes?: string;
    term_format?: string;
    default_display_on_print: true,
    effective_from?: string | Date;
    sponsor_location_id?: number;
    effective_to?: string | Date;
    location_reference_id?: string;
}
interface IstoreDefault {
    common_reference_id: {
        reference_id: string
    },
    json_bms_sponsor_location_list: ISponsorlocList[],
    json_bms_contact_info_list: IcontactList[],
    json_bms_discount_rule: IDiscountRules[],
    json_terms_note_list: Itermnotes[],
}
const storeDefault: IstoreDefault = {
    common_reference_id: {
        reference_id: uuidv4(),
    },
    json_bms_sponsor_location_list: [],
    json_bms_contact_info_list: [],
    json_bms_discount_rule: [],
    json_terms_note_list: [],
}

const intitialstate = hookstate(storeDefault, devtools({ key: 'settings' }));
export const useSponsorSection = () => {
    const state = useHookstate(intitialstate);
    return {
        clearStoreAll: async () => {
            state.set({
                common_reference_id: { reference_id: uuidv4() },
                json_bms_sponsor_location_list: [],
                json_bms_contact_info_list: [],
                json_bms_discount_rule: [],
                json_terms_note_list: [],
            });
        },

        setNewCommon_reference_id: async () => {
            state.common_reference_id.set({ reference_id: uuidv4() })
        },

        getcommon_reference_id: () => state.common_reference_id.value,

        getjson_bms_sponsor_location_list: () => state.json_bms_sponsor_location_list.value,
        getlocationListByIndex: (LIndex: number) => {
            const vLocation = state.json_bms_sponsor_location_list[LIndex].value;
            const vNewLocation = {
                sponsor_location_id: vLocation.sponsor_location_id,
                txt_location: vLocation.txt_location ?? '',
                txt_address1: vLocation.txt_address1 ?? '',
                txt_address2: vLocation.txt_address2 ?? '',
                txt_address3: vLocation.txt_address3 ?? '',
                ddl_country_id: vLocation.ddl_country_id,
                ddl_state_id: vLocation.ddl_state_id,
                ddl_district_id: vLocation.ddl_district_id,
                ddl_city_id: vLocation.ddl_city_id,
                txt_pincode: vLocation.txt_pincode ?? '',
                swt_address_status: vLocation.swt_address_status,
                sponsor_reference_id: vLocation.sponsor_reference_id,
                sponsor_id: vLocation.sponsor_id,
                sequence_no: vLocation.sequence_no
            };
            return vNewLocation;
        },
        getAdditionallocation: (LIndex: number) => {
            if (state.json_bms_sponsor_location_list[LIndex]) {
                const vLocation = state.json_bms_sponsor_location_list[LIndex].value;
                const vNewLocation = {
                    txt_location_reference: vLocation.txt_location_reference ?? '',
                    txt_location_system_reference: vLocation.txt_location_system_reference ?? '',
                    txt_location_url: vLocation.txt_location_url ?? ''
                    ,
                    txt_longitude: vLocation.txt_longitude ?? '',
                    txt_latitude: vLocation.txt_latitude ?? '',
                    // atc_business_purpose: vLocation.atc_business_purpose,
                    atc_business_purpose: vLocation.atc_business_purpose ? vLocation.atc_business_purpose : [],
                    txt_location_description: vLocation.txt_location_description ?? '',
                };
                return vNewLocation;
            }

        },
        getTermlocation: (LIndex: number) => {
            const vLocation = state.json_bms_sponsor_location_list[LIndex].value;
            const vNewLocation = {
                ddl_payment_term_id: vLocation.ddl_payment_term_id,
                ddl_payment_method_id: vLocation.ddl_payment_method_id,
                ddl_price_list_id: vLocation.ddl_price_list_id,
                ddl_sales_person_id: vLocation.ddl_sales_person_id,
                txt_credit_limit_invoice: vLocation.txt_credit_limit_invoice ?? '',
                txt_credit_limit_total: vLocation.txt_credit_limit_total ?? '',
                txt_invoice_approval_limit: vLocation.txt_invoice_approval_limit,
                swt_credit_check: vLocation.swt_credit_check,
                swt_force_price_list: vLocation.swt_force_price_list,
                sponsor_location_org_assignment_id: vLocation.sponsor_location_org_assignment_id,
                txt_reg_no: vLocation.txt_reg_no ?? '',
                txt_gst_number: vLocation.txt_gst_number ?? '',
                ddl_payable_tax_code_id: vLocation.ddl_payable_tax_code_id,
                hdn_revenue_account_id: vLocation.hdn_revenue_account_id,
                hdn_receivable_account_id: vLocation.hdn_receivable_account_id,
                txt_account_description: vLocation.txt_account_description ?? '',
                txt_revenue_account: vLocation.txt_revenue_account ?? '',
                txt_receivable_account: vLocation.txt_receivable_account ?? '',
            };
            return vNewLocation;
        },
        getBanklocation: (LIndex: number) => {
            const vLocation = state.json_bms_sponsor_location_list[LIndex].value;
            const vNewLocation = {
                sponsor_bank_id: vLocation.sponsor_bank_id,
                txt_bank_account_name: vLocation.txt_bank_account_name ?? "",
                txt_bank_account_no: vLocation.txt_bank_account_no ?? '',
                ddl_bank_name_id: vLocation.ddl_bank_name_id,
                ddl_branch_name: vLocation.ddl_branch_name,
                txt_bank_number: vLocation.txt_bank_number ?? '',
                txt_branch_code: vLocation.txt_branch_code ?? '',
                txt_ifsc_code: vLocation.txt_ifsc_code ?? '',
                txt_micr_code: vLocation.txt_micr_code ?? '',
                txt_swift_code: vLocation.txt_swift_code ?? '',
                txt_routing_no: vLocation.txt_routing_no ?? '',
                txt_upi_id: vLocation.txt_upi_id ?? '',
                txt_branch_address1: vLocation.txt_branch_address1 ?? '',
                txt_branch_address2: vLocation.txt_branch_address2 ?? '',
                ddl_bankdetails_country_id: vLocation.ddl_bankdetails_country_id,
                ddl_bankdetails_state_id: vLocation.ddl_bankdetails_state_id,
                ddl_bankdetails_district_id: vLocation.ddl_bankdetails_district_id,
                ddl_bankdetails_city_id: vLocation.ddl_bankdetails_city_id,
                txt_bankdetails_pincode: vLocation.txt_bankdetails_pincode ?? '',
                swt_bankdetails_status: vLocation.swt_bankdetails_status,
            };
            return vNewLocation;
        },
        getDiscountlocation: (LIndex: number) => {
            const vLocation = state.json_bms_sponsor_location_list[LIndex].value;
            const vNewLocation = {
                ddl_department_group_id: vLocation.ddl_department_group_id,
                ddl_department_id: vLocation.ddl_department_id,
                ddl_discount_code_ipd_id: vLocation.ddl_discount_code_ipd_id,
                ddl_discount_code_opd_id: vLocation.ddl_discount_code_opd_id,
                dt_effect_date_from: vLocation.dt_effect_date_from,
                dt_effect_date_to: vLocation.dt_effect_date_to,
                swt_discountrule_status: vLocation.swt_discountrule_status,
                sponsor_discount_id: vLocation.sponsor_discount_id,
            };
            return vNewLocation;
        },

        setjson_bms_sponsor_location_list: (pindex: number, pjson_bms_sponsor_location_list: ISponsorlocList) => {
            if (state.json_bms_sponsor_location_list.value[pindex]) {
                if (state.json_bms_sponsor_location_list[pindex] && pjson_bms_sponsor_location_list) {
                    state.json_bms_sponsor_location_list[pindex].merge(pjson_bms_sponsor_location_list)
                }
            }

        },

        //Has been called on section against sponsor API
        bulkSetJson_bms_sponsor_location_list: async (pjson_bms_sponsor_location_list: ISponsorlocList[]) => {
            if (pjson_bms_sponsor_location_list) {
                const cBulkLocationList = pjson_bms_sponsor_location_list.map((mItem: ISponsorlocList) => ({ ...mItem, sponsor_reference_id: state.common_reference_id.reference_id.value, reference_id: uuidv4() }));
                state.json_bms_sponsor_location_list.set(cBulkLocationList);
            }
        },
        add_bms_sponsor_location_list: async (pindex: number, pjson_bms_sponsor_location_list: ISponsorlocList) => {
            state.json_bms_sponsor_location_list.set((p: ISponsorlocList[]) => {
                pjson_bms_sponsor_location_list.sponsor_reference_id = state.common_reference_id.reference_id.value;
                p.push(pjson_bms_sponsor_location_list);
                return p;
            })
            return state.json_bms_sponsor_location_list.value.length
        },

        deleteLocationFromLocationList: async (DIndex: number) => {
            debugger;
            state.json_bms_sponsor_location_list.set(p => {
                p.splice(DIndex, 1);
                return p;
            })
        },
        deleteLocationFromContactList: async (DIndex: number) => {
            // debugger;
            state.json_bms_contact_info_list.set(p => {
                p.splice(DIndex, 1);
                return p;
            })
        },
        deleteLocationFromDiscountList: async (DIndex: number) => {
            // debugger;
            state.json_bms_discount_rule.set(p => {
                p.splice(DIndex, 1);
                return p;
            })
        },
        deleteLocationFromTermList: async (DIndex: number) => {
            // debugger;
            state.json_terms_note_list.set(p => {
                p.splice(DIndex, 1);
                return p;
            })
        },

        //For New contact 
        addjson_bms_contact_info_list: (pindex: number, pjson_bms_contact_info_list: ISponsorlocList) => {
            state.json_bms_contact_info_list.set(p => {
                pjson_bms_contact_info_list.sponsor_reference_id = state.common_reference_id.reference_id.value;
                pjson_bms_contact_info_list.reference_id = uuidv4();
                pjson_bms_contact_info_list.location_reference_id = state.json_bms_sponsor_location_list[pindex].value.reference_id;
                p.push(pjson_bms_contact_info_list);
                return p;
            })
        },

        addUpdatejson_terms_note_list: async (locationIndex: number, locationReference_id: string, termNotesList: Itermnotes[]) => {
            if (!locationReference_id) {
                return null;
            }

            if (termNotesList) {
                state.json_terms_note_list.set((p) => {
                    const a = p.filter((dItem) => dItem.location_reference_id !== locationReference_id);
                    if (termNotesList && termNotesList.length > 0) {

                        a.push(...termNotesList);
                    }
                    return a;
                });
            }
        },

        getjson_terms_note_list: () => state.json_terms_note_list.value,

        getTermNotes: (locationReferenceId: string, locationIndex: number) => {
            if (!locationReferenceId) {
                return null;
            }
            const locationTermNotes = state.json_terms_note_list.value.filter(x => x.location_reference_id === locationReferenceId)
            if (locationTermNotes && locationTermNotes.length < 1) {
                return null;
            }
            const termNotesData = locationTermNotes?.map((term) => ({
                reference_id: term.reference_id,
                sponsor_location_term_note_id: term.sponsor_location_term_note_id,
                term_note_id: term.term_note_id,
                term_type: term.term_type,
                term_notes: term.term_notes,
                term_format: term.term_format,
                default_display_on_print: term.default_display_on_print,
                effective_from: term.effective_from,
                effective_to: term.effective_to,
                sponsor_location_id: term.sponsor_location_id,
                location_reference_id: term.location_reference_id,
            }));
            return termNotesData;
        },
        //For API to Store in Bulk
        bulkSetAllTemList: async (pindex: number, termNotesList: Itermnotes[]) => {
            if (termNotesList) {
                const c_location_reference_id = state.json_bms_sponsor_location_list[pindex].value.reference_id;
                const VtermNotesList = termNotesList.map((mItem: Itermnotes) => ({ ...mItem, location_reference_id: c_location_reference_id, reference_id: uuidv4() }))
                state.json_terms_note_list.set((p) => {
                    const a = p.filter((dItem) => dItem.location_reference_id !== c_location_reference_id);
                    for (const d of VtermNotesList) {
                        a.push(d);
                    }
                    return a;
                });
            }
        },
        //For API to Store in Bulk
        bulkSetAllContactTabList: async (pindex: number, pjson_bms_contact_info_list: IcontactList[]) => {
            if (pjson_bms_contact_info_list) {
                const c_location_reference_id = state.json_bms_sponsor_location_list[pindex].value.reference_id;
                const vPjson_bms_contact_info_list = pjson_bms_contact_info_list.map((mItem: IcontactList) => ({ ...mItem, location_reference_id: c_location_reference_id, sponsor_reference_id: state.common_reference_id.reference_id.value, reference_id: uuidv4() }))
                state.json_bms_contact_info_list.set((p) => {
                    const a = p.filter((dItem) => dItem.location_reference_id !== c_location_reference_id);
                    for (const d of vPjson_bms_contact_info_list) {
                        a.push(d);
                    }
                    return a;
                })
            }
        },

        getjson_bms_contact_info_list: () => state.json_bms_contact_info_list.value,
        getContactList: (location_reference_id: string) => {

            if (!location_reference_id) {
                return null
            }
            const vLocWiseContactList = state.json_bms_contact_info_list.value.filter(x => x.location_reference_id === location_reference_id)
            if (vLocWiseContactList && vLocWiseContactList.length < 1) {
                return null
            }
            const vNewContact = vLocWiseContactList?.map((vContact) => ({
                sponsor_location_contact_card_id: +new Date(),
                sponsor_location_contact_id: vContact.sponsor_location_contact_id,
                ddl_contact_name_salutation_id: vContact.ddl_contact_name_salutation_id,
                swt_contact_for_all_location: vContact.swt_contact_for_all_location,
                txt_contact_name: vContact.txt_contact_name,
                txt_designation: vContact.txt_designation,
                txt_job_title: vContact.txt_job_title,
                txt_contact_number: vContact.txt_contact_number,
                txt_alternate_contact_number: vContact.txt_alternate_contact_number,
                txt_fax_number: vContact.txt_fax_number,
                txt_contactinfo_email: vContact.txt_contactinfo_email,
                txt_role_discription: vContact.txt_role_discription,
                swt_contactinfo_status: vContact.swt_contactinfo_status,
                sponsor_reference_id: vContact.sponsor_reference_id,
                sponsor_id: vContact.sponsor_id,
                location_reference_id: vContact.location_reference_id,
                txt_status: vContact.swt_contactinfo_status ? "Active" : "Inactive",
                reference_id: vContact.reference_id
            }))
            return vNewContact;
        },
        setjson_bms_contact_info_list: (location_reference_id: string, contact_reference_id: string, pjson_bms_contact_info: IcontactList) => {
            if (!location_reference_id) {
                return null
            }
            if (!contact_reference_id) {
                return null
            }
            state.json_bms_contact_info_list.set(p => {

                const vContactToBeUpdate = p.findIndex(x => x.location_reference_id === location_reference_id && x.reference_id === contact_reference_id);
                if (vContactToBeUpdate >= 0) {
                    p[vContactToBeUpdate] = pjson_bms_contact_info
                }
                return p;
            })
        },
        addjson_bms_discount_rule: (pindex: number, pjson_bms_discount_rule: IDiscountRules[]) => {
            state.json_bms_discount_rule.set(p => {
                for (const d of pjson_bms_discount_rule) {
                    d.sponsor_reference_id = state.common_reference_id.reference_id.value;
                    d.reference_id = uuidv4();
                    d.location_reference_id = state.json_bms_sponsor_location_list[pindex].value.reference_id;
                    p.push(d)
                }
                return p;
            })
        },

        bulkSetAllDiscountRuleTabList: async (pindex: number, pjson_bms_discount_rule: IDiscountRules[]) => {
            if (pjson_bms_discount_rule) {
                const c_location_reference_id = state.json_bms_sponsor_location_list[pindex].value.reference_id;
                const vPjson_bms_discount_rule = pjson_bms_discount_rule.map((mItem: IDiscountRules) => ({ ...mItem, location_reference_id: c_location_reference_id, sponsor_reference_id: state.common_reference_id.reference_id.value, reference_id: uuidv4() }))
                state.json_bms_discount_rule.set((p) => {
                    const a = p.filter((dItem) => dItem.location_reference_id !== c_location_reference_id);
                    for (const d of vPjson_bms_discount_rule) {
                        a.push(d);
                    }
                    return a;
                })
            }
        },
        getjson_bms_discount_rule: () => state.json_bms_discount_rule.value,
        getDiscountRuleList: (location_reference_id: string) => {
            if (!location_reference_id) {
                return null
            }
            const vLocWiseDiscountList = state.json_bms_discount_rule.value.filter(x => x.location_reference_id === location_reference_id)
            if (vLocWiseDiscountList && vLocWiseDiscountList.length < 1) {
                return null
            }
            const vNewDiscount = vLocWiseDiscountList?.map((vDiscount) => ({
                ...vDiscount,
            }))
            return vLocWiseDiscountList;
        },
        setjson_bms_discount_rule: (location_reference_id: string, discount_reference_id: string, pjson_bms_discount_rule: IDiscountRules) => {
            if (!location_reference_id) {
                return null
            }
            if (!discount_reference_id) {
                return null
            }
            state.json_bms_discount_rule.set(p => {

                const vDiscountToBeUpdate = p.findIndex(x => x.location_reference_id === location_reference_id && x.reference_id === discount_reference_id);
                if (vDiscountToBeUpdate >= 0) {
                    p[vDiscountToBeUpdate] = pjson_bms_discount_rule
                }
                return p;
            })
        },

    }


}

