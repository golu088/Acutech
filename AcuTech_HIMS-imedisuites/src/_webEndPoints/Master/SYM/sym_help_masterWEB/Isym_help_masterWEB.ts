export interface IInsertUpdateMaster {
    json_help_master: string,
    editor?: string,
    status: boolean,
    user_id: number | null,
    session_id: string,
    language_id: number | null,
    location_id: number | null,
    installation_id: number | null,
    org_id: number | null,
    json_filter: string
}
export interface IInsertUpdateMasterList {

    json_help_master_list: string,
    status: boolean,
    user_id: number | null,
    session_id: string,
    language_id: number | null,
    location_id: number | null,
    installation_id: number | null,
    org_id: number | null,
    json_filter: string | null

}
export interface IHelpMasterList {
    help_code?: string;
    help_id?: number;
    help_long_description?: string | null;
    help_name?: string;
    help_short_description?: string | null;
    module_id?: number;
    module_name?: string;
    status?: boolean;
    web_page_id?: number;
    web_page_name?: string;
}
export interface IHelpContentMasterList {
    content_id?: number;
    content_type?: string;
    content_code?: string;
    content_display_name?: string;
    status?: boolean
}


export interface IHelpSection {
    help_page?: string;
    help_code?: string;
    help_id?: number;
}

export interface IWebPage {
    help_page?: string;
    web_page_id?: number;
    help_section_name?: IHelpSection[];
}

export interface IModule {
    module_id?: number;
    module_name?: string;
    web_pages?: IWebPage[];
}
