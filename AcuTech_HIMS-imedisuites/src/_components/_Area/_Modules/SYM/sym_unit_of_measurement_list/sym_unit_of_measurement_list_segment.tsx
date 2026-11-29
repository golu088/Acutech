"use client";
import * as React from "react";
import { IconButton, Table, Sheet } from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { CSSEditIconBtn1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';
import { IUomListTabDetails } from "../sym_referred_by_master_list/Isym_referred_by_master_list_segment";
import ColumnTH1 from '@acutech_lib/ColumnTH1';
interface IProps {
    tab_uom_list?: IUomListTabDetails | undefined
}
const SYM_unit_of_measurement_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_uom_list = props?.tab_uom_list
    const columns = tab_uom_list?.columns
    const router = useRouter();
    const uom_list = [
        { sl: "2", uom_code: "Lt", uom_name: "Lt", uom_display_name: "Lt", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "Lt", uom_group: "Volume" },
        {
            sl: "2", uom_code: "PACK 200", uom_name: "PACK 200 PCS", uom_display_name: "PACK 200 PCS", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "PACK 200 PCS", uom_group: "Item"
        },
        { sl: "3", uom_code: "STRIP 45 PCS", uom_name: "STRIP 45 PCS", uom_display_name: "STRIP 45 PCS", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "STRIP 45 PCS", uom_group: "Drugs" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "1" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "12" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "231" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "1" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "12" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" },
        { sl: "4", uom_code: "↓ million/cumm", uom_name: "↓ million/cumm", uom_display_name: "↓ million/cumm", uom_status: true, uom_value: "gfsewcvs", uom_convert_to_unit: true, uom_des: "↓ million/cumm", uom_group: "Diagnostics Test", uom_seq: "123" }
    ]
    const [stripe, setStripe] = React.useState("odd");
    // const [diseaseData, setDiseaseData] = useState()
    const [editIndex, setEditIndex] = React.useState<number>()
    const handleOnEdit = (index: number) => {
        setEditIndex(index)
        router.push(
            `/SYM/sym_unit_of_measurement_master`
        );

    };
    return (
        <LayoutSet1
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
            title={tab_uom_list?.tab_display_name_1}>
            <Sheet sx={{ overflow: "auto" }}>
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
                                    <ColumnTH1 sx={{ width: 30 }}
                                        title={`${columns?.lbl_sl_no?.column_tool_tip}`}>
                                        {columns?.lbl_sl_no?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_uom_group?.column_visibility && (
                                    <ColumnTH1 sx={{ width: 70 }}
                                        title={`${columns?.lbl_uom_group?.column_tool_tip}`}>
                                        {columns?.lbl_uom_group?.column_display_name_1}
                                    </ColumnTH1>
                                )}

                                {columns?.lbl_uom_code?.column_visibility && (
                                    <ColumnTH1 scope="col"
                                        sx={{ width: 70 }}
                                        title={`${columns?.lbl_uom_code?.column_tool_tip}`}>
                                        {columns?.lbl_uom_code?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_uom_name?.column_visibility && (
                                    <ColumnTH1 scope="col"
                                        sx={{ width: 70 }}
                                        title={`${columns?.lbl_uom_name?.column_tool_tip}`}>
                                        {columns?.lbl_uom_name?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {/* {columns?.lbl_display_name?.column_visibility && (
                                    <th scope="col" style={{ width: 70 }}
                                        title={`${columns?.lbl_display_name?.column_tool_tip}`}>
                                        {columns?.lbl_display_name?.column_display_name_1}
                                    </th>
                                )} */}
                                {columns?.lbl_seq_no?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: 30 }}
                                        title={`${columns?.lbl_seq_no?.column_tool_tip}`}>
                                        {columns?.lbl_seq_no?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_value?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: 50 }}
                                        title={`${columns?.lbl_value?.column_tool_tip}`}>
                                        {columns?.lbl_value?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_status?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: 30 }}
                                        title={`${columns?.lbl_status?.column_tool_tip}`}>
                                        {columns?.lbl_status?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_convert_to_unit?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: 50 }}
                                        title={`${columns?.lbl_convert_to_unit?.column_tool_tip}`}>
                                        {columns?.lbl_convert_to_unit?.column_display_name_1}
                                    </ColumnTH1>
                                )}
                                {columns?.lbl_action?.column_visibility && (
                                    <ColumnTH1 scope="col" sx={{ width: 30 }}
                                        title={`${columns?.lbl_action?.column_tool_tip}`}>{columns?.lbl_action?.column_display_name_1}</ColumnTH1>
                                )}

                            </tr>
                        </thead>
                        <tbody>
                            {uom_list?.map((data: {
                                uom_convert_to_unit: boolean;
                                sl: string;
                                uom_code: string;
                                uom_name: string;
                                uom_display_name: string;
                                uom_status: boolean;
                                uom_value: string;
                                uom_des: string;
                                uom_group: string;
                                uom_seq?: string;
                            }, index: number) => (
                                <tr key={index}
                                    style={{
                                        cursor: 'pointer',
                                        backgroundColor: editIndex === index ? 'var(--Highlighter-Background)' : '',
                                    }}>
                                    <td data-label={"SL No"}>
                                        {index + 1}
                                    </td>
                                    <td data-label={"UOM Group"}>
                                        {data == undefined ? "" : data.uom_group}
                                    </td>
                                    <td data-label={"UOM Code"}>
                                        {data.uom_code}
                                    </td>
                                    <td data-label={"UOM Name"}>
                                        {data.uom_name}
                                    </td>

                                    <td data-label={"Seq No"}>
                                        {data.uom_seq}
                                    </td>
                                    <td data-label={"Value"}>
                                        {data.uom_value}
                                    </td>
                                    <td data-label={"Status"}>
                                        {data.uom_status === true ? 'Active' : 'Inactive'}
                                    </td>
                                    <td data-label={"Convert To Unit"}>
                                        {data.uom_convert_to_unit === true ? 'Active' : 'Inactive'}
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
            </Sheet>
        </LayoutSet1 >

    );
};

export default React.memo(SYM_unit_of_measurement_list_segment);

SYM_unit_of_measurement_list_segment.displayName = "SYM_unit_of_measurement_list_segment";
