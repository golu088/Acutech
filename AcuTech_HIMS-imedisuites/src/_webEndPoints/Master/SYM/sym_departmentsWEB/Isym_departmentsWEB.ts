export interface IInsertUpdateDepartment {
    json_department: string,
    web_page_url: string,
    status: boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string
}

export interface IInsertUpdateGroupDepartment {
    json_department_group: string,
    web_page_url: string,
    status: boolean,
    user_id: number,
    session_id: string,
    language_id: number,
    location_id: number,
    installation_id: number,
    org_id: number,
    json_filter: string
}


export interface IGetDepartmentList {
    txt_department_code: string,
    department_id: number,
    swt_status: boolean | null,
    txt_department_name: string,
    department_group_code: string
}