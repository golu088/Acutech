import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IDiseaseGroupData, IGroupDiseaseFormTabDetails } from "../hcs_disease_group_form/Ihcs_disease_form_group_section";

export interface IDiseaseGroupListTabs {
    tab_disease_group_list?: IDiseaseGroupListTabDetails | undefined;
}
export interface IDiseaseGroupListColumnDetails {
    tab_disease_group_list?: ISegmentColumnValue,
    lbl_disease_group_name?: ISegmentColumnValue,
    lbl_disease_group_code?: ISegmentColumnValue,
    lbl_description?: ISegmentColumnValue,
    lbl_status?: ISegmentColumnValue,
    lbl_edit?: ISegmentColumnValue
}
export type IDiseaseGroupListTabDetails = {
    columns?: IDiseaseGroupListColumnDetails

} & ISegmentTabs;

export interface IProps {
    tab_disease_group_list: IDiseaseGroupListTabDetails | undefined
    tab_disease_group: IGroupDiseaseFormTabDetails | undefined,
    onEdit?: (data: IDiseaseGroupData | undefined) => void

}

export interface IGroupDiseaseDefault {
    txt_disease_group_name?: string | null | undefined;
    txt_group_code?: string | null;
    swt_status?: boolean | null;
    discription?: string | null;

}
export interface IDiseaseGroupListData {
    disease_group_code: string,
    disease_group_description: string,
    disease_group_id: number,
    disease_group_name: string,
    status: boolean
}