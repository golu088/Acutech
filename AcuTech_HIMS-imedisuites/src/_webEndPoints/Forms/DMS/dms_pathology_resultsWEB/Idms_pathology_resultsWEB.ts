export interface TestResultDetail {
    result: string;
    uom: string;
    comm_itm_id: number;
}


export interface IPathologyNumericResults {
    report_date: string;
    billingDate: string;
    patient_test_result_id: number;
    billing_header_id: number;
    ssn: string;
    details: TestResultDetail[];
}
