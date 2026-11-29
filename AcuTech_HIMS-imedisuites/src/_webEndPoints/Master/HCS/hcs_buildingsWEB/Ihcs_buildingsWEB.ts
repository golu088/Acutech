export interface IBuilding {
    building_id?: number;
    txt_building_code?: string;
    txt_building_name?: string;
    txt_building_number?: string | null;
    txt_no_of_floor?: string | null;
    txt_full_address?: string | null;
    upload_documents?: any[];
    floor_list?: IFloor[];
}

export interface IFloor {
    floor_id?: number;
    building_id?: number;
    txt_building_name?: string;
    txt_floor_number?: string;
    txt_floor_code?: string | null;
    txt_sequence_no?: string | null;
    txt_floor_name?: string;
    ddl_facility_type?: string;
    department_id?: number;
    floor_sections_list?: IFloorSection[];
}

export interface IFloorSection {
    floor_section_id?: number;
    txt_building_name?: string;
    txt_floor_name?: string;
    floor_id?: number;
    txt_section_number?: string;
    txt_section_name?: string;
    ddl_section_facility_type?: string;
    department_id?: number;
}
