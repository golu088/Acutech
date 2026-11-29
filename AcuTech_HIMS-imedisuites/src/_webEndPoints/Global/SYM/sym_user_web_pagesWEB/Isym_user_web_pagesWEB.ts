export interface IGetJobUserWebPagesEP {
  job_profile_master_id: number;
  profile_name: string;
  job_profile_name: string;
  job_profile_description: string | null;
  job_profile_code: string;
  job_profile_display_name: string | null;
  web_page_list?: IJobProfileWebPage[];
  sequence_num: number;
  svg_icon_name: string | null;
  is_show_icon: boolean | null;
  is_only_icon: boolean | null;
  add_allowed: boolean | null;
  cancel_allowed: boolean | null;
  delete_allowed: boolean | null;
  update_allowed: boolean | null;
  view_allowed: boolean | null;

}


export interface IJobProfileWebPage {
  job_profile_display_name: string | null;
  web_page_id: number;
  web_page_title: string;
  web_page_description: string | null;
  web_page_url: string;
  web_page_code: string | null;
  add_allowed: boolean | null;
  update_allowed: boolean | null;
  cancel_allowed: boolean | null;
  delete_allowed: boolean | null;
  print_allowed: boolean | null;
  download_allowed: boolean | null;
  view_allowed: boolean | null;
  web_page_name: string;
  web_page_display_name: string | null;
  is_new: boolean | null;
  new_tag_active_from: string | null;
  new_tag_active_to: string | null;
  web_page_type: string;
  is_display_in_menu: boolean | null;
  sequence_no: number | null;
  svg_icon_name: string | null;
  is_show_icon: boolean | null;
  report_type?: string;
}
