import * as React from 'react';
import {
    Box, Button, Card, Divider, Grid, IconButton, List, ListItem, Modal, ModalDialog, ModalOverflow, Option, Sheet, Stack, Tooltip, Typography
} from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { SxProps } from '@mui/joy/styles/types';
import { FormProvider, useForm } from 'react-hook-form';
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MarqueeTyographyAT from '@acutech_lib/MarqueeTyographyAT';
import SelectRF from '@acutech_lib/SelectRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { iconSize_13px, iconSize_15px } from '@acutech_appearance/iconSize';
import SendIcon from '@mui/icons-material/Send';
import AddIcon from '@mui/icons-material/Add';
import UpdateIcon from '@mui/icons-material/Update';
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import EditIcon from "@mui/icons-material/Edit";
import CKEditorClientRF from '@acutech_lib/CKEditorClientRF';
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF';
import { ISessionUser } from './bms_corporate_dues_report_section';
import { IPatientAdmissionBillingDetails } from '@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import Image from 'next/image';
import Fds_patient_registration_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1';
import Fds_patient_discharged_details_segment from '@acutech_modules/FDS/fds_templates/fds_patient_discharged_details_segment';
import { toast } from 'react-toastify';
import { GetStatusValueEP } from '@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB';
import { useQuery } from '@tanstack/react-query';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import InputRF from '@acutech_lib/InputRF';
import DeleteIcon from "@mui/icons-material/Delete";
import { v4 as uuidv4 } from "uuid";
import { GetPatientNotesListEP, InsertUpdatePatientNotesEP } from '@acutech_WEP_FORMS/EMR/emr_patient_notesWEB/emr_patient_notes';
import LayoutSet1 from '@acutech_LAYOUTS/LayoutSet1';
import Loader2 from '@acutech_LAYOUTS/Loader2';
import dynamic from 'next/dynamic';
import CloseIcon from '@mui/icons-material/Close';

const Hcs_patient_visible_list_pop_seg = dynamic(
    () => import('../../HCS/hcs_patient_admission_form/hcs_patient_visible_list_pop_seg'),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="User List..." sx={{ position: 'relative' }} />,
    }
);
export interface IDuesDefault {
    reference_id?: string;
    dt_dues_admission_date_time?: Date | string | null | object;
    ddl_dues_visible_to?: string;
    chk_dues_Editor?: string;
    last_updated_by?: string;
    last_updated_date?: Date | string | null | object;
    created_by?: string;
    list_details?: any[];
    ddl_status?: string | number | null;
    ddl_severitry?: string | number | null;
    txt_title_note?: string;
    patient_note_id?: null | number;
    patient_encounter_id?: null | number;
    billing_header_id?: null | number;
    patient_id?: null | number;
}

export interface IBmsDuesNotesContentSegmentProps {
    selectData: any;
    SessionUser?: ISessionUser;
    onClose: () => void;
}


const visible = [
    { value: "All", code: "ALL" },
    { value: "Self", code: "SELF" },
    { value: "List", code: "LIST" },
];

const defaultMsgValue: IDuesDefault = {
    reference_id: "",
    dt_dues_admission_date_time: new Date(),
    created_by: '',
    last_updated_date: null,
    last_updated_by: '',
    chk_dues_Editor: '',
};

const defaultValue: IDuesDefault = {
    reference_id: "",
    dt_dues_admission_date_time: new Date(),
    ddl_dues_visible_to: "ALL",
    chk_dues_Editor: "",
    last_updated_by: '',
    last_updated_date: null,
    created_by: "",
    list_details: [],
    ddl_status: null,
    ddl_severitry: null,
    txt_title_note: '',
    patient_note_id: null,
    patient_encounter_id: null,
    billing_header_id: null,
    patient_id: null,
};

interface ICustomListItem {
    label?: string;
    children?: React.ReactNode;
    sx?: SxProps;
    onClick?: () => void;
}

const CustomListItem = React.memo(({ label, children, sx, onClick }: ICustomListItem) => (
    <ListItem
        sx={{ padding: "0px", margin: "1px", minHeight: 0, borderRadius: "8px" }}
        onClick={onClick}
    >
        <Card
            size="sm"
            sx={{ padding: "3px", overflow: "auto", ...sx, boxShadow: "xl", background: "inherit", backgroundColor: "inherit" }}
            onClick={onClick}
        >
            {children}
        </Card>
    </ListItem>
));

