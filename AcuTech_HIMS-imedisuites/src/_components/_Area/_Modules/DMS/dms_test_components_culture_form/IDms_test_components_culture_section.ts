import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface ICultureFormTabs {
	tab_culture_test_headers?: ICultureFormTabDetails | undefined;
	tab_culture_test_line?: ICultureFormTabDetails | undefined;
	tab_culture_preview?: ICultureFormTabDetails | undefined
	tab_culture_isolate_organism?: ICultureFormTabDetails | undefined
	tab_subHead?: ICultureFormTabDetails | undefined

}
export interface ICultureFormColumnDetails {

	txt_organismtxt_liquid_media_default_value_isolated_label: string;
	txt_title: ISegmentColumnValue,
	atc_test_component: ISegmentColumnValue,
	txt_caption:ISegmentColumnValue,
	txt_age_to:ISegmentColumnValue,
	txt_age_from:ISegmentColumnValue,
	ddl_age_to_stream:ISegmentColumnValue,
	ddl_age_from_stream:ISegmentColumnValue,
	ddl_gender_codes:ISegmentColumnValue,
	swtColonyCount: ISegmentColumnValue,
	swt_is_colony_count: ISegmentColumnValue;
	txt_colony_count_default_value: ISegmentColumnValue;
	txt_colony_count_label: ISegmentColumnValue;
	swt_is_gram_strain: ISegmentColumnValue;
	ddl_gram_stain_default_value: ISegmentColumnValue;
	txt_gram_strain_label: ISegmentColumnValue;
	swt_is_organism: ISegmentColumnValue;
	ddl_organism_default_value: ISegmentColumnValue;
	txt_organism_isolated_label: ISegmentColumnValue;
	swt_is_solid_media: ISegmentColumnValue;
	ddl_solid_media_default_value: ISegmentColumnValue;
	txt_solid_media_label: ISegmentColumnValue;
	swt_is_liquid_media: ISegmentColumnValue;
	ddl_liquid_media_default_value: ISegmentColumnValue;
	txt_liquid_media_label: ISegmentColumnValue;
	swt_is_report_type: ISegmentColumnValue;
	txt_report_type_default_value: ISegmentColumnValue;
	txt_report_type_label: ISegmentColumnValue;
	swt_culture_type: ISegmentColumnValue;
	txt_special_instructions: ISegmentColumnValue,
	txt_code: ISegmentColumnValue,
	ddl_max_count: ISegmentColumnValue,
	swt_status: ISegmentColumnValue;
	txt_description: ISegmentColumnValue,
	lbl_sequence?: ISegmentColumnValue,
	lbl_gram_strain?: ISegmentColumnValue,
	lbl_antibiotic?: ISegmentColumnValue,
	lbl_status?: ISegmentColumnValue,
	lbl_code?: ISegmentColumnValue,
	lbl_name?: ISegmentColumnValue,
	lbl_gram_strain_isolate?: ISegmentColumnValue,
	lbl_description?: ISegmentColumnValue,
	lbl_status_isolate?: ISegmentColumnValue,
	txt_colony_count_default_value_prw?: ISegmentColumnValue,
	ddl_gram_strain_default_value_prw?: ISegmentColumnValue,
	txt_gram_strain_label_prw?: ISegmentColumnValue,
	ddl_is_organism_default_value_prw?: ISegmentColumnValue,
	ddl_solid_media_default_value_prw?: ISegmentColumnValue,
	ddl_liquid_media_default_value_prw?: ISegmentColumnValue,
	txt_report_media_default_value_prw?: ISegmentColumnValue,
	txt_discription?: ISegmentColumnValue,
	txt_special_instruction?: ISegmentColumnValue,
	restult_text_area?: ISegmentColumnValue,
	lbl_Antibiotics?: ISegmentColumnValue,
	lbl_Result?: ISegmentColumnValue,
	btn_new?: ISegmentColumnValue,
	btn_save?: ISegmentColumnValue,
	status?: ISegmentColumnValue,
	swtCultureType?: ISegmentColumnValue,
	swtLiquidMedia?: ISegmentColumnValue,
	swtSolidMedia?: ISegmentColumnValue,
	swtReportType?: ISegmentColumnValue,
	swtOrganismIsolated?: ISegmentColumnValue,
	swtGramStrain?: ISegmentColumnValue,


}
export type ICultureFormTabDetails = {
	columns?: ICultureFormColumnDetails

} & ISegmentTabs;

