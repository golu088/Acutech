
import { hookstate, useHookstate } from '@hookstate/core';
import { devtools } from '@hookstate/devtools';
import { v4 as uuidv4 } from "uuid";
import { merge } from 'lodash';
import { ICustomer } from '@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB';
import { ICustomerData } from './hcs_patient_sponsor_details_segment';

export interface IsponsorListDetail {
    reference_id?: string;
    plan_reference_id?: string;
    tpa_reference_id?: string;
    customer_id?: number
    customer_name?: string
    patient_id?: number;
    patient_encounter_id?: number;
    encounter_billed_to_id?: number;
    patient_reference_id?: string;
    txt_type?: string;
    txt_plan_no?: string;
    txt_policy_no?: string;
    txt_group_no?: string;
    txt_id_no?: string;
    txt_insrd_person?: string;
    ddl_rel_with_patient_id?: null,
    txt_pod_no?: string;
    txt_phs_id?: string;
    txt_ccn_no?: string;
    txt_claim_no?: string;
    dt_pod_date?: Date | null,
    txt_icard_no?: string;
}
export interface IAuthorized {
    authorized_reference_id?: string;
    txt_authorized_amount?: number;
    txt_reference_no?: string;
    dt_authorized_date?: Date | null;
    dt_reference_date?: Date | null;
    txt_authorization_remark?: string;
    plan_reference_id?: string;
    patient_reference_id?: string;
    patient_id?: number;
    patient_encounter_id?: number;
    encounter_billed_to_id?: number;
    source?: string;
    tpa_reference_id?: string;
    patient_authorization_id?: string
    status?: string
    txt_cancel_remark?: string
}
export interface Iplan {
    customer_id?: number;
    customer_type_code?: string;
    customer_number?: string;
    customer_name?: string;
    customer_description?: string | null,
    photo_base64?: string | null,
    status_new?: boolean,
    tpa_reference_id?: string;
    patient_sponsor_detail_reference_id?: string;
    encounter_billed_to_id?: number;
}
interface IstoreDefault {
    common_reference_id: {
        reference_id?: string
    },
    json_sponsor_detail_list: IsponsorListDetail[],
    json_authorized_detail_list: IAuthorized[],
    json_plan_reference_id: Iplan[],
}
const storeDefault: IstoreDefault = {
    common_reference_id: {
        reference_id: uuidv4(),
    },
    json_authorized_detail_list: [],
    json_sponsor_detail_list: [],
    json_plan_reference_id: []
}

