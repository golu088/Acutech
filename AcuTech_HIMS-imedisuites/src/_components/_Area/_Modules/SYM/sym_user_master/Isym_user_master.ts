export interface IExcludedFunctions {
  user_exclude_function_id: number;
  web_function_id: number;
  function_number: string;
  function_name: string;
  function_code: string;
  user_id: number | null;
  inactive_flag: 'Y' | 'N';
  read_only: string | null;
  apply_exclude: 'Y' | 'N';
}

export interface IModalUserDetails {
  user_id: number;
  username: string;
  user_full_name: string;
  web_page_name: string;
  profile_name: string;
}