export interface IProps {
	handleOnCultureInputChange(arg0: { cultureCode: string; txtReportTypeDefaultValueWatch: string; reportTypeLabelWatch: string; colonyCountDefaultValueWatch: string; colonyCountLabelWatch: string; gramStrainLabelWatch: string; gramStainDefaultValueWatch: string; organismLabelWatch: string; organismDefaultValueWatch: string; solidMediaLabelWatch: string; solidMediaDefaultValueWatch: string; liquidMediaDefaultValueWatch: string; liquidMediaLabelWatch: string; swtCultureType: boolean; maxResultsCount: string | number; swtStatus: boolean; txtDescriptions: string; txtSpecialInstructions: string; colonyCountWatch: boolean; testComponent: { test_component_code: string; item_id: number | null | undefined; test_component_id: number | null | undefined; test_component_print_name: string; } | undefined; reportMedia: boolean; liquidMedia: boolean; gramStrain: boolean; solidMedia: boolean; IsOrganism: boolean; }): unknown;
	cultureInputs: TInputHeader;
	cultureAntibioticList: IcultureAntibiotic[],
	sequence: string
	isolatd: IDefaultData[],
	test_component_id: number | null | undefined;
	culture_test_header_id: number | null | undefined;
	tab_culture_test_headers: ICultureFormTabDetails | undefined;
	tab_culture_test_line: ICultureFormTabDetails | undefined;
	tab_culture_preview: ICultureFormTabDetails | undefined;
	tab_culture_isolate_organism: ICultureFormTabDetails | undefined;
	tab_subHead?: ICultureFormTabDetails | undefined;

	test_component_print_name: string | undefined;
	handleOnAnitbioticListChange: (data: ICultureLine[]) => void

	handleOnIsolatedOrganism: (data: IDefaultData[]) => void
	cultureCode: | number | null,
	txtReportTypeDefaultValueWatch: string,
	reportTypeLabelWatch: string,
	colonyCountDefaultValueWatch: string,
	colonyCountLabelWatch: string,
	gramStrainLabelWatch: string,
	gramStainDefaultValueWatch: string,
	organismLabelWatch: string,
	organismDefaultValueWatch: string,
	solidMediaLabelWatch: string,
	solidMediaDefaultValueWatch: string,
	liquidMediaDefaultValueWatch: string,
	liquidMediaLabelWatch: string,
	swtCultureType: boolean,
	maxResultsCount: number | null | undefined,
	swtStatus: boolean,
	txtDescriptions: string,
	txtSpecialInstructions: string,
	colonyCountWatch: boolean,
	testComponent: boolean,
	reportMedia: boolean,
	liquidMedia: boolean,
	gramStrain: boolean,
	solidMedia: boolean,
	IsOrganism: boolean,


}


export interface IcultureAntibiotic {
	anti_medicine_list_id: number,
	anti_medicine_list_name: string,
	culture_test_line_id: number,
	gram_strain_id: number,
	sequence_no: number
	status: boolean,

}


interface TInputHeader {



}




 export type Itype = {
	test_component_code: string,
	item_id: number | null | undefined,
	test_component_id: number | null | undefined,
	test_component_print_name: string,
}