const intitialstate = hookstate(storeDefault, devtools({ key: 'settings-patient_sponsor' }));
export const useStoreSection = () => {
    const state = useHookstate(intitialstate);
    return {
        clearStoreAll: async () => {
            state.set({
                common_reference_id: { reference_id: uuidv4() },
                json_sponsor_detail_list: [],
                json_authorized_detail_list: [],
                json_plan_reference_id: []
            });
        },
        setNewCommon_reference_id: async () => {
            state.common_reference_id.set({ reference_id: uuidv4() })
        },
        getcommon_reference_id: () => state.common_reference_id.value,
        getjson_sponsor_detail_list: () => state.json_sponsor_detail_list.value,
        deletejson_sponsor_detail_list: async () => { state.json_sponsor_detail_list.set([]) },
        deletejson_authorized_detail_list: async () => {
            console.trace("🔴 FULL CLEAR - json_authorized_detail_list");
            state.json_authorized_detail_list.set([])
        },

        getPlanByIndex: (planID: string) => {
            // debugger;
            if (!planID) {
                return null
            }
            const matchedPlan = state.json_sponsor_detail_list.value.filter(plan => plan?.plan_reference_id === planID);
            if (!matchedPlan) {
                return null
            }
            if (matchedPlan) {
                const vNewPlan = matchedPlan?.map((vPlan) => ({
                    reference_id: vPlan?.reference_id,
                    txt_icard_no: vPlan?.txt_icard_no,
                    txt_id_no: vPlan?.txt_id_no,
                    txt_insrd_person: vPlan?.txt_insrd_person,
                    txt_phs_id: vPlan?.txt_phs_id,
                    txt_plan_no: vPlan?.txt_plan_no,
                    txt_pod_no: vPlan?.txt_pod_no,
                    txt_policy_no: vPlan?.txt_policy_no,
                    txt_type: vPlan?.txt_type,
                    txt_group_no: vPlan?.txt_group_no,
                    ddl_rel_with_patient_id: vPlan?.ddl_rel_with_patient_id,
                    txt_ccn_no: vPlan?.txt_ccn_no,
                    txt_claim_no: vPlan?.txt_claim_no,
                    dt_pod_date: vPlan?.dt_pod_date,
                    patient_reference_id: vPlan?.patient_reference_id
                }))
                return vNewPlan;
            }
            // return null;
        },
        setjson_sponsor_detail_list: (pindex: number, pjson_sponsor_detail_list: IsponsorListDetail) => {
            if (state.json_sponsor_detail_list.value[pindex]) {
                if (state.json_sponsor_detail_list[pindex] && pjson_sponsor_detail_list) {
                    state.json_sponsor_detail_list[pindex].merge(pjson_sponsor_detail_list);
                }
            }
        },
        getjson_plan_reference_id: () => state.json_plan_reference_id.value,
        setjson_plan_reference_id: (pindex: number, pjson_plan_reference_id: Iplan[]) => {
            // state.json_plan_reference_id.merge(pjson_plan_reference_id)
            state.json_plan_reference_id.set(pjson_plan_reference_id)
        },
        // bulkSetAllPlanDetail: async (pjson_sponsor_detail_list: IsponsorListDetail[]) => {
        //     // alert(JSON.stringify(pjson_sponsor_detail_list.length))
        //     if (pjson_sponsor_detail_list) {
        //         const Vtpa_reference_id = state.json_plan_reference_id?.value
        //         const Vjson_plan_details = pjson_sponsor_detail_list.map((mItem, index) => ({
        //             ...mItem,
        //             patient_reference_id: state.common_reference_id.value.reference_id,
        //             plan_reference_id: uuidv4() ?? '',
        //             tpa_reference_id: Vtpa_reference_id[index]?.tpa_reference_id ?? ''
        //         }));
        //         state.json_sponsor_detail_list.set(Vjson_plan_details);

        //     };

        // },
        // store.ts
        bulkSetAllPlanDetail: async (pjson_sponsor_detail_list: IsponsorListDetail[]) => {
            if (pjson_sponsor_detail_list) {
                const cleaned = (pjson_sponsor_detail_list ?? []).filter(Boolean);
                const Vtpa_reference_id = state.json_plan_reference_id?.value
                const Vjson_plan_details = cleaned.map((mItem, index) => ({
                    ...mItem,
                    customer_name: mItem?.customer_name ?? '',
                    patient_reference_id: state.common_reference_id.value.reference_id,
                    plan_reference_id: uuidv4() ?? '',
                    tpa_reference_id: Vtpa_reference_id[index]?.tpa_reference_id ?? ''
                }));
                state.json_sponsor_detail_list.set(Vjson_plan_details);
            }
        },
        // add_json_sponsor_detail_list: async (customerData: ICustomerData[], pjson_sponsor_detail_list: IsponsorListDetail) => {
        //     const filteredData = customerData.length > 0 ? customerData.map(customer => {

        //         const sponsorDetail = state?.json_sponsor_detail_list?.value.find(
        //             detail => detail.customer_name === customer.customer_name
        //         );
        //         if (sponsorDetail) {
        //             return merge({}, customer, sponsorDetail);
        //         }
        //         return null;
        //     }).filter(item => item !== null) : [];


        //     let eIndex = state.json_sponsor_detail_list.value.findIndex(x => x.customer_name === pjson_sponsor_detail_list.customer_name) ?? -1;

        //     if (eIndex != -1) {
        //         state.json_sponsor_detail_list.set(filteredData ?? [])
        //     } else {
        //         if (customerData.length === 0 && []) {
        //             state.json_sponsor_detail_list.set([])
        //         }
        //         if (customerData.length > 0) {
        //             state.json_sponsor_detail_list.set((p: IsponsorListDetail[]) => {
        //                 pjson_sponsor_detail_list.patient_reference_id = state.common_reference_id.value.reference_id;
        //                 p.push(pjson_sponsor_detail_list);
        //                 return p;
        //             })
        //         }
        //     }

        //     return state.json_sponsor_detail_list.value.length
        // },

        add_json_sponsor_detail_list: async (customerData: ICustomerData[], pjson_sponsor_detail_list: IsponsorListDetail) => {
            const filteredData = customerData.length > 0 ? customerData.map(customer => {
                const sponsorDetail = state?.json_sponsor_detail_list?.value.find(
                    detail => detail?.customer_name === customer?.customer_name
                );
                if (sponsorDetail) {
                    return merge({}, customer, sponsorDetail) as IsponsorListDetail;
                }
                return null;
            }).filter((item): item is IsponsorListDetail => item !== null) : [];

            let eIndex = state.json_sponsor_detail_list.value.findIndex(x => x?.customer_name === pjson_sponsor_detail_list?.customer_name);

            if (eIndex != -1) {
                state.json_sponsor_detail_list.set(filteredData);
            } else {
                if (customerData.length === 0) {
                    state.json_sponsor_detail_list.set([]);
                }
                if (customerData.length > 0) {
                    state.json_sponsor_detail_list.set((p: IsponsorListDetail[]) => {
                        pjson_sponsor_detail_list.patient_reference_id = state.common_reference_id.value.reference_id;
                        p.push(pjson_sponsor_detail_list);
                        return p;
                    });
                }
            }

            return state.json_sponsor_detail_list.value.length;
        },

        add_json_sponsor_detail_single_tab: async (customerData: ICustomerData[], pjson_sponsor_detail: IsponsorListDetail) => {
            // alert("single_tab")
            if (!customerData || customerData.length === 0 || !customerData[0]?.customer_id || customerData[0]?.customer_id === 0) {
                state.json_sponsor_detail_list.set([]);  // clear karo
                return 0;
            }
            let eIndex = state.json_sponsor_detail_list.value.findIndex(x => x.customer_id === pjson_sponsor_detail.customer_id);
            if (eIndex >= 0) {
                // if (customerData === null && []) {
                state.json_sponsor_detail_list.set([])
                // }
            } else {
                if (customerData.length >= 0 && customerData[0]?.customer_id !== 0) {
                    state.json_sponsor_detail_list.set((p: IsponsorListDetail[]) => {
                        if (eIndex === -1) {
                            const vjson_sponsor_detail_list = [];
                            pjson_sponsor_detail.patient_reference_id = state.common_reference_id?.value.reference_id;
                            vjson_sponsor_detail_list.push(pjson_sponsor_detail);
                            return vjson_sponsor_detail_list;
                        } else {
                            const vjson_sponsor_detail_list = p;
                            pjson_sponsor_detail.patient_reference_id = state.common_reference_id?.value.reference_id;
                            vjson_sponsor_detail_list.push(pjson_sponsor_detail);
                            return vjson_sponsor_detail_list;
                        }
                    });

                    state.json_authorized_detail_list.set(p => {
                        p = []
                        return p;
                    })
                }
            }
            return state.json_sponsor_detail_list?.value?.length;
        },



        getjson_authorized_detail_list: () => state.json_authorized_detail_list.value,
        getAuthorized: (plan_reference_id: string) => {
            if (!plan_reference_id) {
                return null
            }
            const vPlanWiseAuthoList = state.json_authorized_detail_list.value.filter(x => x.plan_reference_id === plan_reference_id)
            if (vPlanWiseAuthoList && vPlanWiseAuthoList.length < 1) {
                return null
            }
            const vNewAutho = vPlanWiseAuthoList?.map((vAutho) => ({
                authorized_reference_id: vAutho?.authorized_reference_id,
                txt_authorized_amount: vAutho?.txt_authorized_amount,
                txt_reference_no: vAutho?.txt_reference_no,
                dt_authorized_date: vAutho?.dt_authorized_date,
                dt_reference_date: vAutho?.dt_reference_date,
                txt_authorization_remark: vAutho?.txt_authorization_remark,
                patient_reference_id: vAutho?.patient_reference_id,
                plan_reference_id: vAutho?.plan_reference_id,
                encounter_billed_to_id: vAutho?.encounter_billed_to_id,
                patient_id: vAutho?.patient_id,
                patient_encounter_id: vAutho?.patient_encounter_id,
                tpa_reference_id: vAutho?.tpa_reference_id ?? '',
                patient_authorization_id: vAutho?.patient_authorization_id,
                status: vAutho?.status,
                txt_cancel_remark: vAutho?.txt_cancel_remark,
            }))
            return vNewAutho;
        },
        setjson_authorized_detail_list: (pjson_authorized_detail_list: IAuthorized, pindex: number,) => {
            console.trace("🟢 SET ONE - json_authorized_detail_list");
            state.json_authorized_detail_list.set(p => {
                pjson_authorized_detail_list.patient_reference_id = state.common_reference_id.reference_id.value;
                pjson_authorized_detail_list.authorized_reference_id = uuidv4();
                pjson_authorized_detail_list.plan_reference_id = state.json_sponsor_detail_list[pindex].value?.plan_reference_id;
                pjson_authorized_detail_list.tpa_reference_id = state.json_sponsor_detail_list[pindex].value?.tpa_reference_id ?? '';
                p.push(pjson_authorized_detail_list)
                return p;
            })
        },
        updatejson_authorized_detail_list: (authorized_reference_id: string, pjson_authorized_detail_list: IAuthorized, plan_reference_id: string) => {

            if (!plan_reference_id) {
                return null
            }
            if (!authorized_reference_id) {
                return null
            }
            state.json_authorized_detail_list.set(p => {

                const vauthoToBeUpdate = p.findIndex(x => x?.plan_reference_id === plan_reference_id && x.authorized_reference_id === authorized_reference_id);
                if (vauthoToBeUpdate >= 0) {
                    p[vauthoToBeUpdate] = pjson_authorized_detail_list
                }
                return p;
            })

        },

        bulkSetAuthorizedList: async (pindex: number, pPlanId: string, pjson_authorized_detail_list: IAuthorized[]) => {
            console.trace("🟡 BULK SET - json_authorized_detail_list");
            if (pjson_authorized_detail_list) {
                const c_plan_reference_id = state.json_sponsor_detail_list[pindex].value?.plan_reference_id;
                const c_tpa_reference_id = state.json_sponsor_detail_list[pindex].value?.tpa_reference_id ?? '';
                const Vpjson_authorized_detail_list = pjson_authorized_detail_list.map((mItem: IAuthorized) => ({ ...mItem, tpa_reference_id: c_tpa_reference_id ?? '', plan_reference_id: c_plan_reference_id, patient_reference_id: state.common_reference_id.value.reference_id, authorized_reference_id: uuidv4() }))
                state.json_authorized_detail_list.set((p) => {
                    const a = p.filter((dItem) => dItem?.plan_reference_id !== c_plan_reference_id);
                    for (const d of Vpjson_authorized_detail_list) {
                        a.push(d);
                    }
                    return a;
                });
            }
        },

        deleteOneAuthorized: (authorized_reference_id: string, plan_reference_id: string) => {
            const currentList = state.json_authorized_detail_list.get();
            const updatedList = currentList.filter(
                (item) => !(item.authorized_reference_id === authorized_reference_id && item.plan_reference_id === plan_reference_id)
            );
            state.json_authorized_detail_list.set(updatedList);
        },


    }

}