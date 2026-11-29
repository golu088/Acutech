import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { IGroupDiseaseFormTabDetails } from "../hcs_disease_group_form/Ihcs_disease_form_group_section";
import { IDiseaseGroupListTabDetails } from "../hcs_disease_group_list/Ihcs_disease_group_list_section";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

export interface IDiseaseFormTabs {
  tab_disease?: IDiseaseFormTabDetails | undefined;
}

export interface IDiseaseFormColumnDetails {
  ddl_disease_group?: ISegmentColumnValue;
  txt_disease_name?: ISegmentColumnValue;
  txt_disease_code?: ISegmentColumnValue;
  txt_disease_display_name?: ISegmentColumnValue;
  txt_seq_no?: ISegmentColumnValue;
  txt_discription?: ISegmentColumnValue;
  ddl_severity?: ISegmentColumnValue;
  swt_status?: ISegmentColumnValue;
  swt_prescriptions?: ISegmentColumnValue;
}
export type IDiseaseFormTabDetails = {
  columns?: IDiseaseFormColumnDetails;
} & ISegmentTabs;

export interface IProps {
  tab_disease: IDiseaseFormTabDetails | undefined;
  tab_disease_group_form: IGroupDiseaseFormTabDetails | undefined;
  tab_disease_group_list: IDiseaseGroupListTabDetails | undefined;
  disease_id: number | string | null;
}

export interface IDiseaseSectionProps {
  disease_id: number | string | null;
  userPermission: IPermissionData | undefined;
}
export interface IDiseaseDefault {
  title?: string;
  disease_id: number | string | null;
  ddl_disease_group?: string | undefined;
  txt_disease_name?: string | undefined;
  txt_disease_code?: string | undefined;
  txt_disease_display_name?: string | undefined;
  txt_seq_no?: string | undefined;
  txt_icd10_code?: string | undefined;
  txt_discription?: string | undefined;
  ddl_severity?: string | undefined;
  swt_status?: boolean | undefined;
  swt_prescriptions?: boolean | undefined;
}
