import React from 'react';
import "@acutech_appearance/responsive_tabel.css";
import { Box, IconButton, Sheet, Stack, Table, Typography } from '@mui/joy';
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { INumericClubList } from '../dms_component_master/Idms_components_master';
import { INumericClubFormColumnDetails } from './INumeric_Club';
import { CSSListTextStyleTitle1, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import { ITestComponent } from '../dms_component_master/dms_componet_master_group_list_type_segment';
import { useComponentMasterSection } from '../dms_component_master/dms_component_master_store';
import { useQuery } from '@tanstack/react-query';
import { GetTestComponnetGroupListEP } from '@acutech_WEP_MASTER/DMS/dms_test_componentsWEB/dms_test_componentsWEB';


interface IProps {
    columns?: INumericClubFormColumnDetails | undefined
    editIndex: number | null
    tabIndex: number
    testComponentData: ITestComponent[];
    onEdit: (data: number) => void
}
const Dms_component_master_numeric_club_list_segment = (props: IProps) => {
    const [stripe, setStripe] = React.useState("odd");
    const componentMasterStore = useComponentMasterSection();
    const getNumericClubByIndex = React.useMemo(
        () => componentMasterStore.getNumericClub()[Number(props?.tabIndex)],
        [componentMasterStore.getNumericClub]
    );
    const numericClubList = getNumericClubByIndex?.numeric_club
    const { data: getTestComponentGroup } = useQuery({
        queryKey: ["testComponentGroupKey"],
        queryFn: async () => {
            return await GetTestComponnetGroupListEP(true);
        },
    });
    console.log("getNumericClubByIndex", getNumericClubByIndex, props?.tabIndex);

    let column = props?.columns
    return (

        <Sheet
            sx={{
                overflowX: 'auto',
                maxHeight: numericClubList?.length > 5 ? 'calc(5 * 48px)' : 'auto',
                overflowY: numericClubList?.length > 5 ? 'scroll' : 'auto',
            }}
        >
            <Table size="sm"
                className="list_table"
                stickyHeader
                stripe={stripe}
                sx={CSSTableHeader1}
                borderAxis="both"
            >
                <thead>
                    <tr>
                        <th style={{ width: 50 }} title={`${column?.lbl_seq_no?.column_tool_tip}`}>{column?.lbl_seq_no?.column_display_name_1}</th>
                        <th style={{ width: 150 }} title={`${column?.lbl_test_component_group?.column_tool_tip}`}>{column?.lbl_test_component_group?.column_display_name_1}</th>
                        <th style={{ width: 120 }} title={`${column?.lbl_test_component?.column_tool_tip}`}>{column?.lbl_test_component?.column_display_name_1}</th>
                        <th style={{ width: 120 }} title={`${column?.lbl_display_name?.column_tool_tip}`}>{column?.lbl_display_name?.column_display_name_1}</th>
                        <th style={{ width: 120 }} title={`${column?.lbl_print?.column_tool_tip}`}>{column?.lbl_print?.column_display_name_1}</th>
                        <th style={{ width: 100 }} title={`${column?.lbl_methodology?.column_tool_tip}`}>{column?.lbl_methodology?.column_display_name_1}</th>
                        <th style={{ width: 60 }} title={`${column?.lbl_status?.column_tool_tip}`}>{column?.lbl_status?.column_display_name_1}</th>
                        <th style={{ width: 50 }} title={`${column?.lbl_action?.column_tool_tip}`}>{column?.lbl_action?.column_display_name_1}</th>
                    </tr>
                </thead>
                <tbody>
                    {numericClubList && numericClubList?.map((row: INumericClubList, index: number) => {
                        const vData = props?.testComponentData
                        const atc_test_component = vData?.find(
                            (x: ITestComponent) => x.test_component_id === Number(row?.atc_test_component)
                        );
                        const findComponentGroup = getTestComponentGroup?.data.find((x: { test_component_group_id: number }) => x?.test_component_group_id === row?.ddl_test_component_group)
                        const isGroupComponenet = row?.ddl_test_component_group;
                        const cm_Display_Name = isGroupComponenet ? row.txt_group_display_name : row?.txt_component_display_name;
                        const cm_Print_Name = isGroupComponenet ? row?.txt_print_name : row?.txt_component_print_name
                        const cm_Methodology = isGroupComponenet ? row?.txt_group_methodology : row?.txt_test_methodology
                        return (
                            <tr key={index}
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: props?.editIndex === index ? 'var(--Highlighter-Background)' : ''
                                }}>
                                <td data-label={column?.lbl_seq_no?.column_display_name_1}
                                >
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
                                                    {row.txt_seq_no}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Test Component Group'>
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
                                                    {findComponentGroup?.component_group_name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Test Component'>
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
                                                    {atc_test_component?.test_component_code}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Display Name'>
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
                                                    {cm_Display_Name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Print Name'>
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
                                                    {cm_Print_Name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Test Methodology'>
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
                                                    {cm_Methodology}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Status'>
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
                                                    {row.swt_status ? "Active" : "Inactive"}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label='Action'>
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
                                                <Box sx={{ display: 'flex', gap: 1 }}>

                                                    <IconButton size="sm"
                                                        variant='solid'
                                                        onClick={() => props?.onEdit(index)}
                                                    >
                                                        <EditIcon sx={{ ...iconSize_15px }} />
                                                    </IconButton>

                                                </Box>
                                            </Stack>
                                        </Stack>

                                    </td>
                                </td>
                            </tr>
                        )
                    })}

                </tbody>
            </Table>
        </Sheet>
        //    </LayoutSet1>
    )
}
export default React.memo(Dms_component_master_numeric_club_list_segment);
Dms_component_master_numeric_club_list_segment.displayName = "Dms_component_master_numeric_club_list_segment"