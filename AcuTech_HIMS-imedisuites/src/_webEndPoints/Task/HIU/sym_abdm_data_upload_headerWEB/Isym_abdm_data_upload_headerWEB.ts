export interface IGetAbdmDataUploadHeaderListEP {
  abdm_data_upload_header_id: number;
  transaction_number: string;
  transaction_date: string;      
  transaction_type: string;      
  abha_number: string | null;
  abha_address: string | null;
  patient_reference_number: string | null;
  patient_reference_type: string;  
  hip: string;
  ssn: string;
  patient_name: string;
  Cell_phone: string;
  date_of_birth: string;           
  gender: string;
  age: string;                   
  status_date_time: string;      
  status_remark: string;           
  last_sync_remarks: string | null;
  hi_types: string | null;
}


export interface IGetAbdmDataUploaderCountEP {
rts_count: number;
submitted_count: number;
failed_count: number;
success_count: number;
}
