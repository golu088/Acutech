export interface IWebFunction {
    function_number?: string;
    function_name?: string;
    function_description?: string | null;
    function_code?: string | null;
    is_exclude?: boolean | null;
}

export interface IFunctionList {
    function_number?: string;
    function_name?: string;
    function_code?: string;
    function_description?: string;
    is_exclude?: boolean;
    web_page_function_id?: number;
}

export interface ISegment {
    web_page_segment_id?: number;
    sequence_number?: number;
    segment_title?: string;
    segment_code?: string;
    segment_description?: string;
    segment_add_allowed?: boolean;
    segment_update_allowed?: boolean;
    segment_cancel_allowed?: boolean;
    segment_delete_allowed?: boolean;
    segment_print_allowed?: boolean;
    segment_download_allowed?: boolean;
    segment_view_allowed?: boolean;
    user_type_web_page_segment_id?: number;
    function_list?: IFunctionList[];
}

export interface IPermissionData {
    add_allowed?: boolean;
    update_allowed?: boolean;
    cancel_allowed?: boolean;
    delete_allowed?: boolean;
    download_allowed?: boolean;
    print_allowed?: boolean;
    view_allowed?: boolean;
    segment_list?: ISegment[];
    web_functions?: IWebFunction[];
    web_page_url?:string;
}
