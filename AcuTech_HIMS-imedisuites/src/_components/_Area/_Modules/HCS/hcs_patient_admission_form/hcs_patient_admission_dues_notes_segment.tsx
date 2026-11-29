"use client";
import {
    Box,
    Button,
    Card, Divider,
    Grid,
    IconButton,
    List,
    ListItem,
    Modal, ModalDialog,
    ModalOverflow,
    Option, Sheet,
    Stack,
    Tooltip,
    Typography
} from "@mui/joy";
import * as React from "react";
import EditIcon from "@mui/icons-material/Edit";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import { IAdmissionFormTabDetails, ISessionUser } from "./Ihcs_patient_admission_form";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import SendIcon from '@mui/icons-material/Send';
import { toast } from "react-toastify";
import MarqueeTyographyAT from "@acutech_lib/MarqueeTyographyAT";
import AddIcon from '@mui/icons-material/Add';
import { v4 as uuidv4 } from "uuid";
import UpdateIcon from '@mui/icons-material/Update';
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetPatientNotesListEP, InsertUpdatePatientNotesEP } from "@acutech_WEP_FORMS/EMR/emr_patient_notesWEB/emr_patient_notes";
import InputRF from "@acutech_lib/InputRF";
import DeleteIcon from "@mui/icons-material/Delete";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import dynamic from "next/dynamic";
import { IUser } from "./hcs_patient_visible_list_pop_seg";
const messageListStr = [
    {
        created_by: "Miss. Ritika Devra",
        dt_dues_admission_date_time: '2023-11-04T00:00:00',
        last_updated_date: null,
        last_updated_by: "Miss. Charul Sinha",
        chk_dues_Editor: "<p>Sample <b>message</b> 1</p>",
    },
    {
        created_by: "Mrs. Dipti Chauhan",
        dt_dues_admission_date_time: '2023-11-04T00:00:00',
        last_updated_date: '2023-11-04T00:00:00',
        last_updated_by: "Miss. Advika Chauhan",
        chk_dues_Editor: "<p>Sample <b>message</b> 2</p>",
    },];
const Hcs_patient_visible_list_pop_seg = dynamic(
    () => import('./hcs_patient_visible_list_pop_seg'),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="User List..." sx={{ position: 'relative' }} />,
    }
);
interface ICustomListItem {
    label?: string;
    children?: React.ReactNode;
    sx?: SxProps;
    onClick?: () => void;
}

const CustomListItem = React.memo(
    ({ label, children, sx, onClick }: ICustomListItem) => {
        return (
            <ListItem
                sx={{
                    padding: "0px",
                    margin: "1px",
                    minHeight: 0,
                    borderRadius: "8px",
                }}
                onClick={onClick}
            >
                <Card
                    size="sm"
                    sx={{
                        padding: "3px",
                        overflow: "auto",
                        ...sx,
                        boxShadow: "xl",
                        background: "inherit",
                        backgroundColor: "inherit",
                    }}
                    onClick={onClick}
                >
                    {children}
                </Card>
            </ListItem>
        );
    }
);

const defaultMsgValue: IDuesDefault = {
    reference_id: "",
    dt_dues_admission_date_time: new Date(),
    created_by: '',
    last_updated_date: null,
    last_updated_by: '',
    chk_dues_Editor: '',
};

export interface IDuesDefault {
    reference_id?: string;
    dt_dues_admission_date_time?: Date | string | null | object;
    ddl_dues_visible_to?: string;
    chk_dues_Editor?: string;
    last_updated_by?: string;
    last_updated_date?: Date | string | null | object;
    created_by?: string,
    list_details?: any[],
    ddl_status?: string | number | null,
    ddl_severitry?: string | number | null,
    txt_title_note?: string
    patient_note_id?: null | number,
    patient_encounter_id?: null | number,
    billing_header_id?: null | number
    patient_id?: null | number
}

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
    patient_id: null
};
interface IlistDataRef {
    getData(): IUser[]
}


