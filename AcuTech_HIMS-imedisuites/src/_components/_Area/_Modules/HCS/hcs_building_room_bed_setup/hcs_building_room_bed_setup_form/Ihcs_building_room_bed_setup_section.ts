import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";

export interface IBuildingFormTabs {
    tab_supplier_subheader?: IBuildingFormTabDetails | undefined
    tab_building_master?: IBuildingFormTabDetails | undefined;
    tab_floor_master?: IBuildingFormTabDetails | undefined;
    tab_section_master?: IBuildingFormTabDetails | undefined;
    tab_room_master?: IBuildingFormTabDetails | undefined;
    tab_bed_master?: IBuildingFormTabDetails | undefined;
    tab_building_list?: IBuildingFormTabDetails | undefined;
    tab_floor_list?: IBuildingFormTabDetails | undefined
    tab_section_list?: IBuildingFormTabDetails | undefined
    tab_room_list?: IBuildingFormTabDetails | undefined
    tab_bed_list?: IBuildingFormTabDetails | undefined
}

export interface IBuildingFormColumnDetails {
    txt_building_code?: ISegmentColumnValue;
    txt_building_name?: ISegmentColumnValue;
    txt_building_number?: ISegmentColumnValue;
    txt_no_of_floor?: ISegmentColumnValue;
    txt_full_address?: ISegmentColumnValue;
    img_building_image?: ISegmentColumnValue;
    txt_floor_code?: ISegmentColumnValue
    txt_floor_name?: ISegmentColumnValue
    txt_floor_number?: ISegmentColumnValue
    txt_sequence_no?: ISegmentColumnValue
    ddl_facility_type?: ISegmentColumnValue
    btn_floor_submit?: ISegmentColumnValue
    txt_section_name?: ISegmentColumnValue
    txt_section_code?: ISegmentColumnValue
    txt_section_number?: ISegmentColumnValue
    ddl_section_facility_type?: ISegmentColumnValue
    btn_section_submit?: ISegmentColumnValue
    ddl_category?: ISegmentColumnValue
    ddl_room_facility?: ISegmentColumnValue
    txt_room_building_name?: ISegmentColumnValue
    txt_room_code?: ISegmentColumnValue
    txt_room_name?: ISegmentColumnValue
    txt_room_display_name?: ISegmentColumnValue
    txt_room_number?: ISegmentColumnValue
    txt_no_of_bed?: ISegmentColumnValue
    txt_department_name?: ISegmentColumnValue
    txt_description?: ISegmentColumnValue
    swt_status?: ISegmentColumnValue
    btn_room_submit?: ISegmentColumnValue
    img_emargency_exit_plan_image?: ISegmentColumnValue
    txt_bed_code: ISegmentColumnValue
    txt_bed_name: ISegmentColumnValue
    txt_display_name: ISegmentColumnValue;
    txt_bed_no: ISegmentColumnValue;
    ddl_bed_available_for: ISegmentColumnValue
    lbl_current_status: ISegmentColumnValue
    ddl_status: ISegmentColumnValue
    img_bed_photo_image: ISegmentColumnValue
    atc_default_admition_charge: ISegmentColumnValue
    atc_default_bed_charge: ISegmentColumnValue
    atc_default_consultation_charge: ISegmentColumnValue
    atc_default_nursing_charge: ISegmentColumnValue
    txt_location_row: ISegmentColumnValue
    txt_location_column: ISegmentColumnValue
    swt_has_attach_crib_bed: ISegmentColumnValue
    txt_bed_description: ISegmentColumnValue
    btn_bed_submit: ISegmentColumnValue;
    img_bed_emargency_exit_plan_image: ISegmentColumnValue
    lbl_building_code: ISegmentColumnValue
    lbl_building_name: ISegmentColumnValue
    lbl_building_no: ISegmentColumnValue
    lbl_no_of_floor: ISegmentColumnValue
    lbl_full_adress: ISegmentColumnValue
    lbl_building_img: ISegmentColumnValue
    lbl_action: ISegmentColumnValue
    lbl_floor_code?: ISegmentColumnValue
    lbl_floor_name?: ISegmentColumnValue
    lbl_floor_no?: ISegmentColumnValue
    lbl_seq_no?: ISegmentColumnValue
    lbl_facility_type?: ISegmentColumnValue
    lbl_floor_list_action?: ISegmentColumnValue
    lbl_section_name?: ISegmentColumnValue
    lbl_section_number?: ISegmentColumnValue
    lbl_section_facility_type?: ISegmentColumnValue
    lbl_section_action?: ISegmentColumnValue
    lbl_category?: ISegmentColumnValue
    lbl_room_facility?: ISegmentColumnValue
    lbl_room_building_name?: ISegmentColumnValue
    lbl_room_code?: ISegmentColumnValue
    lbl_room_name?: ISegmentColumnValue
    lbl_room_display_name?: ISegmentColumnValue
    lbl_Room_number?: ISegmentColumnValue
    lbl_no_of_bed?: ISegmentColumnValue
    lbl_department_name?: ISegmentColumnValue
    lbl_description?: ISegmentColumnValue
    lbl_status?: ISegmentColumnValue
    lbl_emargency_exit_plan?: ISegmentColumnValue
    lbl_emargency_exit_instruction?: ISegmentColumnValue
    lbl_room_action?: ISegmentColumnValue
    lbl_bed_code?: ISegmentColumnValue
    lbl_bed_name?: ISegmentColumnValue
    lbl_bed_no?: ISegmentColumnValue
    lbl_bed_available_for?: ISegmentColumnValue
    lbl_bed_status?: ISegmentColumnValue
    lbl_default_admission_charge?: ISegmentColumnValue
    lbl_default_bed_charge?: ISegmentColumnValue
    lbl_default_consultation_charge?: ISegmentColumnValue
    lbl_default_nursing_charge?: ISegmentColumnValue
    lbl_location_row?: ISegmentColumnValue
    lbl_location_column?: ISegmentColumnValue
    lbl_crib_bed?: ISegmentColumnValue
    lbl_bed_description?: ISegmentColumnValue
    lbl_bed_photo?: ISegmentColumnValue
    lbl_emergency_exit_plan?: ISegmentColumnValue
    lbl_bed_action?: ISegmentColumnValue
}
export type IBuildingFormTabDetails = {
    columns?: IBuildingFormColumnDetails

} & ISegmentTabs;

