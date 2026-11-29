import { SxProps } from "@mui/joy/styles/types";
import { ISegmentColumnValue, ISegmentTabs } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";

export interface IBedListFormTabs {
    tab_patient_details?: IBedListFormTabDetails;
    tab_filter_details?: IBedListFormTabDetails;
    tab_bedlist_details?: IBedListFormTabDetails;
}

export type IBedListFormTabDetails = {
    columns?: IBedListFormColumnDetails;
} & ISegmentTabs;

export interface IBedListFormColumnDetails {
    ddl_facility_type?: ISegmentColumnValue,
    ddl_floor?: ISegmentColumnValue,
    txt_search_key?: ISegmentColumnValue,
    is_show_available_only?: ISegmentColumnValue,
    btn_search?: ISegmentColumnValue,
    ddl_groupby_list?: ISegmentColumnValue,
    lbl_availability_at?: ISegmentColumnValue,
    dt_date_availability?: ISegmentColumnValue,
    dt_time_availability?: ISegmentColumnValue,
    lbl_transfer_on?: ISegmentColumnValue,
    dt_transfer_time?: ISegmentColumnValue,
    dt_transfer_date?: ISegmentColumnValue,
    ddl_requisition_no?: ISegmentColumnValue,
    txt_transfer_reason?: ISegmentColumnValue,
    btn_close?: ISegmentColumnValue,
    btn_submit?: ISegmentColumnValue,
}

export interface IPatientDetail {
    avtar: string;
    salutation: string;
    gender: string;
    age: string;
    registation_no: string;
    reference_number?: string;
    reference_date?: string;
    ssn: string;
    patient_name: string;
    patient_id: number;
    patient_encounter_id: number;
    addmission_date?: string;
    bed_id?: number
    patient_bed_id?: number
}

export interface IBedSegmentProps {
    isToolTipEnable?: boolean;
    isCardClickable?: boolean;
    onHandleCardClick?: (selectedBedDetails: IBedList) => void;
    onHandleModalClose?: (bedId?: number) => void;
    isCloseButtonVisible?: boolean;
    showPatientDetailsSegment?: boolean;
    showFilterSegment?: boolean;
    showBedList?: boolean;
    bedlist?: IBedList;
    isloading?: boolean;
    tooglebtn?: string;
    patient_detail?: IPatientDetail | null | undefined;
    showfooter?: boolean;
    bedId?: number;
    segmentColValues?: IBedListFormTabs | undefined;
    handleOnData?: (bedlist: IBedList[], loading: boolean, time: Date | string | null) => void;
    GroupBy?: string;
    vBedList?: IBedList[]
    transferTemplate?: string
    oldPatientID?: number;
    flag?: string;
}
export interface IBedSegmentProps1 {
    isToolTipEnable?: boolean;
    isCardClickable?: boolean;
    onHandleCardClick?: (selectedBedDetails: IBedList) => void;
    onHandleModalClose?: () => void;
    isCloseButtonVisible?: boolean;
    showPatientDetailsSegment?: boolean;
    showFilterSegment?: boolean;
    showBedList?: boolean;
    bedlist?: IBedList[];
    isloading?: boolean;
    tab_bedlist_details?: IBedListFormTabDetails
    bedId?: number;
    vBedList?: IBedList[];
    GroupBy?: string;
}


export interface IBedList {
    facility_name?: string;
    facility_code?: string;
    room_name?: string;
    room_number?: string;
    bed_number?: string;
    bed_name?: string;
    status?: string;
    floor_number?: string;
    floor_name?: string;
    firstInGroup?: boolean;
    current_bed_status?: string;
    bed_id?: number;
    patient_bed_id?: number | null
    bed_transfer_date?: Date | string | null;
    is_transfer?: boolean;
    transfer_reason?: string;
    patient_name?: string;
    patient_admission_number?: string;
    dotor_name?: string;
}


export interface ICardToolTipProps {
    bedDetails?: IBedList;
}

export interface IBedListAvtar {
    sx?: SxProps;
    src?: string | undefined;
    children?: React.ReactNode;
    title?: string;
}

export interface IBedListItemWrapper {
    bedDetails: IBedList;
    isToolTipEnable?: boolean;
    isCardClickable?: boolean;
    onHandleCardClick?: (selectedBedDetails: IBedList) => void;
    GroupBy?: string;
    bedId?: number;
    length?: number;
}