import React from 'react'
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, IconButton, Sheet, Stack, Table, Typography } from '@mui/joy';
import EditIcon from '@mui/icons-material/Edit'
import { iconSize_15px } from "@acutech_appearance/iconSize"
import { INumericGroupFormColumnDetails, INumericGroupFormTabs } from './INumeric_Group';
import { INumericGroupList } from '../dms_component_master/Idms_components_master';
import { CSSListTextStyleTitle1, CSSTableHeader1 } from '@acutech_appearance/customStyle';
import { ITestComponent } from '../dms_component_master/dms_componet_master_group_list_type_segment';
import { useComponentMasterSection } from '../dms_component_master/dms_component_master_store';


interface IProps {
    columns: INumericGroupFormColumnDetails
    editIndex: number | null;
    testComponentData: ITestComponent[];
    segmentColValues: INumericGroupFormTabs | undefined,
    tabIndex: number;
    onEdit: (data: number) => void
}
const Dms_component_master_numeric_group_list_segment = (props: IProps) => {
    const [stripe, setStripe] = React.useState("odd");
    let column = props?.columns
    const componentMasterStore = useComponentMasterSection();
    const getNumericGroupList = React.useMemo(
        () => componentMasterStore.getNumericGroup()[Number(props?.tabIndex)],
        [componentMasterStore.getNumericGroup]
    );
    const numericGroupList = getNumericGroupList?.numeric_group

    return (

        <Sheet
            sx={{
                overflowX: 'auto',
                maxHeight: numericGroupList?.length > 5 ? 'calc(5 * 48px)' : 'auto',
                overflowY: numericGroupList?.length > 5 ? 'scroll' : 'auto',
                '--TableCell-height': '40px',
                // the number is the amount of the header rows.
                '--TableHeader-height': 'calc(1 * var(--TableCell-height))',
                // background: (
                //     theme,
                // ) => `linear-gradient(${theme.vars.palette.background.surface} 30%, rgba(255, 255, 255, 0)),
                //                 linear-gradient(rgba(255, 255, 255, 0), ${theme.vars.palette.background.surface} 70%) 0 100%,
                //                 radial-gradient(
                //                   farthest-side at 50% 0,
                //                   rgba(0, 0, 0, 0.12),
                //                   rgba(0, 0, 0, 0)
                //                  ),
                //                  radial-gradient(
                //                    farthest-side at 50% 100%,
                //                    rgba(0, 0, 0, 0.12),
                //                    rgba(0, 0, 0, 0)
                //                  )
                //                  0 100%`,
                backgroundSize: '100% 40px, 100% 40px, 100% 14px, 100% 14px',
                backgroundRepeat: 'no-repeat',
                backgroundAttachment: 'local, local, scroll, scroll',
                backgroundPosition:
                    '0 var(--TableHeader-height), 0 100%, 0 var(--TableHeader-height), 0 100%',
                backgroundColor: 'background.surface',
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
                        <th style={{ width: 150 }} title={`${column?.lbl_test_component?.column_tool_tip}`}>{column?.lbl_test_component?.column_display_name_1}</th>
                        <th style={{ width: 150 }} title={`${column?.lbl_display_name?.column_tool_tip}`}>{column?.lbl_display_name?.column_display_name_1}</th>
                        <th style={{ width: 150 }} title={`${column?.lbl_print?.column_tool_tip}`}>{column?.lbl_print?.column_display_name_1}</th>
                        <th style={{ width: 150 }} title={`${column?.lbl_methodology?.column_tool_tip}`}>{column?.lbl_methodology?.column_display_name_1}</th>
                        <th style={{ width: 50 }} title={`${column?.lbl_action?.column_tool_tip}`}>{column?.lbl_action?.column_display_name_1}</th>
                    </tr>
                </thead>
                <tbody>
                    {numericGroupList && numericGroupList?.map((row, index: number) => {
                        const vData = props?.testComponentData
                        const atc_test_component = vData?.find(
                            (x: ITestComponent) => x.test_component_id === Number(row?.atc_test_component)
                        );
                        return (
                            <tr key={index}
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: props?.editIndex === index ? 'var(--Highlighter-Background)' : '', // Change background color if row is selected

                                }}>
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
                                                    sx={CSSListTextStyleTitle1}>
                                                    {row.txt_seq_no}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label={column?.lbl_test_component?.column_display_name_1}>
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
                                <td data-label={column?.lbl_display_name?.column_display_name_1}>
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
                                                    {row.txt_display_name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label={column?.lbl_print?.column_display_name_1}>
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
                                                    {row.txt_print_name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>

                                <td data-label={column?.lbl_methodology?.column_display_name_1}>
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
                                                    {row.txt_test_methodology}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td>
                                <td data-label={column?.lbl_action?.column_display_name_1}>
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
                                                <IconButton size="sm"
                                                    title={"Edit"}
                                                    sx={{
                                                        minHeight: "1.6rem",
                                                        width: "20px",
                                                    }}
                                                    variant="solid"
                                                    onClick={() => props?.onEdit(index)}
                                                >
                                                    <EditIcon sx={{ ...iconSize_15px }} />
                                                </IconButton>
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

    )
}
export default React.memo(Dms_component_master_numeric_group_list_segment);
Dms_component_master_numeric_group_list_segment.displayName = "Dms_component_master_numeric_group_list_segment"