export interface IDefaultData {
	code: number | string,
	name: string,
	strain_id: number | null,
	description: string,
	status: boolean,
}
export interface ICultureHeader {
	culture_code: number | string,
	atc_test_component?: Itype,
	test_component_id: number | null | undefined,
	is_colony_count?: boolean,
	colony_count_label?: string,
	colony_count_default_value?: string,
	is_gram_strain?: boolean,
	gram_strain_label?: string,
	gram_strain_default_value?: string,
	is_organism_isolated?: boolean,
	organism_isolated_label?: string,
	organism_isolated_default_value?: string,
	is_solid_media?: boolean,
	solid_media_label?: String,
	solid_media_default_value?: string,
	is_liquid_media?: boolean,
	liquid_media_default_value?: string,
	liquid_media_label?: string,
	culture_type?: boolean,
	max_result_count?: number | string | null,
	is_report_type?: boolean,
	report_type_label?: string,
	report_type_default_value?: string,
	description?: string,
	special_instructions: string,
	special_instruction: string,
	status?: boolean

}
export interface IDefaultValue {
	title?: { label: string; value: string }[],
	status?: boolean | undefined;
	test_component_id?: number | null | undefined
	culture_code?: string | number,
	atc_test_component?: Itype,
	swt_is_colony_count?: boolean;
	txt_colony_count_default_value?: string;
	txt_colony_count_label?: string;
	swt_is_gram_strain?: boolean;
	ddl_gram_stain_default_value?: string;
	txt_gram_strain_label?: string;
	swt_is_organism?: boolean;
	txt_organism_isolated_label?: string;
	ddl_organism_default_value?: string;
	swt_is_solid_media?: boolean;
	ddl_solid_media_default_value?: string;
	txt_solid_media_label?: string;
	swt_is_liquid_media?: boolean;
	ddl_liquid_media_default_value?: string;
	txt_liquid_media_label?: string;
	swt_is_report_type?: boolean;
	report_type_default_value?: string;
	txt_report_type_label?: string;
	swt_culture_type?: boolean;
	txt_special_instructions?: string,
	txt_code?: string,
	ddl_max_count?: number | string,
	swt_status?: boolean;
	txt_description?: string,
	json_culture_test_lines?:IDataCultureLine[]
}

export const defaultValue: IDefaultValue = {
	title:[{
		label: "sequence no title 1",
		value: "title 1",
	}],
	culture_code: '',
	swt_is_colony_count: false,
	txt_colony_count_default_value: "",
	txt_colony_count_label: "",
	swt_is_gram_strain: false,
	ddl_gram_stain_default_value: "",
	txt_gram_strain_label: "",
	swt_is_organism: false,
	ddl_organism_default_value: "",
	txt_organism_isolated_label: "",
	swt_is_solid_media: false,
	ddl_solid_media_default_value: "",
	txt_solid_media_label: "",
	swt_is_liquid_media: false,
	ddl_liquid_media_default_value: "",
	txt_liquid_media_label: "",
	swt_is_report_type: false,
	report_type_default_value: "",
	txt_report_type_label: "",
	swt_culture_type: true,
	txt_special_instructions: " ",
	txt_code: "",
	ddl_max_count: 1,
	swt_status: true,
	txt_description: "",
	test_component_id: undefined,
	status: false,
	json_culture_test_lines: []
};
export interface IDataCultureLine {
	anti_medicine_list_name: string,
	culture_test_line_id: number | string | undefined,
	gram_strain_id: number | null | undefined,
	sequence_no: number | null | undefined,
	anti_medicine_list_id: number | null | undefined,
	status: boolean,
}

export interface ICultureLine {
	culture_test_line_id?: number | string | undefined,
	gram_strain_id?: number | null;
	sequence_no?: number | null,
	strain_id?: number | null,
	anti_medicine_list_name?: string,
	anti_medicine_list_id?: number | null,
	status?: boolean
}

export interface IResult {
	value: string,
	quick_code_set_id: number,
	quick_code_value_id: number,
	description: string
}

export type Itypeheader = {
	test_component_code: string,
	item_id: number | null,
	test_component_id: number | null,
	test_component_print_name: string,
}

export interface IMaxResultCount {
	description: string,
	quick_code_set_id: number | null | undefined,
	quick_code_value_id: number | null | undefined,
	value: number | string,
}

export interface IItem {
	sequence_no: number | null | undefined
}


export interface IhandlePreview {
	handleOnIsolatedOrganism: (data: IDefaultData[]) => void
	cultureCode: | number | null,
	txtReportTypeDefaultValueWatch: string,
	reportTypeLabelWatch: string,
	colonyCountDefaultValueWatch: string,
	colonyCountLabelWatch: string,
	gramStrainLabelWatch: string,
	gramStainDefaultValueWatch: string,
	organismLabelWatch: string,
	organismDefaultValueWatch: string,
	solidMediaLabelWatch: string,
	solidMediaDefaultValueWatch: string,
	liquidMediaDefaultValueWatch: string,
	liquidMediaLabelWatch: string,
	swtCultureType: boolean,
	maxResultsCount: number | null | undefined,
	swtStatus: boolean,
	txtDescriptions: string,
	txtSpecialInstructions: string,
	colonyCountWatch: boolean,
	testComponent: boolean,
	reportMedia: boolean,
	liquidMedia: boolean,
	gramStrain: boolean,
	solidMedia: boolean,
	IsOrganism: boolean,
}