interface IlistDataRef {
    getData(): any[];
}

type ILoadings = {
    isSavingLoading: boolean;
    sectionKey: string;
    isdeleteLoading: boolean;
};



const Bms_dues_notes_popup_detail_segment = (props: IBmsDuesNotesContentSegmentProps) => {
    const listRefData = React.useRef<IlistDataRef>(null);

    const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
        isdeleteLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
    });
    const [visibleModalOpen, setVisibleModalOpen] = React.useState<boolean>(false);
    const [listdata, setListData] = React.useState<IDuesDefault[]>([]);
    const [selectedMessage, setSelectedMessage] = React.useState<IDuesDefault | undefined>(defaultMsgValue);
    const [editingIndex, setEditingIndex] = React.useState<number | null>(null);
    const [patientsdetail, setPatientsDetail] = React.useState<
        IPatientAdmissionBillingDetails | IPatientTemplateRes1
    >({} as IPatientAdmissionBillingDetails | IPatientTemplateRes1);

    const formMethods = useForm({ mode: "onBlur", defaultValues: defaultValue });
    const { getValues, reset, setValue, watch } = formMethods;

    const userData = watch("list_details");
    const messageVisibleToWatch = watch("ddl_dues_visible_to");

    const gridStyle: SxProps = {
        border: "1px solid grey",
        borderRadius: "4px",
        padding: "2px",
    };


    const { data: Status } = useQuery({
        queryKey: ["BMS_DUES_STATUS"],
        queryFn: async () => GetStatusValueEP("BMS_DUES_STATUS"),
    });

    const { data: severitry } = useQuery({
        queryKey: ["SYM_SEVERITY_LEVEL"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP("SYM_SEVERITY_LEVEL", true, 5, 1);
            return res?.data;
        },
    });

    const { data: PatientNotesList, refetch: refetchPatientNotesList } = useQuery({
        queryKey: ["PatientNotesList"],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            GetPatientNotesListEP(
                props?.selectData?.patient_encounter_id ?? '',
                props?.selectData?.billing_header_id ?? '',
                "", "", '', true, 5, 1
            ),
    });

    const messageListStr = React.useMemo(() => PatientNotesList?.data ?? [], [PatientNotesList]);

    const marqueeText = React.useMemo(
        () => userData?.map(x => `${x.user_name} (${x.user_display_name})`).join(' | '),
        [userData]
    );



    React.useEffect(() => { setListData(messageListStr); }, [messageListStr]);

    React.useEffect(() => {
        if (selectedMessage?.chk_dues_Editor) {
            setValue("chk_dues_Editor", selectedMessage?.chk_dues_Editor ?? "");
        }
    }, [selectedMessage]);



    const isLastUpdatedAvl: boolean = Boolean(
        selectedMessage?.last_updated_by &&
        selectedMessage?.last_updated_by !== "" &&
        selectedMessage?.last_updated_date &&
        selectedMessage?.last_updated_date !== null
    );



    const handleOnAdd = React.useCallback(() => {
        const pdata = getValues();
        const newMessage: IDuesDefault = {
            created_by: props?.SessionUser?.full_name,
            dt_dues_admission_date_time: pdata?.dt_dues_admission_date_time,
            last_updated_date: null,
            last_updated_by: '',
            chk_dues_Editor: pdata?.chk_dues_Editor ?? '',
        };
        if (editingIndex !== null) {
            setListData(prev => { const u = [...prev]; u[editingIndex] = newMessage; return u; });
            setEditingIndex(null);
        } else {
            setListData(prev => [...prev, newMessage]);
        }
        setSelectedMessage(defaultMsgValue);
        reset({ ...defaultValue });
    }, [editingIndex, getValues, reset, props?.SessionUser]);

    const handleOnEdit = (index: number) => {
        const item = listdata[index];
        reset({
            reference_id: item?.reference_id,
            dt_dues_admission_date_time: new Date(item?.dt_dues_admission_date_time as Date),
            chk_dues_Editor: item?.chk_dues_Editor,
            created_by: item?.created_by,
            last_updated_date: item?.last_updated_date,
            last_updated_by: item?.last_updated_by,
            patient_note_id: item?.patient_note_id ?? null,
            txt_title_note: item?.txt_title_note ?? '',
            ddl_status: item?.ddl_status ?? '',
            patient_encounter_id: item?.patient_encounter_id ?? null,
            billing_header_id: item?.billing_header_id ?? null,
            patient_id: item?.patient_id ?? null,
            ddl_severitry: item?.ddl_severitry ?? null,
            ddl_dues_visible_to: item?.ddl_dues_visible_to ?? '',
            list_details: item?.list_details ?? [],
        });
        setEditingIndex(index);
        setSelectedMessage(item);
    };

    const onHandleMessageClick = (messageDetail: IDuesDefault | undefined) => {
        setSelectedMessage(messageDetail);
    };

    const handleOnSend = async () => {
        const listData = getValues();
        const userIds = listData?.list_details && listData?.list_details?.length > 0
            ? listData.list_details.map(item => item.user_id).join(',')
            : '';

        const payload = {
            ...listData,
            created_by: props?.SessionUser?.full_name,
            validate_user_id: props?.SessionUser?.user_id,
            patient_encounter_id: listData?.patient_encounter_id ?? props?.selectData?.patient_encounter_id,
            patient_id: listData?.patient_id ?? props?.selectData?.patient_id,
            billing_header_id: listData?.billing_header_id ?? props?.selectData?.billing_header_id,
            patient_note_id: listData?.patient_note_id ?? null,
            note_category: 'DUES_NOTES',
            note_title: listData?.txt_title_note ?? '',
            note_description: listData?.chk_dues_Editor ?? '',
            notes_status_id: listData?.ddl_status ?? null,
            due_amount: props?.selectData?.due_amount,
            reminder_date: '',
            user_filter:
                listData?.ddl_dues_visible_to === 'All' ? null
                    : listData?.ddl_dues_visible_to === 'SELF' ? 0
                        : listData?.ddl_dues_visible_to === 'LIST' ? userIds
                            : "",
            is_internal: true,
            is_pinned: false,
            deleted_by: null,
            deleted_on: null,
        };

        const jsonobj = {
            json_dues: JSON.stringify([payload]),
            flag: '',
            status: true,
            user_id: 1,
            session_id: "",
            language_id: 0,
            location_id: 0,
            installation_id: 1,
            org_id: 5,
            json_filter: null,
        };

        try {
            setSectionProperties(prev => ({ ...prev, isSavingLoading: true }));
            const res = await InsertUpdatePatientNotesEP(jsonobj);
            toast[res.action as "success"](res?.title);
            if (res.action === "success") {
                setSelectedMessage(defaultMsgValue);
                setEditingIndex(null);
                await refetchPatientNotesList();
            }
        } catch {
            toast.error("Something went wrong");
        } finally {
            setSectionProperties(prev => ({ ...prev, isSavingLoading: false }));
        }
    };

    const handleOnDelete = async (index: number) => {
        const messageToDelete = listdata[index];
        if (!messageToDelete?.patient_note_id) {
            toast.error("Cannot delete this note");
            return;
        }
        try {
            setSectionProperties(prev => ({ ...prev, isdeleteLoading: true }));
            const deletePayload = {
                json_dues: JSON.stringify([{
                    patient_note_id: messageToDelete?.patient_note_id,
                    deleted_by: props?.SessionUser?.user_id,
                    deleted_on: new Date(),
                }]),
                flag: 'DELETE',
                status: true,
                user_id: props?.SessionUser?.user_id ?? 1,
                session_id: "",
                language_id: 0,
                location_id: 0,
                installation_id: 1,
                org_id: 5,
                json_filter: null,
            };
            const res = await InsertUpdatePatientNotesEP(deletePayload);
            toast[res.action as "success"](res?.title || "Note deleted successfully");
            if (res.action === "success") {
                setListData(prev => prev.filter((_, i) => i !== index));
                setSelectedMessage(defaultMsgValue);
                setEditingIndex(null);
                await refetchPatientNotesList();
            }
        } catch {
            toast.error("Failed to delete note");
        } finally {
            setSectionProperties(prev => ({ ...prev, isdeleteLoading: false }));
        }
    };

    const handleVisibleModalClose = () => setVisibleModalOpen(false);

    const onHandleSaveBnClick = async () => {
        const listData = await listRefData?.current?.getData();
        if (listData && listData?.length > 0) {
            setValue("list_details", listData);
            handleVisibleModalClose();
        } else {
            toast.error("Please select At-Least 1 Item.");
        }
    };

    const handleGetpatientDetail = React.useCallback(
        async (vPatientData: IPatientAdmissionBillingDetails | IPatientTemplateRes1) => {
            await setPatientsDetail(vPatientData);
        },
        [patientsdetail]
    );

    return (
        <FormProvider {...formMethods}>


            <LayoutSet1
                title="Dues Notes"

                sx={{
                    borderRadius: "16px",
                    margin: 0,
                    boxShadow: "none",
                    borderColor: "divider",
                }}
            >
                <Grid container sx={containerSpacing2CSS}>
                    <Grid sm={12} xs={12}>
                        <LayoutSet2
                            sx={{ height: "unset", margin: "unset" }}
                            expanded={Number(props?.selectData?.patient_id) > 0 ? false : true}
                            title={
                                Number(props?.selectData?.patient_id) > 0
                                    ? patientsdetail?.patient_name
                                    : "Patients Detail"
                            }
                            subtitle={
                                <>
                                    {(props?.selectData?.Bill_Type === "IPD" && props?.selectData?.discharge_number === null) && (
                                        <Typography>
                                            {patientsdetail?.customer_code && (
                                                <Tooltip arrow title={"Sponsor Name"}><span>{patientsdetail?.customer_code}</span></Tooltip>
                                            )}
                                            {patientsdetail?.admission_number && (
                                                <>{" | "}<Tooltip arrow title={"Admission Number"}><span>{patientsdetail?.admission_number}</span></Tooltip></>
                                            )}
                                            {patientsdetail?.in_time && (
                                                <>{" | "}<Tooltip arrow title={"Admission Date"}><span>{isParseDateFormatter((patientsdetail?.in_time as unknown) as Date, GlobalDateTimeFormat())}</span></Tooltip></>
                                            )}
                                            {patientsdetail?.billing_number && (
                                                <>{" | "}<Tooltip arrow title={"Billing Number"}><span>{patientsdetail?.billing_number}</span></Tooltip></>
                                            )}
                                        </Typography>
                                    )}
                                    {props?.selectData?.Bill_Type === "OPD" && (
                                        <Typography>
                                            {patientsdetail?.registration_number && (
                                                <Tooltip arrow title={"Registration Number"}><span>{patientsdetail?.registration_number}</span></Tooltip>
                                            )}
                                            {patientsdetail?.registration_date_with_time && (
                                                <>{" | "}<Tooltip arrow title={"Registration Date"}><span>{patientsdetail?.registration_date_with_time}</span></Tooltip></>
                                            )}
                                        </Typography>
                                    )}
                                    {(props?.selectData?.Bill_Type === "IPD" && props?.selectData?.discharge_number !== null) && (
                                        <Typography>
                                            {patientsdetail?.admission_number && (
                                                <Tooltip arrow title={"Admission Number"}><span>{patientsdetail?.admission_number}</span></Tooltip>
                                            )}
                                            {patientsdetail?.customer_type && (
                                                <>{" | "}<Tooltip arrow title={"Sponsor Name"}><span>{patientsdetail?.customer_type}</span></Tooltip></>
                                            )}
                                            {patientsdetail?.in_time && (
                                                <>{" | "}<Tooltip arrow title={"Admission Date"}><span>{isParseDateFormatter((patientsdetail?.in_time as unknown) as Date, GlobalDateTimeFormat())}</span></Tooltip></>
                                            )}
                                            {patientsdetail?.billing_number && (
                                                <>{" | "}<Tooltip arrow title={"Billing Number"}><span>{patientsdetail?.billing_number}</span></Tooltip></>
                                            )}
                                            {patientsdetail && (
                                                <div>
                                                    {patientsdetail.customer_code && (
                                                        <Tooltip arrow title="Sponsor Code"><span>{patientsdetail.customer_code}</span></Tooltip>
                                                    )}
                                                    {patientsdetail.out_time && (
                                                        <>{" | "}<Tooltip arrow title="Discharge Date"><span>{isParseDateFormatter((patientsdetail?.out_time as unknown) as Date, GlobalDateTimeFormat())}</span></Tooltip></>
                                                    )}
                                                    {patientsdetail.ip_number && (
                                                        <>{" | "}<Tooltip arrow title="IP Number"><span>{patientsdetail.ip_number}</span></Tooltip></>
                                                    )}
                                                </div>
                                            )}
                                        </Typography>
                                    )}
                                </>
                            }
                            widgetIcon={
                                patientsdetail ? (
                                    patientsdetail?.gender?.toUpperCase() === "MALE" ? <SVG_Male_Icon fontColor="#077263" />
                                        : patientsdetail?.gender?.toUpperCase() === "FEMALE" ? <SVG_Female_Icon fontColor="#077263" />
                                            : <Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />
                                ) : null
                            }
                        >
                            {props?.selectData?.Bill_Type === "IPD" && props?.selectData?.discharge_number === null && (
                                <Fds_patient_admitted_details_segment1
                                    patient_id={Number(props?.selectData?.patient_id) ?? 0}
                                    patient_encounter_id={Number(props?.selectData?.patient_encounter_id)}
                                    handleGetpatientDetail={handleGetpatientDetail}
                                />
                            )}
                            {props?.selectData?.Bill_Type === "OPD" && (
                                <Fds_patient_registration_details_segment1
                                    patient_id={Number(props?.selectData?.patient_id)}
                                    ssn_number=""
                                    handleGetpatientDetail={handleGetpatientDetail}
                                />
                            )}
                            {(props?.selectData?.Bill_Type === "IPD" && props?.selectData?.discharge_number !== null) && (
                                <Fds_patient_discharged_details_segment
                                    patient_id={Number(props?.selectData?.patient_id)}
                                    patient_encounter_id={Number(props?.selectData?.patient_encounter_id)}
                                    handleGetpatientDetail={handleGetpatientDetail}
                                />
                            )}
                        </LayoutSet2>
                    </Grid>

                    <Grid sm={12} xs={12}>
                        <Box sx={{ overflowY: 'auto', maxHeight: '100vh', padding: 1 }}>
                            <Grid container>

                                {/* Left: Editor + Controls */}
                                <Grid xs={12} sm={8.5} md={8.5} lg={8.5} container>
                                    <Grid xs={12} sx={{ ...gridStyle, borderRadius: "4px 4px 0px 0px", height: "180px", overflow: "scroll" }}>
                                        <Grid xs={12}>
                                            <InputRF name={"txt_title_note"} label={"Title Note"} autoComplete='off' />
                                        </Grid>
                                        <Grid xs={12}>
                                            <CKEditorClientRF isHeaderLess={true} label={"Dues Notes"} name="chk_dues_Editor" />
                                        </Grid>
                                    </Grid>

                                    <Grid xs={12} md={12} sm={12} container sx={{ ...gridStyle, borderTop: "0px", borderRadius: "0px 0px 4px 4px" }}>

                                        <Grid xs={12} sm={2.1} md={2.1}>
                                            <DateTimePickerRF
                                                label={"Dues Date Time"}
                                                name="dt_dues_admission_date_time"
                                                format="yyyy-MM-dd HH:mm"
                                                formControlSx={{ width: "100%" }}
                                            />
                                        </Grid>

                                        <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                            <Divider orientation="vertical" />
                                        </Grid>

                                        {isLastUpdatedAvl && (
                                            <Grid xs={12} sm={2.5} md={2.5} sx={{ padding: "5px", display: "flex" }}>
                                                <Stack spacing={0.8}>
                                                    {selectedMessage?.last_updated_by && selectedMessage?.last_updated_by !== "" && (
                                                        <Tooltip arrow title="Last Updated By">
                                                            <Typography sx={{ fontSize: "12px" }} endDecorator={<FormLabelAT>{selectedMessage?.last_updated_by}</FormLabelAT>}>
                                                                <PersonIcon fontSize="small" />
                                                            </Typography>
                                                        </Tooltip>
                                                    )}
                                                    {selectedMessage?.last_updated_date && selectedMessage?.last_updated_date !== null && (
                                                        <Tooltip arrow title="Last Updated Date">
                                                            <Typography sx={{ fontSize: "12px" }} endDecorator={<FormLabelAT>{isParseDateFormatter(selectedMessage?.last_updated_date as Date, GlobalDateTimeFormat()) ?? ''}</FormLabelAT>}>
                                                                <CalendarMonthIcon sx={{ fontSize: "18px" }} />
                                                            </Typography>
                                                        </Tooltip>
                                                    )}
                                                </Stack>
                                            </Grid>
                                        )}

                                        {isLastUpdatedAvl && (
                                            <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                                <Divider orientation="vertical" />
                                            </Grid>
                                        )}

                                        <Grid xs={12} sm={1} md={1}>
                                            <SelectRF
                                                name="ddl_dues_visible_to"
                                                label={"Visible"}
                                                onBlur={() => setVisibleModalOpen(true)}
                                            >
                                                {visible?.map(x => <Option key={x.code} value={x.code}>{x.value}</Option>)}
                                            </SelectRF>
                                        </Grid>

                                        <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                            <Divider orientation="vertical" />
                                        </Grid>

                                        <Grid xs={12} sm={1.5} md={1.5}>
                                            <SelectRF name="ddl_status" label={"Status"}>
                                                <Option value={null}>{"Select"}</Option>
                                                {Status?.data?.map((x: { code: string; id: number }, index: number) => (
                                                    <Option key={x.id} value={x.id}>{x.code}</Option>
                                                ))}
                                            </SelectRF>
                                        </Grid>

                                        <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                            <Divider orientation="vertical" />
                                        </Grid>

                                        <Grid xs={12} sm={1.5} md={1.5}>
                                            <SelectRF name="ddl_severitry" label={"Severitry"}>
                                                <Option value={null}>{"Select"}</Option>
                                                {severitry?.map((x: { value: string; quick_code_value_id: number }, index: number) => (
                                                    <Option key={x.quick_code_value_id} value={x.value}>{x.value}</Option>
                                                ))}
                                            </SelectRF>
                                        </Grid>

                                        <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                            <Divider orientation="vertical" />
                                        </Grid>

                                        {userData && userData?.length > 0 && (
                                            <>
                                                <Grid xs={12} sm={3} md={3} sx={{ display: "flex", alignItems: "center" }}>
                                                    <MarqueeTyographyAT userData={marqueeText ?? ''} />
                                                </Grid>
                                                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }}>
                                                    <Divider orientation="vertical" />
                                                </Grid>
                                            </>
                                        )}

                                        <Grid xs={12} sm={0.8} md={0.8} sx={{ display: "flex", justifyContent: { xs: "flex-end", sm: "flex-end", md: "flex-end" }, alignItems: "center", flexGrow: { xs: 1, sm: 0, md: 0 }, marginLeft: "auto", padding: "5px" }}>
                                            {(Number(props?.selectData?.patient_id) > 0 && editingIndex === null) && (
                                                <IconButton size="sm" sx={{ marginLeft: "5px" }} loading={sectionProperty?.isSavingLoading} color="primary" variant="solid" onClick={handleOnSend}>
                                                    <SendIcon sx={{ ...iconSize_13px }} />
                                                </IconButton>
                                            )}
                                            {editingIndex !== null && (
                                                <IconButton size="sm" sx={{ marginLeft: "5px" }} color="primary" variant="solid" onClick={handleOnSend}>
                                                    <UpdateIcon sx={{ ...iconSize_13px }} />
                                                </IconButton>
                                            )}
                                            {Number(props?.selectData?.patient_id) === 0 && (
                                                <IconButton size="sm" sx={{ marginLeft: "5px" }} color="primary" variant="solid" onClick={handleOnAdd}>
                                                    {editingIndex !== null ? <UpdateIcon sx={{ ...iconSize_13px }} /> : <AddIcon sx={{ ...iconSize_13px }} />}
                                                </IconButton>
                                            )}
                                        </Grid>
                                    </Grid>
                                </Grid>

                                {/* Right: Notes List */}
                                <Grid xs={12} sm={3.3} md={3.3} lg={3.3} sx={{ ...gridStyle, marginLeft: { md: "5px" } }}>
                                    <Box sx={{ marginBottom: "10px", display: "flex", justifyContent: "space-between", borderBottom: "1px solid grey" }}>
                                        <FormLabelAT>DateTime</FormLabelAT>
                                    </Box>
                                    <Sheet sx={{ overflow: "auto", borderRadius: "sm", height: "180px" }}>
                                        <List sx={{ maxHeight: "225px", "li:nth-child(even)": { backgroundColor: "#e6e6e6" } }}>
                                            {listdata?.map((messageDetails: IDuesDefault, index: number) => (
                                                <CustomListItem
                                                    key={index}
                                                    sx={{
                                                        width: "100%",
                                                        background: editingIndex === index ? "var(--Highlighter-Background)" : "transparent",
                                                        color: editingIndex === index ? "#fff" : "inherit",
                                                    }}
                                                >
                                                    <Grid container>
                                                        <Grid xs={10} sx={{ display: "flex", paddingLeft: "3px" }}>
                                                            <Stack
                                                                direction={"column"}
                                                                sx={{ display: "flex", justifyContent: "center", width: "100%", marginRight: "7px", background: editingIndex === index ? "var(--Highlighter-Background)" : "transparent" }}
                                                                onClick={() => onHandleMessageClick(messageDetails)}
                                                            >
                                                                {messageDetails?.txt_title_note && (
                                                                    <Typography level="body-sm" noWrap>{messageDetails?.txt_title_note}</Typography>
                                                                )}
                                                                <Typography level="title-sm">
                                                                    {isParseDateFormatter(messageDetails?.dt_dues_admission_date_time as Date, GlobalDateTimeFormat()) ?? ''}
                                                                </Typography>
                                                                {messageDetails?.created_by && messageDetails?.created_by !== "" && (
                                                                    <Typography level="body-sm" noWrap>{messageDetails?.created_by}</Typography>
                                                                )}
                                                            </Stack>
                                                        </Grid>
                                                        {listdata?.length > 0 && (
                                                            <Grid xs={2}>
                                                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                                                                    <Tooltip arrow title="Edit">
                                                                        <IconButton size="sm" variant='soft' onClick={() => handleOnEdit(Number(index))}>
                                                                            <EditIcon sx={{ ...iconSize_15px }} />
                                                                        </IconButton>
                                                                    </Tooltip>
                                                                    <Tooltip arrow title="Delete">
                                                                        <IconButton variant='soft' size="sm" color='danger' loading={sectionProperty?.isdeleteLoading} onClick={() => handleOnDelete(Number(index))}>
                                                                            <DeleteIcon sx={{ ...iconSize_15px }} />
                                                                        </IconButton>
                                                                    </Tooltip>
                                                                </Box>
                                                            </Grid>
                                                        )}
                                                    </Grid>
                                                </CustomListItem>
                                            ))}
                                        </List>
                                    </Sheet>
                                </Grid>
                            </Grid>
                        </Box>
                    </Grid>

                    <Grid sm={12} xs={12}>


                        <Stack direction={'row'} sx={{
                            // flex: '1 1 auto',
                            //  columnGap: 1,
                            display: "flex",
                            justifyContent: 'flex-end'
                        }}>
                            <Button
                                color='danger'
                                variant='soft'
                                sx={{
                                    flexGrow: 1
                                }}
                                startDecorator={<CloseIcon />}
                                onClick={() => props?.onClose()}
                            >{"Close"}</Button>

                        </Stack>

                    </Grid>

                </Grid>

            </LayoutSet1>
            <Modal open={visibleModalOpen} onClose={handleVisibleModalClose}>
                <ModalOverflow>
                    <ModalDialog size='sm'
                        sx={{
                            maxWidth: 700, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }}
                    >
                        <Grid container sx={containerSpacing2CSS}>
                            <Grid sm={12} xs={12}>

                                <Hcs_patient_visible_list_pop_seg ref={listRefData} defaultSelectedUsers={getValues("list_details")} />
                            </Grid>
                            <Grid sm={12} xs={12}>
                                <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                    <Button color='danger' variant='soft' sx={{ flexGrow: 1 }} onClick={handleVisibleModalClose}>Close</Button>
                                    <Button color='primary' onClick={onHandleSaveBnClick} sx={{ flexGrow: 1 }} variant='soft'>Submit</Button>
                                </Stack>
                            </Grid></Grid>
                    </ModalDialog>
                </ModalOverflow>
            </Modal>
        </FormProvider>
    );
};

export default React.memo(Bms_dues_notes_popup_detail_segment);
Bms_dues_notes_popup_detail_segment.displayName = 'Bms_dues_notes_popup_detail_segment';