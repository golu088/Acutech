export interface ICollectedSampleData {
    sample_collection_line_id?: number;
    sample_number?: string | null;
    collection_on?: string;
    billing_line_id?: number;
    requisition_line_id?: number | null;
    patient_name?: string;
    reg_no?: string;
    gender?: string;
    age?: string;
    doctor_code?: string | null;
    doctor_name?: string | null;
    department_name?: string;
    reference_date?: string;
    reference_number?: string;
    source_type?: string;
    result_entry_status?: string | null;
    user_name?: string;
    user_gender?: string | null;
    billing_header_id?: number;
    requisition_header_id?: number | null;
    status?: string;
    status_id?: number;
    sample_collection_header_id?: number
}

export interface ICollectionTestCategoriesList {
    test_category_id: number,
    test_category_name: string,
    item_name: string

}