export interface IBuildingProps {
    handleOnBuildingSave: () => void;
    setSelectedBuildingCode(txt_building_code: number | null | undefined): unknown;
    setSelectedBuildingName(txt_building_name: string | undefined): unknown;
    tab_building_master: IBuildingFormTabDetails | undefined
}
export interface IFloorProps {
    handleOnFloorSave: () => void;
    floorIndex: number;
    handleOnSelectBuilding: (pBuildingRow: number) => void
    handleOnSelectFloor: (pBuildingRow: number) => void
    buildingIndex?: number;
    tab_floor_list?: IBuildingFormTabDetails
    tab_floor_master: IBuildingFormTabDetails | undefined
}
export interface ISectionProps {
    handleOnSelectFloor: (pBuildingRow: number) => void
    handleOnFloorSectionSave: () => void;
    sectionIndex: number;
    buildingIndex: number;
    floorIndex?: number;
    tab_section_list?: IBuildingFormTabDetails
    handleOnSelectSection: (pSectionRow: number) => void
    tab_section_master: IBuildingFormTabDetails | undefined
}
export interface IRoomProps {
    handleOnRoomSave: (roomListRefetch?: () => Promise<void>) => Promise<void>
    mBuildingName: [];
    buildingIndex: number;
    tab_room_list: IBuildingFormTabDetails;
    roomIndex: number;
    floorIndex: number | undefined;
    sectionIndex?: number;
    handleOnSelectRoom: (pRoomRow: number) => void
    tab_room_master: IBuildingFormTabDetails | undefined
}
export interface IBedProps {
    handleOnBedSave: (bedListRefetch?: () => Promise<void>) => Promise<void>
    floorIndex: number;
    buildingIndex: number
    sectionIndex?: number;
    roomIndex?: number;
    tab_bed_master: IBuildingFormTabDetails | undefined
    tab_bed_list?: IBuildingFormTabDetails | undefined
}