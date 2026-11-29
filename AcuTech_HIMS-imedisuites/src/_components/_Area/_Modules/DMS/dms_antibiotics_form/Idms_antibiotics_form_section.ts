import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IAntibioticListColumnTabDetails } from "../dms_antibiotic_medicine_list/Idms_antibiotic_medicine_list_section";

export interface IAntibioticsFormTabs {
    tab_antibiotic_list: IAntibioticListColumnTabDetails | undefined;
    tab_antibiotic_form?: IAntibioticFormColumnTabDetails;

}

export interface IAntibioticFormColumnDetails {
    txt_anti_medicine_list_code?: ISegmentColumnValue,
    txt_anti_medicine_list_name?: ISegmentColumnValue,
    swt_status?: ISegmentColumnValue,
    txt_description?: ISegmentColumnValue,
    ddl_company?: ISegmentColumnValue,
    dt_launchdate?: ISegmentColumnValue,
    txt_sequenceno?: ISegmentColumnValue,
    ddl_classification?: ISegmentColumnValue
}

export type IAntibioticFormColumnTabDetails = {
    columns?: IAntibioticFormColumnDetails;
} & ISegmentTabs;

export interface IAntibioticList {
    description: string | number | undefined,
    quick_code_set_id: number,
    quick_code_value_id: number,
    value: string | undefined
}
export type IData = {
    isValidated: boolean;
    params: IDefaultValue
}
export type IAntibioticRef = {
    InsertUpdateAntibioticMedicineList(): JSON
    getData(): IData,

    submitData(): JSON,
    clearAll(): boolean;

}


export interface IDefaultValue {
    reference_id?: string;
    anti_medi_list_id?: number | null
    txt_anti_medicine_list_code?: number | string | undefined,
    txt_anti_medicine_list_name?: string | undefined,
    ddl_company?: number | string | undefined,
    dt_launchdate?: Date | null | undefined,
    txt_sequenceno?: number | string | undefined,
    ddl_classification?: number | string | undefined,
    swt_status?: boolean,
    txt_description?: number | string | undefined
}
export interface Isaving {
    issaving: boolean
    isNewLoading: boolean
    isSavingLoading: boolean
    sectionKey: string
    isNavigator: boolean
}

export interface IFormData {
    tabs: {
        tab_name: string;
        columns: {
            [key: string]: {
                column_sequence_no: number;
                column_visibility: boolean;
                column_display_name_1: string;
            };
        };

    }[]
}

export type IJsonExportArray = {
    [key: string]: string;
};
