"use client";
import * as React from "react";
import { IconButton, Table, Stack, Typography, Avatar } from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import EditIcon from '@mui/icons-material/Edit';
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IProps, ISupplierListData } from "./IPus_supplier_list_section";
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ListIcon from '@mui/icons-material/List';
import { deepOrange } from "@mui/material/colors"
import { getImageFormat } from "@acutech_utils/appConstants";
import ColumnTH1 from '@acutech_lib/ColumnTH1';
import ColumnAT1 from '@acutech_lib/ColumnAT1';
const Pus_supplier_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_supplier_list = props?.tab_supplier_list
    const column = props?.tab_supplier_list?.columns
    const supplierList = props?.supplierList
    const router = useRouter();

    const [stripe, setStripe] = React.useState("odd");

    const handleOnEdit = (data: { supplier_id: number; }) => {
        router.push(
            `/PUS/pus_supplier_form?supplier_id=${data.supplier_id}`
        );

    };

    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (

        <LayoutSet1
            widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
            title={tab_supplier_list?.tab_display_name_1}
        >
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
                        <ColumnTH1 style={{ width: 40 }} scope="col">SL No.</ColumnTH1>
                        {column?.lbl_supplier_name?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 100 }}>
                                {column?.lbl_supplier_name?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_supplier_code?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 60 }}>
                                {column?.lbl_supplier_code?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_supplier_display_name?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 70 }}>
                                {column?.lbl_supplier_display_name?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_supplier_number?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 70 }}>
                                {column?.lbl_supplier_number?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_supplier_type_id?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 70 }}>
                                {column?.lbl_supplier_type_id?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_status?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 40 }}>
                                {column?.lbl_status?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {column?.lbl_edit?.column_visibility && (
                            <ColumnTH1 scope="col" sx={{ width: 40 }}>Action</ColumnTH1>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {supplierList?.map((data: ISupplierListData, index: number) => (
                        <tr key={index}
                        >
                            {/* <td>{index + 1}</td> */}
                            <td data-label='SL No.'>
                                {index + 1}
                            </td>
                            <td data-label={column?.lbl_supplier_name?.column_display_name_1}>

                                <Stack
                                    direction={"row"}
                                    sx={{

                                        alignItems: "center",
                                        justifyContent: {
                                            xs: "flex-end",
                                            sm: "flex-start",
                                        },

                                    }} gap={1}>
                                    <Avatar sx={{
                                        bgcolor: deepOrange[500],
                                        color: "#ffffff",
                                        width: {
                                            xs: 20,
                                            sm: 30
                                        },
                                        height: {
                                            xs: 20,
                                            sm: 30
                                        },
                                        fontSize: "12px",
                                        fontWeight: 400,
                                    }}
                                        alt={`${data?.supplier_name ? data?.supplier_name?.charAt(0).toUpperCase() : ""}`}
                                        src={`${data?.supplier_id > 0 ? getImageFormat('SUPPLIER ', data?.supplier_id) : null}`}>

                                    </Avatar>
                                    {data == undefined ? "" : data.supplier_name}
                                </Stack>
                            </td>
                            <td
                                height={"45px"}
                                data-label={column?.lbl_supplier_code?.column_display_name_1}>
                                {data?.supplier_code}
                            </td>
                            <td data-label={column?.lbl_supplier_display_name?.column_display_name_1}>
                                {data?.supplier_display_name}
                            </td>
                            <td data-label={column?.lbl_supplier_number?.column_display_name_1}>
                                {data?.supplier_number}
                            </td>
                            <td data-label={column?.lbl_supplier_type_id?.column_display_name_1}>
                                {data?.supplier_type_name}
                            </td>
                            <td data-label={column?.lbl_status?.column_display_name_1}>

                                {data?.status === true ? 'Active' : 'Inactive'}
                            </td>
                            <td data-label={column?.lbl_edit?.column_display_name_1}>

                                <IconButton
                                    title={column?.lbl_edit?.column_tool_tip ?? ''}
                                    sx={CSSEditIconBtn1}
                                    onClick={() => {
                                        handleOnEdit(data)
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

        </LayoutSet1 >
    );
};

export default React.memo(Pus_supplier_list_segment);
Pus_supplier_list_segment.displayName = "Pus_supplier_list_segment";
