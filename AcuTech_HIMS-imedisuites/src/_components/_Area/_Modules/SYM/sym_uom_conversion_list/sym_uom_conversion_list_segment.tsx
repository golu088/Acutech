"use client";
import * as React from "react";
import { IconButton, Table, Stack, Typography, Sheet } from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';
import { IUomListTabDetails } from "../sym_referred_by_master_list/Isym_referred_by_master_list_segment";
import { IUomConversionListTabDetails } from "./Isym_uom_conversion_list_sec";
interface IProps {
    tab_uom_conversion_list?: IUomConversionListTabDetails | undefined
}
const SYM_uom_conversion_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_uom_conversion_list = props?.tab_uom_conversion_list
    const columns = tab_uom_conversion_list?.columns
    const router = useRouter();
    const uom_list = [
        { sl: "2", from_uom_code: "Lt", to_uom_code: "Liter", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Weight" },
        { sl: "2", from_uom_code: "ML", to_uom_code: "Mililiter", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Weight" },
        { sl: "3", from_uom_code: "STRIP 45", to_uom_code: "STRIP 45 PCS", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Item" },
        { sl: "4", from_uom_code: "ELISA", to_uom_code: "Anti", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "KG", to_uom_code: "KiloGram", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Weight" },
        { sl: "4", from_uom_code: "Strip-10", to_uom_code: "Unit of 10 items", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Item" },
        { sl: "4", from_uom_code: "Pack-15", to_uom_code: "packet-15", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Item" },
        { sl: "4", from_uom_code: "cu micron", to_uom_code: "cu micron", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test", },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" },
        { sl: "4", from_uom_code: "↓ million/cumm", to_uom_code: "↓ million/cumm", uom_status: true, uom_conversion_value: "gfsewcvs", reverse_conversion_value: "Lt", uom_group: "Diagnostics Test" }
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
            title={tab_uom_conversion_list?.tab_display_name_1}>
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
                                    <th scope="col"
                                        style={{ width: 30 }}>
                                        {columns?.lbl_sl_no?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_uom_group?.column_visibility && (
                                    <th scope="col" style={{ width: 70 }}>
                                        {columns?.lbl_uom_group?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_from_uom_code?.column_visibility && (
                                    <th scope="col" style={{ width: 70 }}>
                                        {columns?.lbl_from_uom_code?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_to_uom_code?.column_visibility && (
                                    <th scope="col"
                                        style={{ width: 70 }}>
                                        {columns?.lbl_to_uom_code?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_conversion_value?.column_visibility && (
                                    <th scope="col"
                                        style={{ width: 70 }}>
                                        {columns?.lbl_conversion_value?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_reverse_conversion_value?.column_visibility && (
                                    <th scope="col" style={{ width: 70 }}>
                                        {columns?.lbl_reverse_conversion_value?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_status?.column_visibility && (
                                    <th scope="col" style={{ width: 30 }}>
                                        {columns?.lbl_status?.column_display_name_1}
                                    </th>
                                )}
                                {columns?.lbl_action?.column_visibility && (
                                    <th scope="col" style={{ width: 30 }}>
                                        {columns?.lbl_action?.column_display_name_1}
                                    </th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            <>
                                {uom_list?.map((data, index: number) => (
                                    <tr key={index}
                                        style={{
                                            cursor: 'pointer',
                                            backgroundColor: editIndex === index ? 'var(--Highlighter-Background)' : '',
                                        }}>
                                        <td data-label={"SL No"}>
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
                                                            {index + 1}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"UOM Group"}>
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
                                                            {data == undefined ? "" : data.uom_group}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td height={"45px"} data-label={"UOM Code"}>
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
                                                                sx={CSSListTextStyleTitle1} >{data.from_uom_code}</Typography>

                                                        </Stack>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"UOM Name"}>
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
                                                            {data.to_uom_code}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"UOM Display Name"}>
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
                                                            {data.uom_conversion_value}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"Seq No"}>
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
                                                            {data.reverse_conversion_value}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"Status"}>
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
                                                            {data.uom_status === true ? 'Active' : 'Inactive'}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                        <td data-label={"Action"}>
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

                                                    </Stack>
                                                </Stack>
                                            </td>
                                        </td>
                                    </tr>
                                ))}
                            </>
                        </tbody>

                    </Table>

                )
                }
            </Sheet>
        </LayoutSet1 >

    );
};

export default React.memo(SYM_uom_conversion_list_segment);

SYM_uom_conversion_list_segment.displayName = "SYM_uom_conversion_list_segment";
