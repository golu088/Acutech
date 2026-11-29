import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ReactNode } from "react";

export interface IAntibioticsListTabs {
    tab_antibiotic_list?: IAntibioticListColumnTabDetails;
}

export interface IAntibioticListColumnDetails {
    tab_antibiotic_list?: ISegmentColumnValue,
    lbl_anti_medicine_list_code?: ISegmentColumnValue,
    lbl_anti_medicine_list_name?: ISegmentColumnValue,
    lbl_status?: ISegmentColumnValue,
    lbl_sequenceno?: ISegmentColumnValue,
    lbl_edit?: ISegmentColumnValue
}

export type IAntibioticListColumnTabDetails = {
    columns?: IAntibioticListColumnDetails;
} & ISegmentTabs;


export interface IProps {
    tab_antibiotic_list?: IAntibioticListColumnTabDetails | undefined;
    medicineList: {
        title: ReactNode; data: Ilist[]
    }
    isLoading: boolean;
}
export interface Ilist {
    anti_medicine_list_code?: string
    anti_medicine_list_id?: number
    anti_medicine_list_name?: string
    status?: boolean
    title?: string
}