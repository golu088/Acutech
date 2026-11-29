"use client";
import * as React from "react";
import { IconButton, Table, Stack, Typography } from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';
import ColumnTH1 from '@acutech_lib/ColumnTH1';
import { IUomGroupListTabDetails } from "./Isym_unit_of_measurement_group_list_section";
interface IProps {
    tab_uom_group_list?: IUomGroupListTabDetails | undefined
}
const SYM_unit_of_measurement_group_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_uom_group_list = props?.tab_uom_group_list
    const columns = tab_uom_group_list?.columns
    console.log('List1', props);
    const router = useRouter();

    const uom_list = [
        { sl: "2", uom_group_code: "Lt", uom_group_name: "Lt", uom_group_display_name: "Lt", uom_group_status: true, uom_des: "Lt", uom_group: "Volume" },
        { sl: "2", uom_group_code: "PACK 200", uom_group_name: "PACK 200 PCS", uom_group_display_name: "PACK 200 PCS", uom_group_status: true, uom_des: "PACK 200 PCS" },
        { sl: "3", uom_group_code: "STRIP 45 PCS", uom_group_name: "STRIP 45 PCS", uom_group_display_name: "STRIP 45 PCS", uom_group_status: true, uom_des: "STRIP 45 PCS" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" },
        { sl: "4", uom_group_code: "↓ million/cumm", uom_group_name: "↓ million/cumm", uom_group_display_name: "↓ million/cumm", uom_group_status: true, uom_des: "↓ million/cumm" }
    ]
    const [stripe, setStripe] = React.useState("odd");
    // const [diseaseData, setDiseaseData] = useState()
    const [editIndex, setEditIndex] = React.useState<number>()
    const handleOnEdit = (index: number) => {
        setEditIndex(index)
    };

    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <LayoutSet1
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
            title={tab_uom_group_list?.tab_display_name_1}>
            {uom_list && uom_list.length > 0 && (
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
                            {columns?.lbl_sl_no?.column_visibility && (
                                <ColumnTH1 scope="col"
                                    sx={{ width: 30 }}
                                    title={`${columns?.lbl_sl_no?.column_tool_tip}`}>
                                    {columns?.lbl_sl_no?.column_display_name_1}
                                </ColumnTH1>
                            )}

                            {columns?.lbl_uom_group_code?.column_visibility && (
                                <ColumnTH1 scope="col"
                                    sx={{ width: 70 }}
                                    title={`${columns?.lbl_uom_group_code?.column_tool_tip}`}>
                                    {columns?.lbl_uom_group_code?.column_display_name_1}
                                </ColumnTH1>
                            )}
                            {columns?.lbl_uom_group_name?.column_visibility && (
                                <ColumnTH1 scope="col"
                                    sx={{ width: 60 }}
                                    title={`${columns?.lbl_uom_group_name?.column_tool_tip}`}>
                                    {columns?.lbl_uom_group_name?.column_display_name_1}
                                </ColumnTH1>
                            )}
                            {columns?.lbl_display_name?.column_visibility && (
                                <ColumnTH1 scope="col" sx={{ width: 70 }}
                                    title={`${columns?.lbl_display_name?.column_tool_tip}`}>
                                    {columns?.lbl_display_name?.column_display_name_1}
                                </ColumnTH1>
                            )}
                            {columns?.lbl_status?.column_visibility && (
                                <ColumnTH1 scope="col" sx={{ width: 50 }}
                                    title={`${columns?.lbl_status?.column_tool_tip}`}>
                                    {columns?.lbl_status?.column_display_name_1}
                                </ColumnTH1>
                            )}
                            {columns?.lbl_action?.column_visibility && (
                                <ColumnTH1 scope="col" sx={{ width: 40 }}
                                    title={`${columns?.lbl_action?.column_tool_tip}`}>
                                    {columns?.lbl_action?.column_display_name_1}</ColumnTH1>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {uom_list?.map((data, index: number) => (
                            <tr key={index}
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: editIndex === index ? 'var(--Highlighter-Background)' : '',
                                }}>
                                <td data-label={"SL No"}>
                                    {index + 1}
                                </td>
                                <td data-label={"UOM Group Code"}>
                                    {data == undefined ? "" : data.uom_group_code}
                                </td>
                                <td height={"45px"} data-label={"UOM Group Name"}>
                                    {data.uom_group_name}
                                </td>
                                <td data-label={"UOM group Display Name"}>
                                    {data.uom_group_display_name}
                                </td>
                                <td data-label={"Status"}>
                                    {data.uom_group_status === true ? "Active" : "Inactive"}
                                </td>
                                <td data-label={"Action"}>
                                    <IconButton
                                        title={"Edit"}
                                        sx={CSSEditIconBtn1}
                                        onClick={() => {
                                            handleOnEdit(index)
                                        }}
                                        size="sm"
                                        variant="solid"
                                    >
                                        <EditIcon sx={{ ...iconSize_15px }} />
                                    </IconButton>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>

            )
            }
        </LayoutSet1 >

    );
};

export default React.memo(SYM_unit_of_measurement_group_list_segment);

SYM_unit_of_measurement_group_list_segment.displayName = "SYM_unit_of_measurement_group_list_segment";
