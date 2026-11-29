import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IDiseaseGroupListData } from "../hcs_disease_group_list/Ihcs_disease_group_list_section";
import { IRefetchDiseaseGroupListRef } from "../hcs_disease_form/hcs_disease_form_segment";

export interface IGroupDiseaseFormTabs {
    tab_disease_group?: IGroupDiseaseFormTabDetails;
}
export interface IGroupDiseaseFormColumnDetails {
    txt_disease_group_name?: ISegmentColumnValue,
    txt_group_code?: ISegmentColumnValue,
    swt_status?: ISegmentColumnValue,
    txt_description?: ISegmentColumnValue,
}
export type IGroupDiseaseFormTabDetails = {
    columns?: IGroupDiseaseFormColumnDetails

} & ISegmentTabs;
export interface IProps {
    refetchDiseaseGroupListRef?: React.RefObject<IRefetchDiseaseGroupListRef | null>
    // refetchDiseaseGroupListRef?: IDiseaseGroupListData;
    tab_disease_group: IGroupDiseaseFormTabDetails | undefined,
    data?: IDiseaseGroupData | undefined,

}
export interface IDiseaseGroupData {
    disease_group_id: number
    disease_group_name: string
    disease_group_description: string
    disease_group_code: string
    status: boolean
}
export interface IGroupDiseaseDefault {
    disease_group_id?: number | undefined;
    txt_disease_group_name: string | undefined;
    txt_group_code: string | undefined;
    swt_status: boolean | undefined;
    txt_description: string | undefined;
}