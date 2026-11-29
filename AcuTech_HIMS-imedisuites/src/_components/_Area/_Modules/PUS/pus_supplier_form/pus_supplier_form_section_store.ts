
import { IPhoneInput } from '@acutech_lib/PhoneInputRF';
import { hookstate, ImmutableObject, useHookstate } from '@hookstate/core';
import { devtools } from '@hookstate/devtools';
import { v4 as uuidv4 } from "uuid";
import { ISupplierLocationContactDefault } from './pus_supplier_location_contact_info_segment';
import { ISupplierLocationBankDefault } from './pus_supplier_location_bank_details_segment';
import { ISupplierLocationTermDefault } from './pus_supplier_location_term_and_conditions_segment';
import { ISupplierLocationTermNotesDefault } from './pus_supplier_location_term_segment';

export interface ISupplierStore {
    reference_id?: string;
    sequence_no?: number | null;
    supplier_location_id?: number;
    supplier_location_org_assignment_id?: number,
    supplier_location_business_purpose_id?: number
    ddl_country_id?: number | null;
    ddl_state_id?: number | null | undefined;
    ddl_location_city_id?: number | null | undefined;
    txt_location_zip?: string | undefined;
    txt_address_line_one?: string | undefined;
    txt_address_line_two?: string | undefined;
    txt_address_line_three?: string | undefined;
    txt_address_line_four?: string | undefined;
    ddl_district_id?: number | null | undefined;
    txt_location_reference?: string | undefined;
    txt_location_name?: string | undefined;
    txt_location_url?: string | undefined;
    swt_is_primary?: boolean;
    swt_location_status?: boolean;
    txt_gst?: string | undefined;
    txt_authorized_name?: string | undefined;
    txt_contact_number?: IPhoneInput;
    atc_business_purpose?: [{
        supplier_location_id: number,
        quick_code_value_id: number | null,
        description: string | undefined
        quick_code_set_id: number | null | undefined,
        value: string | undefined,
        supplier_location_business_purpose_id: number
    }];
    txt_location_description?: string | undefined;
    ddl_authorized_name_salutation_id?: number | null | undefined
    txt_liability_account?: string | number | undefined;
    txt_advance_account?: string | number | undefined;
    ddl_liability_account_id?: number;
    ddl_advance_account_id?: number,
    ddl_account_description?: number,
    txt_account_description?: string | undefined;
    txt_tax_reg_no?: number | null | undefined;
    ddl_payable_tax_code_id?: number | null | undefined;
    txt_max_invoice_amount?: number | null | undefined;
    txt_po_approval_minimum_amount?: number | null | undefined;
    txt_max_po_amount_limit?: number | null | undefined;
    ddl_default_ship_us_location_id?: number | null | undefined;
    ddl_default_payment_us_location_id?: number | null | undefined;
    swt_po_without_quotation?: boolean | undefined;
    swt_po_approval_required?: boolean | undefined;
    swt_blanket_po_is_allowed?: boolean | undefined;
    swt_invoice_without_po?: boolean | undefined;
    ddl_pay_group_id?: number | null | undefined;
    ddl_payment_term_id?: number | null | undefined;
    ddl_term_date_basis_id?: number | null | undefined;
    ddl_default_payment_method_id?: number | null | undefined;
    ddl_bank_charge_bearer_id?: number | null | undefined;
    swt_advance_payment_allowed?: boolean | undefined;
    swt_hold_payment_for_unmatched_invoice?: boolean | undefined;
    swt_all_payment_hold_flag?: boolean | undefined;
    txt_payment_hold_reason?: string | undefined;
    ddl_invoice_match_option_id?: number | null | undefined;
    txt_over_receipt?: number | null | undefined;
    txt_over_receipt_days?: number | null | undefined;
    txt_under_receipt?: number | null | undefined;
    txt_under_receipt_days?: number | null | undefined;
    contact_info_list?: [{
        reference_id: string | undefined,
        supplier_location_id: number,
        supplier_location_contact_id: number | null | undefined,
        txt_contact_name?: string | undefined;
        txt_designation?: string | undefined;
        txt_job_title?: string | undefined;
        txt_role_description?: string | undefined;
        txt_phone_number1: IPhoneInput;
        txt_phone_number2: IPhoneInput;
        txt_fax_number1?: string | undefined;
        txt_fax_number2?: string | undefined;
        txt_cell_number?: IPhoneInput;
        txt_email?: string | undefined;
    }] | [],
    terms_note_list?: [
        {
            term_note_id?: number | null;
            reference_id?: string;
            term_format?: string;
            supplier_location_term_note_id: number;
            term_type?: string | undefined;
            default_display_on_print: boolean;
            effective_from: Date | string | null;
            effective_to: Date | string | null;
            term_notes: string | undefined;
        }
    ],
    ddl_bank_details_country_id?: number | null | undefined;
    ddl_bank_details_state_id?: number | null | undefined;
    ddl_bank_details_district_id?: number | null | undefined;
    ddl_bank_details_city_id?: number | null | undefined;
    supplier_bank_id?: number | null
    txt_bank_account_name?: string | undefined;
    txt_bank_account_number?: number | null | undefined;
    ddl_bank_id?: number | null | undefined;
    txt_bank_name?: string | undefined;
    txt_bank_number?: number | null | undefined;
    txt_upi_id?: number | null | undefined;
    txt_ifsc_code?: string | undefined;
    txt_bank_address_line1?: string | undefined;
    txt_bank_address_line2?: string | undefined;
    txt_branch_name?: string | undefined;
    txt_branch_code?: string | undefined;
    txt_routing_number?: number | null | undefined;
    txt_bank_details_zip?: string | undefined;
    swt_bank_details_status?: boolean;
    txt_micr_code?: string | undefined;
    txt_swift_code?: string | undefined;
}
const storeDefault: { locationList: ISupplierStore[] } = {
    locationList: [],
};
const intitialstate = hookstate(storeDefault, devtools({ key: 'settings' }));
export const useSupplierSection = () => {
    const state = useHookstate(intitialstate);
    return {
        clearStoreAll: async () => {
            state.set({
                locationList: [],
            });
        },

        add_supplier_location_list: async (pIndex: number, pLocationList: ISupplierStore) => {
            state.locationList.set((p) => {
                p.push(pLocationList);
                return p;
            })
            return state.locationList.value.length
        },
        remove_supplier_location_list: async (pIndex: number, pLocationList: ISupplierStore) => {
            state.locationList.set((p) => {
                const newList = [...p];
                newList[pIndex] = pLocationList;
                return newList;
            });
            return state.locationList.value.length;
        },

        bulkSetLocationTabList: async (pLocationList: ISupplierStore[]) => {

            if (pLocationList) {
                const cBulkLocationList = pLocationList.map((mItem) => ({ ...mItem, reference_id: uuidv4() }));
                state.locationList.set(cBulkLocationList);
            }
        },
        setLocationList: (pIndex: number, supplier_location_id: number, pLocationList: Partial<ISupplierStore | ImmutableObject<ISupplierStore>>) => {
            if (state.locationList.value[pIndex]) {
                if (pLocationList?.contact_info_list) {
                    const contact_info_list = pLocationList.contact_info_list.map((item: ISupplierLocationContactDefault) => ({ ...item, reference_id: uuidv4(), supplier_location_id }))
                    // pLocationList.contact_info_list = contact_info_list
                    pLocationList = { ...pLocationList, contact_info_list };
                }
                if (pLocationList.terms_note_list) {
                    const terms_note_list = pLocationList.terms_note_list.map((item: {
                        term_note_id?: number | null;
                        reference_id?: string;
                        term_format?: string;
                        supplier_location_term_note_id: number;
                        term_type?: string | undefined;
                        default_display_on_print: boolean;
                        effective_from: Date | string | null;
                        effective_to: Date | string | null;
                        term_notes: string | undefined;
                    }) => ({
                        reference_id: uuidv4(), ...item
                    }))
                    pLocationList = { ...pLocationList, terms_note_list };
                    // pLocationList.terms_note_list = terms_note_list
                }
                state.locationList[pIndex].merge(() => pLocationList)
            }
        },

        add_contact_list: (pIndex: number, pContactInfo: ISupplierLocationContactDefault) => {
            if (pContactInfo) {
                state.locationList[pIndex].contact_info_list?.set((p) => {
                    if (p === undefined) {
                        p = [];
                    }
                    if (pContactInfo) {
                        p.push(pContactInfo as never)
                        return p;
                    }
                })

            }
        },

        update_contact_list: (pIndex: number, contact_reference_id?: string, pContactInfo?: ISupplierLocationContactDefault) => {
            if (contact_reference_id && pContactInfo) {
                state.locationList[pIndex].contact_info_list.set((p) => {
                    const vIndex = p?.findIndex(x => x?.reference_id === contact_reference_id)
                    if (p) {
                        p[Number(vIndex)] = pContactInfo;
                        return p;
                    }
                })
            }
        },

        add_term_list: (pIndex: number, pTermList: ISupplierLocationTermNotesDefault[]) => {
            if (pTermList) {
                state.locationList[pIndex].terms_note_list?.set(pTermList)
            }

        },

        getlocationList: () => state.locationList.value,
        getlocationListByIndex: (LIndex: number) => {
            const vLocation: ImmutableObject<ISupplierStore> = state.locationList[LIndex].value;
            const vNewLocation = {
                supplier_location_id: vLocation.supplier_location_id,
                supplier_location_org_assignment_id: vLocation?.supplier_location_org_assignment_id,
                supplier_location_business_purpose_id: vLocation?.supplier_location_business_purpose_id,
                ddl_country_id: vLocation.ddl_country_id,
                ddl_state_id: vLocation.ddl_state_id,
                ddl_district_id: vLocation.ddl_district_id,
                ddl_location_city_id: vLocation.ddl_location_city_id,
                txt_location_zip: vLocation.txt_location_zip,
                txt_address_line_one: vLocation.txt_address_line_one,
                txt_address_line_two: vLocation.txt_address_line_two,
                txt_address_line_three: vLocation.txt_address_line_three,
                txt_address_line_four: vLocation.txt_address_line_four,
                txt_location_name: vLocation.txt_location_name,
                txt_location_reference: vLocation.txt_location_reference,
                txt_location_url: vLocation.txt_location_url,
                swt_is_primary: vLocation.swt_is_primary,
                swt_location_status: vLocation.swt_location_status,
                txt_gst: vLocation.txt_gst,
                txt_authorized_name: vLocation.txt_authorized_name,
                txt_contact_number: vLocation.txt_contact_number,
                atc_business_purpose: vLocation.atc_business_purpose ? vLocation.atc_business_purpose : [],
                txt_location_description: vLocation.txt_location_description,
                ddl_authorized_name_salutation_id: vLocation.ddl_authorized_name_salutation_id
            };
            return vNewLocation;
        },

        deleteLocationFromLocationList: async (DIndex: number) => {
            debugger;
            state.locationList.set(p => {
                p.splice(DIndex, 1);
                return p;
            })
        },

        getTermListByIndex: (LIndex: number) => {
            const vTermCondition: ISupplierLocationTermDefault = state.locationList[LIndex].value;
            const vNewTermCondition = {
                txt_liability_account: vTermCondition.txt_liability_account,
                txt_advance_account: vTermCondition.txt_advance_account,
                txt_tax_reg_no: vTermCondition.txt_tax_reg_no,
                ddl_payable_tax_code_id: vTermCondition.ddl_payable_tax_code_id,
                txt_max_invoice_amount: vTermCondition.txt_max_invoice_amount,
                txt_po_approval_minimum_amount: vTermCondition.txt_po_approval_minimum_amount,
                txt_max_po_amount_limit: vTermCondition.txt_max_po_amount_limit,
                ddl_default_ship_us_location_id: vTermCondition.ddl_default_ship_us_location_id,
                ddl_default_payment_us_location_id: vTermCondition.ddl_default_payment_us_location_id,
                swt_po_without_quotation: vTermCondition.swt_po_without_quotation,
                swt_po_approval_required: vTermCondition.swt_po_approval_required,
                swt_blanket_po_is_allowed: vTermCondition.swt_blanket_po_is_allowed,
                swt_invoice_without_po: vTermCondition.swt_invoice_without_po,
                ddl_pay_group_id: vTermCondition.ddl_pay_group_id,
                ddl_payment_term_id: vTermCondition.ddl_payment_term_id,
                ddl_term_date_basis_id: vTermCondition.ddl_term_date_basis_id,
                ddl_default_payment_method_id: vTermCondition.ddl_default_payment_method_id,
                ddl_bank_charge_bearer_id: vTermCondition.ddl_bank_charge_bearer_id,
                swt_advance_payment_allowed: vTermCondition.swt_advance_payment_allowed,
                swt_hold_payment_for_unmatched_invoice: vTermCondition.swt_hold_payment_for_unmatched_invoice,
                swt_all_payment_hold_flag: vTermCondition.swt_all_payment_hold_flag,
                txt_payment_hold_reason: vTermCondition.txt_payment_hold_reason,
                ddl_invoice_match_option_id: vTermCondition.ddl_invoice_match_option_id,
                txt_over_receipt: vTermCondition.txt_over_receipt,
                txt_over_receipt_days: vTermCondition.txt_over_receipt_days,
                txt_under_receipt: vTermCondition.txt_under_receipt,
                txt_under_receipt_days: vTermCondition.txt_under_receipt_days,
            }
            return vNewTermCondition;
        },
        getTermByIndex: (LIndex: number) => {
            const vTerm = state.locationList[LIndex]?.terms_note_list.value;
            const vTermData = vTerm?.map((term) => ({
                reference_id: term?.reference_id,
                supplier_location_term_note_id: term.supplier_location_term_note_id,
                term_note_id: term.term_note_id,
                term_type: term.term_type,
                term_notes: term.term_notes,
                term_format: term?.term_format,
                default_display_on_print: term.default_display_on_print,
                effective_from: term.effective_from,
                effective_to: term.effective_to
            }));
            return vTermData
        },
        getContactByIndex: (LIndex: number) => {
            const vContact = state.locationList[LIndex]?.contact_info_list.value;
            const vcontactData = vContact?.map((contact) => ({
                reference_id: contact?.reference_id,
                supplier_location_id: contact.supplier_location_id,
                supplier_location_contact_id: contact.supplier_location_contact_id,
                txt_contact_name: contact.txt_contact_name,
                txt_designation: contact.txt_designation,
                txt_job_title: contact.txt_job_title,
                txt_role_description: contact.txt_role_description,
                txt_phone_number1: contact.txt_phone_number1,
                txt_phone_number2: contact.txt_phone_number2,
                txt_fax_number1: contact.txt_fax_number1,
                txt_fax_number2: contact.txt_fax_number2,
                txt_cell_number: contact.txt_cell_number,
                txt_email: contact.txt_email,
            }));
            return vcontactData
        },
        getBankByIndex: (LIndex: number) => {
            const vBank: ISupplierLocationBankDefault = state.locationList[LIndex].value;
            const vNewBank = {
                supplier_bank_id: vBank.supplier_bank_id,
                txt_bank_account_name: vBank.txt_bank_account_name,
                txt_bank_account_number: vBank.txt_bank_account_number,
                ddl_bank_id: vBank.ddl_bank_id,
                txt_bank_number: vBank.txt_bank_number,
                txt_upi_id: vBank.txt_upi_id,
                txt_ifsc_code: vBank.txt_ifsc_code,
                txt_bank_address_line1: vBank.txt_bank_address_line1,
                txt_bank_address_line2: vBank.txt_bank_address_line2,
                txt_branch_name: vBank.txt_branch_name,
                txt_branch_code: vBank.txt_branch_code,
                txt_routing_number: vBank.txt_routing_number,
                ddl_bank_details_country_id: vBank.ddl_bank_details_country_id,
                ddl_bank_details_state_id: vBank.ddl_bank_details_state_id,
                ddl_bank_details_district_id: vBank.ddl_bank_details_district_id,
                ddl_bank_details_city_id: vBank.ddl_bank_details_city_id,
                txt_bank_details_zip: vBank.txt_bank_details_zip,
                swt_bank_details_status: vBank.swt_bank_details_status,
                txt_micr_code: vBank.txt_micr_code,
                txt_swift_code: vBank.txt_swift_code
            }
            return vNewBank;
        },

    }

}