interface IProps {
    tab_dues: IAdmissionFormTabDetails | undefined;
    patientId?: number
    SessionUser?: ISessionUser
    patient_id?: number;
    billing_header_id?: number
}
type ILoadings = {
    isSavingLoading: boolean;
    sectionKey: string;
    isdeleteLoading: boolean;
};
const Hcs_patient_admission_dues_notes_segment = (
    {
        ref,
        tab_dues,
        patientId,
        SessionUser,
        patient_id,
        billing_header_id
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const listRefData = React.useRef<IlistDataRef>(null);
    const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
        isdeleteLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
    });
    const [open, setOpen] = React.useState<boolean>(false)
    const [listdata, setListData] = React.useState<IDuesDefault[]>([]);
    const [selectedMessage, setSelectedMessage] = React.useState<IDuesDefault | undefined>(defaultMsgValue);
    const [editingIndex, setEditingIndex] = React.useState<number | null>(null);
    const columns = tab_dues?.columns;
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const userData = watch("list_details")
    const messageVisibleToWatch = watch("ddl_dues_visible_to");

    const gridStyle: SxProps = {
        border: "1px solid grey",
        borderRadius: "4px",
        padding: "2px",
    };


    const { data: Status,

    } = useQuery({
        queryKey: ["BMS_DUES_STATUS"],
        queryFn: async () => {

            return await GetStatusValueEP("BMS_DUES_STATUS");
        },
    });
    const { data: severitry } = useQuery({
        queryKey: ["SYM_SEVERITY_LEVEL",],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP("SYM_SEVERITY_LEVEL", true, 5, 1);
            return res?.data;
        },
    });
    const {
        data: PatientNotesList,
        refetch: refetchPatientNotesList,
        isFetching: isPatientNotesListFetching,
        isLoading: PatientNotesListLoding,
        isError: isPatientNotesListError,
    } = useQuery({
        queryKey: ["PatientNotesList"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            return await GetPatientNotesListEP(patientId ?? '', billing_header_id ?? '', "", "", '', true, 5, 1);
        },
    });
    const messageListStr = React.useMemo(() => {
        return PatientNotesList?.data ?? []
    }, [PatientNotesList])
    const marqueeText = React.useMemo(() => {
        return userData && userData
            ?.map(x => `${x.user_name} (${x.user_display_name})`)
            .join(' | ');
    }, [userData]);

    React.useEffect(() => {
        setListData(messageListStr)
    }, [messageListStr]);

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
            created_by: SessionUser?.full_name,
            dt_dues_admission_date_time: pdata?.dt_dues_admission_date_time,
            last_updated_date: null,
            last_updated_by: '',
            chk_dues_Editor: pdata?.chk_dues_Editor ?? '',
        };

        if (editingIndex !== null) {
            setListData(prev => {
                const updated = [...prev];
                updated[editingIndex] = newMessage;
                return updated;
            });
            setEditingIndex(null);
        } else {
            setListData(prev => [...prev, newMessage]);
        }

        setSelectedMessage(defaultMsgValue)
        // setUserData([])
        reset({ ...defaultValue });
    }, [editingIndex, getValues, reset, SessionUser]);

    const handleOnEdit = (index: number) => {
        const lisColumnAT1ata = listdata[index]
        reset({
            reference_id: lisColumnAT1ata?.reference_id,
            dt_dues_admission_date_time: new Date(lisColumnAT1ata?.dt_dues_admission_date_time as Date),
            chk_dues_Editor: lisColumnAT1ata?.chk_dues_Editor,
            created_by: lisColumnAT1ata?.created_by,
            last_updated_date: lisColumnAT1ata?.last_updated_date,
            last_updated_by: lisColumnAT1ata?.last_updated_by,
            patient_note_id: lisColumnAT1ata?.patient_note_id ?? null,
            txt_title_note: lisColumnAT1ata?.txt_title_note ?? '',
            ddl_status: lisColumnAT1ata?.ddl_status ?? '',
            patient_encounter_id: lisColumnAT1ata?.patient_encounter_id ?? null,
            billing_header_id: lisColumnAT1ata?.billing_header_id ?? null,
            patient_id: lisColumnAT1ata?.patient_id ?? patient_id,
            ddl_severitry: lisColumnAT1ata?.ddl_severitry ?? null,
            ddl_dues_visible_to: lisColumnAT1ata?.ddl_dues_visible_to ?? '',
            list_details: lisColumnAT1ata?.list_details ?? [],

        })
        setEditingIndex(index);
        setSelectedMessage(lisColumnAT1ata);
    }

    const onHandleMessageClick = (
        messageDetail: IDuesDefault | undefined
    ) => {
        setSelectedMessage(messageDetail);
        // setUserData([])
    };

    const handleOnSend = async () => {
        const listData = getValues();
        const userIds = listData?.list_details &&
            listData?.list_details?.length > 0
            ? listData?.list_details?.map(item => item.user_id).join(',')
            : '';

        const payload = {
            ...listData,
            created_by: SessionUser?.full_name,
            validate_user_id: SessionUser?.user_id,
            patient_encounter_id: listData?.patient_encounter_id ?? patientId,
            patient_id: listData?.patient_id ?? patient_id,
            billing_header_id: listData?.billing_header_id ?? billing_header_id,
            patient_note_id: listData?.patient_note_id ?? null,
            note_category: 'DUES_NOTES',
            note_title: listData?.txt_title_note ?? '',
            note_description: listData?.chk_dues_Editor ?? '',
            notes_status_id: listData?.ddl_status ?? null,
            due_amount: null,
            reminder_date: '',
            user_filter:
                listData?.ddl_dues_visible_to === 'All'
                    ? null
                    : listData?.ddl_dues_visible_to === 'SELF'
                        ? 0
                        : listData?.ddl_dues_visible_to === 'LIST'
                            ? userIds
                            : "",
            is_internal: true,
            is_pinned: false,
            deleted_by: null,
            deleted_on: null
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
            json_filter: null
        };
        console.log("Json", jsonobj)
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
            const res = await InsertUpdatePatientNotesEP(jsonobj);
            toast[res.action as "success"](res?.title);
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
                isNavigator: true,
            }));

            if (res.action === "success") {
                setSelectedMessage(defaultMsgValue);
                setEditingIndex(null);
                await refetchPatientNotesList()
            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }

    }

    const handleClose = async () => {
        setOpen(false)
    };
    const onHandleSaveBnClick = async () => {
        const listData = await listRefData?.current?.getData();
        if (listData && listData?.length > 0) {
            setValue("list_details", listData)
            handleClose()
        } else {
            toast.error("Please select At-Least 1 Item.");
        }
    };
    React.useImperativeHandle(ref, () => ({
        DuesData: async () => {
            return listdata;
        },
        clearAll: async () => {
            setListData([])
            // setUserData([])
            setSelectedMessage(defaultMsgValue)
            setEditingIndex(null)
            reset({ ...defaultValue });
        },
    }),
        [listdata]
    );

    React.useEffect(() => {
        if (messageVisibleToWatch !== "") {
            return setOpen(messageVisibleToWatch === "LIST");
        }
        // if (messageVisibleToWatch !== "" && messageVisibleToWatch !== "LIST") {
        //   return setValue("list_details", [])
        // }
    }, [messageVisibleToWatch])

    const visible = React.useMemo(() => {
        const fValue = columns?.ddl_dues_visible_to?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_dues_visible_to?.column_filter_values]);

    const handleOnDelete = async (index: number) => {
        try {
            const messageToDelete = listdata[index];

            if (!messageToDelete?.patient_note_id) {
                toast.error("Cannot delete this note");
                return;
            }

            setSectionProperties((prev) => ({ ...prev, isdeleteLoading: true }));

            const deletePayload = {
                json_dues: JSON.stringify([{
                    patient_note_id: messageToDelete?.patient_note_id,
                    deleted_by: SessionUser?.user_id,
                    deleted_on: new Date(),
                }]),
                flag: 'DELETE',
                status: true,
                user_id: SessionUser?.user_id ?? 1,
                session_id: "",
                language_id: 0,
                location_id: 0,
                installation_id: 1,
                org_id: 5,
                json_filter: null
            };

            const res = await InsertUpdatePatientNotesEP(deletePayload);

            toast[res.action as "success"](res?.title || "Note deleted successfully");

            if (res.action === "success") {
                setListData(prev => prev.filter((_, i) => i !== index));
                setSelectedMessage(defaultMsgValue);
                setEditingIndex(null);
                await refetchPatientNotesList();
            }

        } catch (error) {
            toast.error("Failed to delete note");
        } finally {
            setSectionProperties((prev) => ({ ...prev, isdeleteLoading: false }));
        }
    };
    return (
        <Box>
            <FormProvider {...formMethods}>
                <Box sx={{ overflowY: 'auto', maxHeight: '100vh', padding: 1 }}>
                    <Grid container sx={containerSpacing2CSS}>
                        <Grid xs={12} sm={8.5} md={8.5} lg={8.5} container>
                            <Grid xs={12} >
                                <InputRF name={"txt_title_note"} label={"Title Note"} autoComplete='off'></InputRF>
                            </Grid>
                            {columns?.chk_dues_Editor?.column_visibility && (

                                <Grid xs={12}
                                    sx={{
                                        ...gridStyle,
                                        borderRadius: "4px 4px 0px 0px",
                                        height: "180px",
                                        overflow: "scroll",
                                    }}
                                >
                                    <CKEditorClientRF
                                        label={columns?.chk_dues_Editor?.column_display_name_1}
                                        name="chk_dues_Editor"
                                    ></CKEditorClientRF>
                                </Grid>
                            )}

                            <Grid xs={12} md={12} sm={12} container
                                sx={{
                                    ...gridStyle,
                                    borderTop: "0px",
                                    borderRadius: "0px 0px 4px 4px",
                                    flexWrap: "wrap",
                                    alignItems: "stretch",
                                }}  >
                                {columns?.dt_dues_admission_date_time?.column_visibility && (

                                    <Grid xs={12} sm={3} md={3} >
                                        <DateTimePickerRF
                                            label={columns?.dt_dues_admission_date_time?.column_display_name_1}
                                            name="dt_dues_admission_date_time"
                                            format="yyyy-MM-dd HH:mm"
                                            formControlSx={{
                                                width: "100%",
                                            }}
                                        ></DateTimePickerRF>
                                        {/* </Box> */}
                                    </Grid>
                                )}

                                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                    <Divider orientation="vertical"></Divider>
                                </Grid>

                                {isLastUpdatedAvl && (
                                    <Grid xs={12} sm={2.5} md={2.5} sx={{ padding: "5px", display: "flex" }}   >
                                        <Stack spacing={0.8}>
                                            {selectedMessage?.last_updated_by &&
                                                selectedMessage?.last_updated_by !== "" && (
                                                    <Tooltip arrow title="Last Updated By">
                                                        <Typography
                                                            sx={{
                                                                fontSize: "12px",
                                                            }}
                                                            endDecorator={
                                                                <FormLabelAT>
                                                                    {selectedMessage?.last_updated_by}
                                                                </FormLabelAT>
                                                            }
                                                        >
                                                            <PersonIcon fontSize="small"></PersonIcon>
                                                        </Typography>
                                                    </Tooltip>
                                                )}

                                            {selectedMessage?.last_updated_date &&
                                                selectedMessage?.last_updated_date !== null && (
                                                    <Tooltip arrow title="Last Updated Date">
                                                        <Typography
                                                            sx={{
                                                                fontSize: "12px",
                                                            }}
                                                            endDecorator={
                                                                <FormLabelAT>
                                                                    {isParseDateFormatter(selectedMessage?.last_updated_date as Date, GlobalDateTimeFormat()) ?? ''}
                                                                </FormLabelAT>
                                                            }
                                                        >
                                                            <CalendarMonthIcon
                                                                sx={{ fontSize: "18px" }}
                                                            ></CalendarMonthIcon>
                                                        </Typography>
                                                    </Tooltip>
                                                )}
                                        </Stack>
                                    </Grid>
                                )}
                                {isLastUpdatedAvl && (
                                    <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                        <Divider orientation="vertical"></Divider>
                                    </Grid>)}
                                {columns?.ddl_dues_visible_to?.column_visibility && (

                                    <Grid xs={12} sm={isLastUpdatedAvl ? 1.5 : 2} md={isLastUpdatedAvl ? 1.5 : 2}  >
                                        <SelectRF name="ddl_dues_visible_to" label={columns?.ddl_dues_visible_to?.column_display_name_1}>
                                            {visible?.map((x, index) => (
                                                <Option key={x.code} value={x.code}>{x.value}</Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                )}
                                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                    <Divider orientation="vertical"></Divider>
                                </Grid>
                                <Grid xs={12} sm={isLastUpdatedAvl ? 2 : 3.1} md={isLastUpdatedAvl ? 2 : 3.1}  >
                                    <SelectRF name="ddl_status" label={"Status"}>
                                        <Option value={null}>{"Select"}</Option>
                                        {Status?.data?.map((x: { code: string, id: number }, index: number) => (
                                            <Option key={x.id} value={x.id}>{x.code}</Option>
                                        ))}
                                    </SelectRF>
                                </Grid>
                                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                    <Divider orientation="vertical"></Divider>
                                </Grid>
                                <Grid xs={12} sm={isLastUpdatedAvl ? 2 : 3.1} md={isLastUpdatedAvl ? 2 : 3.1}  >
                                    <SelectRF name="ddl_severitry" label={"Severitry"}>
                                        <Option value={null}>{"Select"}</Option>
                                        {severitry?.map((x: { value: string, quick_code_value_id: number }, index: number) => (
                                            <Option key={x.quick_code_value_id} value={x.value}>{x.value}</Option>
                                        ))}
                                    </SelectRF>
                                </Grid>
                                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                    <Divider orientation="vertical"></Divider>
                                </Grid>
                                {userData && userData?.length > 0 && (
                                    <Grid xs={12} sm={4} md={4} sx={{ display: "flex", alignItems: "center" }}>
                                        <MarqueeTyographyAT userData={marqueeText ?? ''} />
                                    </Grid>
                                )}
                                {userData && userData?.length > 0 && (
                                    <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                                        <Divider orientation="vertical"></Divider>
                                    </Grid>)}
                                <Grid xs={12} sm={0.8} md={0.8}
                                    sx={{
                                        display: "flex",
                                        justifyContent: { xs: "flex-end", sm: "flex-end", md: "flex-end" },
                                        alignItems: "center",

                                        alignSelf: "center",
                                        flexGrow: { xs: 1, sm: 0, md: 0 },
                                        marginLeft: "auto",
                                        padding: "5px",
                                    }}
                                >
                                    {(Number(patient_id) > 0 && editingIndex === null) && (
                                        <IconButton size="sm" sx={{ marginLeft: "5px", }} loading={sectionProperty?.isSavingLoading}
                                            color="primary" variant="solid" onClick={handleOnSend} >
                                            <SendIcon sx={{ ...iconSize_13px }} />  </IconButton>)}

                                    {editingIndex !== null && (
                                        <IconButton size="sm" sx={{ marginLeft: "5px" }} color="primary" variant="solid" onClick={handleOnSend}   >
                                            <UpdateIcon sx={{ ...iconSize_13px }} />
                                        </IconButton>


                                    )}
                                    {Number(patient_id) === 0 && (
                                        <IconButton size="sm" sx={{ marginLeft: "5px" }} color="primary" variant="solid" onClick={handleOnAdd}   >
                                            {editingIndex !== null ? <UpdateIcon sx={{ ...iconSize_13px }} /> : <AddIcon sx={{ ...iconSize_13px }} />}
                                        </IconButton>


                                    )}

                                </Grid>
                            </Grid>
                        </Grid>

                        <Grid xs={12} sm={3.3} md={3.3} lg={3.3} sx={{
                            ...gridStyle, marginLeft: { md: "5px" },
                        }} >
                            <Box
                                sx={{
                                    marginBottom: "10px",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    borderBottom: "1px solid grey",
                                }}
                            >
                                <FormLabelAT>DateTime</FormLabelAT>
                            </Box>

                            <Sheet
                                sx={{
                                    overflow: "auto",
                                    borderRadius: "sm",
                                    height: "180px"
                                }}
                            >
                                <List
                                    sx={{
                                        maxHeight: "225px",
                                        "li:nth-child(even)": {
                                            backgroundColor: "#e6e6e6",
                                        },
                                    }}
                                >
                                    {listdata && listdata?.map(
                                        (messageDetails: IDuesDefault, index: number) => {
                                            return (
                                                <CustomListItem
                                                    key={index}
                                                    sx={{
                                                        width: "100%",
                                                        background:
                                                            editingIndex === index
                                                                ? "var(--Highlighter-Background)" : "transparent",

                                                        color:
                                                            editingIndex === index
                                                                ? "#fff"
                                                                : "inherit",
                                                    }}
                                                >
                                                    <Grid container>
                                                        <Grid
                                                            xs={10}
                                                            sx={{ display: "flex", paddingLeft: "3px" }}
                                                        >
                                                            <Stack
                                                                direction={"column"}
                                                                sx={{
                                                                    display: "flex",
                                                                    justifyContent: "center",
                                                                    width: "100%",
                                                                    marginRight: "7px",
                                                                    background:
                                                                        editingIndex === index
                                                                            ? "var(--Highlighter-Background)" : "transparent",

                                                                }}
                                                                onClick={() => {
                                                                    onHandleMessageClick(messageDetails);
                                                                }}
                                                            >
                                                                {messageDetails?.txt_title_note && (
                                                                    <Typography level="body-sm" noWrap>
                                                                        {messageDetails?.txt_title_note}
                                                                    </Typography>
                                                                )}
                                                                <Typography level="title-sm">
                                                                    {isParseDateFormatter(messageDetails?.dt_dues_admission_date_time as Date, GlobalDateTimeFormat()) ?? ''}
                                                                </Typography>

                                                                {messageDetails?.created_by &&
                                                                    messageDetails?.created_by !== "" && (
                                                                        <Typography level="body-sm" noWrap>
                                                                            {messageDetails?.created_by}
                                                                        </Typography>
                                                                    )}
                                                            </Stack>
                                                        </Grid>

                                                        {listdata && listdata?.length > 0 && (
                                                            <Grid xs={2}>
                                                                <Box
                                                                    sx={{
                                                                        display: "flex",
                                                                        justifyContent: "center",
                                                                        alignItems: "center",
                                                                        width: "100%",
                                                                    }}
                                                                >
                                                                    <Tooltip arrow title="Edit">
                                                                        <IconButton
                                                                            size="sm"
                                                                            variant='soft'
                                                                            onClick={() => {
                                                                                handleOnEdit(Number(index))
                                                                            }}
                                                                        >
                                                                            {/* <Chip
                                                                                                                       sx={{
                                                                                                                           cursor: "pointer",
                                                                                                                       }}
                                                                                                                   > */}
                                                                            <EditIcon
                                                                                sx={{
                                                                                    ...iconSize_15px
                                                                                    // fontSize: "15px",
                                                                                    // marginTop: "6px",
                                                                                }}
                                                                            ></EditIcon>
                                                                            {/* </Chip> */}
                                                                        </IconButton>
                                                                    </Tooltip>
                                                                    <Tooltip arrow title="Delete">
                                                                        <IconButton
                                                                            variant='soft'
                                                                            size="sm"
                                                                            color='danger'
                                                                            loading={sectionProperty?.isdeleteLoading}
                                                                            onClick={() => {
                                                                                handleOnDelete(Number(index))
                                                                            }}
                                                                        >

                                                                            <DeleteIcon
                                                                                sx={{
                                                                                    ...iconSize_15px

                                                                                }}
                                                                            ></DeleteIcon>
                                                                        </IconButton>
                                                                    </Tooltip>
                                                                </Box>
                                                            </Grid>
                                                        )}
                                                    </Grid>
                                                </CustomListItem>
                                            );
                                        }
                                    )}
                                </List>
                            </Sheet>
                        </Grid>
                    </Grid>
                </Box>
            </FormProvider>
            <Modal
                open={open}
                onClose={handleClose}>
                <ModalOverflow>
                    <ModalDialog
                        size='sm'
                        sx={{
                            maxWidth: 600, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }} >

                        <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>
                            <Grid xs={12}>
                                <Hcs_patient_visible_list_pop_seg ref={listRefData} defaultSelectedUsers={getValues("list_details")} /></Grid>

                            <Grid xs={12}>
                                <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                    <Button
                                        color='danger'
                                        variant='soft'
                                        sx={{
                                            flexGrow: 1
                                        }}
                                        onClick={handleClose}
                                    >Close</Button>
                                    <Button
                                        color='primary'
                                        onClick={onHandleSaveBnClick}
                                        sx={{
                                            flexGrow: 1
                                        }}
                                        variant='soft'>Submit</Button>
                                </Stack>

                            </Grid>
                        </Grid>

                    </ModalDialog >
                </ModalOverflow>
            </Modal>
        </Box>

    );
};

export default React.memo(Hcs_patient_admission_dues_notes_segment);
Hcs_patient_admission_dues_notes_segment.displayName = "Hcs_patient_admission_dues_notes_segment";
CustomListItem.displayName = "CustomListItem";





















