
export interface IGetSystemProfileValuesEP {
  system_profile_id: number;
  system_profile_name: string;
  system_profile_description: string;
  profile_default_value: string;
  profile_defined_value: string;
}


export interface IGetProfileValuesEP {
  profile_id: number;
  profile_code: string;
  profile_defind_value: string;
  profile_default_value: string;
  system_profile_name: string;
}

