import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IDiseaseListTabs {
    tab_disease_list: IDiseaseListTabDetails | undefined;
}
export interface IDiseaseListColumnDetails {
    tab_disease_list?: ISegmentColumnValue,
    lbl_disease_name?:ISegmentColumnValue,
    lbl_disease_code?: ISegmentColumnValue,
    lbl_seq_no?: ISegmentColumnValue,
    lbl_description?: ISegmentColumnValue,
    lbl_severity?: ISegmentColumnValue,
    lbl_status?: ISegmentColumnValue,
    lbl_showInPricription?: ISegmentColumnValue,
    lbl_edit?:ISegmentColumnValue
}
export type IDiseaseListTabDetails = {
    columns?: IDiseaseListColumnDetails

} & ISegmentTabs;

export interface IProps {
    tab_disease_list: IDiseaseListTabDetails | undefined,
}
export interface IDiseaseListData {
    disease_id: number
    disease_code: string
    disease_name: string
    disease_description: string
    sequence_number: number
    status: boolean
    showInPrescription: boolean
    severity: string
}