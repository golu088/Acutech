"use client";
import React from "react";
import {
    CircularProgress, Grid, IconButton, Modal, ModalDialog, Table, Stack, Typography
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useQuery } from "@tanstack/react-query";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IDiseaseGroupListData, IGroupDiseaseDefault, IProps } from "./Ihcs_disease_group_list_section";
import Hcs_disease_form_group_segment from "../hcs_disease_group_form/hcs_disease_form_group_segment";
import { GetDiseaseGroupsEP } from "@acutech_WEP_GLOBAL/HCS/hcs_disease_groupsWEB/hcs_disease_groupsWEB";
import { CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';

const initValues: IGroupDiseaseDefault = {
    txt_disease_group_name: '',
    txt_group_code: '',
    swt_status: null,
    discription: ''
};


const Hcs_disease_group_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_disease_group_list = props?.tab_disease_group_list
    const router = useRouter();
    const [open, setOpen] = React.useState<boolean>(false);
    const { data: diseaseGroup, isLoading, refetch: refetchDiseaseGroupList } = useQuery({
        queryKey: ['DiseaseGroupKey'],
        queryFn: async () => {
            return await GetDiseaseGroupsEP('diseaseGroup', true, 5, 1)
        },
    })
    console.log("datasev", diseaseGroup?.data);

    const [modelData, setModelData] = React.useState<IDiseaseGroupListData>();
    const [stripe, setStripe] = React.useState("odd");
    const [editIndex, setEditIndex] = React.useState<number>()
    const handleOnEdit = (data: IDiseaseGroupListData, index: number) => {
        setEditIndex(index)
        if (props?.onEdit) {
            props?.onEdit(data);
        } else {
            setModelData(data);
            setOpen(true)
        }
    };
    const column = props?.tab_disease_group_list?.columns
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return refetchDiseaseGroupList();
            },
        }),
        [refetchDiseaseGroupList]
    )
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <LayoutSet1
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
            title={tab_disease_group_list?.tab_display_name_1} >
            {isLoading ? (
                <center>
                    <CircularProgress
                        sx={{
                            "--CircularProgress-size": "20px",
                        }}
                        size="sm"
                        variant="plain"
                    />
                </center>
            ) : diseaseGroup?.data && diseaseGroup?.data.length > 0 ? (
                <Table
                    className="list_table"
                    size="sm"
                    aria-label="striped table"
                    stripe={stripe}
                    borderAxis="xBetween"
                    sx={CSSTableHeader1}
                >
                    <thead>
                        <tr>
                            <th scope="col"
                                style={{ width: 40 }}>SL No.</th>
                            {column?.lbl_disease_group_name?.column_visibility && (
                                <th scope="col" style={{ width: 100 }}>
                                    {column?.lbl_disease_group_name?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_disease_group_code?.column_visibility && (
                                <th scope="col" style={{ width: 70 }}>
                                    {column?.lbl_disease_group_code?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_status?.column_visibility && (
                                <th scope="col" style={{ width: 60 }}>
                                    {column?.lbl_status?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_description?.column_visibility && (
                                <th scope="col" style={{ width: 100 }}>
                                    {column?.lbl_description?.column_display_name_1}
                                </th>
                            )}
                            <th scope="col" style={{ width: 40 }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {diseaseGroup?.data?.map((data: IDiseaseGroupListData, index: number) => (
                            <tr key={data.disease_group_id}
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: editIndex === index ? 'var(--Highlighter-Background)' : '',
                                }}>
                                <td>{index + 1}</td>
                                {column?.lbl_disease_group_name?.column_visibility && (
                                    <td data-label={column?.lbl_disease_group_name?.column_display_name_1}>
                                        <td scope="row">
                                            <Stack
                                                direction={"row"}
                                                style={{
                                                    alignItems: "center",
                                                    justifyContent: "flex-end",
                                                }}
                                                spacing={1}
                                            >
                                                <Stack
                                                    direction={"column"}
                                                    style={{ textAlign: "start" }}
                                                >
                                                    <Typography sx={CSSListTextStyleTitle1}>
                                                        {data == undefined ? "" : data.disease_group_name}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_disease_group_code?.column_visibility && (
                                    <td height={"45px"} data-label={column?.lbl_disease_group_code?.column_display_name_1}>
                                        <td scope="row">
                                            <Stack
                                                direction={"row"}
                                                style={{
                                                    alignItems: "center",
                                                    justifyContent: "flex-end",
                                                }}
                                                spacing={1}
                                            ><Stack
                                                marginBottom={""}
                                                direction={"column"}
                                                style={{ textAlign: "start" }}
                                            >
                                                    <Stack
                                                        direction={'row'}
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center'

                                                        }} >
                                                        <Typography
                                                            sx={CSSListTextStyleTitle1}
                                                        >{data.disease_group_code}</Typography>

                                                    </Stack>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_status?.column_visibility && (
                                    <td data-label={column?.lbl_status?.column_display_name_1}>
                                        <td scope="row">
                                            <Stack
                                                direction={"row"}
                                                style={{
                                                    alignItems: "center",
                                                    justifyContent: "flex-end",
                                                }}
                                                spacing={1}
                                            >
                                                <Stack
                                                    direction={"column"}
                                                    style={{ textAlign: "start" }}
                                                >
                                                    <Typography
                                                        sx={CSSListTextStyleTitle1} >
                                                        {data.status === true ? 'Active' : 'Inactive'}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_description?.column_visibility && (
                                    <td data-label={column?.lbl_description?.column_display_name_1}>
                                        <td scope="row">
                                            <Stack
                                                direction={"row"}
                                                style={{
                                                    alignItems: "center",
                                                    justifyContent: "flex-end",
                                                }}
                                                spacing={1}
                                            >
                                                <Stack
                                                    direction={"column"}
                                                    style={{ textAlign: "start" }}
                                                >
                                                    <Typography
                                                        sx={CSSListTextStyleTitle1} >
                                                        {data.disease_group_description}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_edit?.column_visibility && (
                                    <td data-label={column?.lbl_edit?.column_display_name_1}>
                                        <td scope="row">
                                            <Stack
                                                direction={"row"}
                                                style={{
                                                    alignItems: "center",
                                                    justifyContent: "flex-end",
                                                }}
                                                spacing={1}
                                            >
                                                <Stack
                                                    direction={"row"}
                                                    spacing={1}
                                                    style={{ textAlign: "start" }}
                                                >
                                                    <IconButton
                                                        title={column?.lbl_edit?.column_tool_tip ?? ''}
                                                        sx={{
                                                            minHeight: "1.5rem",
                                                            width: "20px",
                                                        }}
                                                        onClick={() => {
                                                            handleOnEdit(data, index)
                                                        }}
                                                        size="sm"
                                                        variant="solid"
                                                    >
                                                        <EditIcon sx={{ ...iconSize_15px }} />

                                                    </IconButton>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </Table>



            ) : (
                <center>
                    <Typography sx={CSSListTextStyleTitle1}>{diseaseGroup?.title}</Typography>
                </center>
            )}


            <Modal open={open} onClose={() => setOpen(false)}>
                <ModalDialog
                    sx={{ height: '500px', padding: '0', margin: '0', paddingTop: '0px', marginTop: '0px', width: '80%' }}>
                    <Grid >
                        <Hcs_disease_form_group_segment data={modelData} tab_disease_group={props?.tab_disease_group} ></Hcs_disease_form_group_segment>
                    </Grid>
                </ModalDialog>
            </Modal>
        </LayoutSet1>
    );
};

export default React.memo(Hcs_disease_group_list_segment);

Hcs_disease_group_list_segment.displayName = "Hcs_disease_group_list_segment";
