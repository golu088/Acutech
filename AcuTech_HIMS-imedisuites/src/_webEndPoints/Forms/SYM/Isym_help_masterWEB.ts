export interface IHelpContent {
    help_content_sequence_id?: number;
    sequence_number?: number;
    layout_type?: string;
    status?: boolean;
    content_code?: string | null;
}
export interface IHelpContentEntry {
    help_content_sequence_id?: number;
    help_code?: string;
    help_name?: string;
    web_page_name?: string;
}
export interface IInsertUpdateSetUp {

    json_help_setup: string,
    status: boolean,
    user_id: number | null,
    session_id: string,
    language_id: number | null,
    location_id: number | null,
    installation_id: number | null,
    org_id: number | null,
    json_filter: string

}