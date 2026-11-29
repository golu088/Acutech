"use client";
import * as React from "react";
import { CircularProgress, IconButton, Table, Stack, Typography } from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import { GetDiseaseListEP } from "@acutech_WEP_MASTER/HCS/hcs_diseasesWEB/hcs_diseaseWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IDiseaseListData, IProps } from "./Ihcs_disease_list_section";
import { useQuery } from "@tanstack/react-query";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetDiseaseGroupsEP } from "@acutech_WEP_GLOBAL/HCS/hcs_disease_groupsWEB/hcs_disease_groupsWEB";
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';
const Hcs_disease_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_disease_list = props?.tab_disease_list
    const column = props?.tab_disease_list?.columns
    console.log('List1', props);
    const router = useRouter();
    const { data: diseaseGroup, isLoading } = useQuery({
        queryKey: ['DiseaseGroupKey'],
        queryFn: async () => {
            return await GetDiseaseGroupsEP('diseaseGroup', true, 5, 1)
        },
    })
    console.log("datasev", diseaseGroup?.data);
    const { data: diseaseList, refetch: refetchDiseaseList } = useQuery({
        queryKey: ['DiseaseListKey'],
        queryFn: async () => {
            return await GetDiseaseListEP('', true, 5, 1)
        },
    });
    console.log("diseaseList", diseaseList?.data?.disease_id);

    const [stripe, setStripe] = React.useState("odd");
    // const [diseaseData, setDiseaseData] = useState()
    const [editIndex, setEditIndex] = React.useState<number>()
    const handleOnEdit = (data: { disease_id: number; }, index: number) => {
        setEditIndex(index)
        router.push(
            `/HCS/hcs_disease_form?disease_id=${data.disease_id}`
        );

    };
    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {
                return refetchDiseaseList();
            },
        }),
        [refetchDiseaseList]
    )
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <LayoutSet1
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
            title={tab_disease_list?.tab_display_name_1}>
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
            ) : diseaseList?.data && diseaseList?.data.length > 0 ? (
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
                                style={{ width: 40 }}>
                                SL No
                            </th>
                            {column?.lbl_disease_name?.column_visibility && (
                                <th scope="col"
                                    style={{ width: 70 }}>
                                    {column?.lbl_disease_name?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_disease_code?.column_visibility && (
                                <th scope="col"
                                    style={{ width: 60 }}>
                                    {column?.lbl_disease_code?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_seq_no?.column_visibility && (
                                <th scope="col" style={{ width: 40 }}>
                                    {column?.lbl_seq_no?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_description?.column_visibility && (
                                <th scope="col" style={{ width: 70 }}>
                                    {column?.lbl_description?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_severity?.column_visibility && (
                                <th scope="col" style={{ width: 50 }}>
                                    {column?.lbl_severity?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_status?.column_visibility && (
                                <th scope="col" style={{ width: 50 }}>
                                    {column?.lbl_status?.column_display_name_1}
                                </th>
                            )}
                            {column?.lbl_showInPricription?.column_visibility && (
                                <th scope="col" style={{ width: 70 }}>
                                    {column?.lbl_showInPricription?.column_display_name_1}
                                </th>
                            )}
                            <th scope="col" style={{ width: 40 }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {diseaseList?.data?.map((data: IDiseaseListData, index: number) => (
                            <tr key={data.disease_id}
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: editIndex === index ? 'var(--Highlighter-Background)' : '',
                                }}>
                                <td>{index + 1}</td>
                                {column?.lbl_disease_name?.column_visibility && (

                                    <td data-label={column?.lbl_disease_name?.column_display_name_1}>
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
                                                        sx={CSSListTextStyleTitle1}>
                                                        {data == undefined ? "" : data.disease_name}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>

                                )}

                                {column?.lbl_disease_code?.column_visibility && (
                                    <td height={"45px"} data-label={column?.lbl_disease_code?.column_display_name_1}>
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
                                                            sx={CSSListTextStyleTitle1} >{data.disease_code}</Typography>

                                                    </Stack>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_seq_no?.column_visibility && (
                                    <td data-label={column?.lbl_seq_no?.column_display_name_1}>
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
                                                        {data.sequence_number}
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
                                                        {data.disease_description}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_severity?.column_visibility && (
                                    <td data-label={column?.lbl_severity?.column_display_name_1}>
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
                                                        {data.severity}
                                                    </Typography>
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
                                                        {data.status === true ? 'Inactive' : 'Active'}
                                                    </Typography>
                                                </Stack>
                                            </Stack>
                                        </td>
                                    </td>
                                )}
                                {column?.lbl_showInPricription?.column_visibility && (
                                    <td data-label={column?.lbl_showInPricription?.column_display_name_1}>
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
                                                        sx={CSSListTextStyleTitle1}>
                                                        {data.showInPrescription === true ? 'Active' : 'Inactive'}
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
                                                        sx={CSSEditIconBtn1}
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
                    <Typography sx={CSSEditIconBtn1}>{diseaseGroup?.title}</Typography>
                </center>
            )}
        </LayoutSet1>

    );
};

export default React.memo(Hcs_disease_list_segment);

Hcs_disease_list_segment.displayName = "Hcs_disease_list_segment";
