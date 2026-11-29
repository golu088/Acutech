export interface IHelpContent {
  help_id: number;
  sequence_number: number;
  layout_type: string;
  layout_content_aligment: string;
  layout_md_value: string;
  layout_sm_value: string;
  layout_style: string | null;
  content_type: string;
  rich_text_content: string | null;
  link_content: string | null;
  layout_css_class: string;
  video_content?: string
}
