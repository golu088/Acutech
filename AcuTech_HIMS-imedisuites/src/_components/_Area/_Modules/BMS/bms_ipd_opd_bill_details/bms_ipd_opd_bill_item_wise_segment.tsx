"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Button, Checkbox, Chip, Grid, IconButton, Stack, Table, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS, CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import "@acutech_appearance/responsive_tabel.css";
import PrintIcon from '@mui/icons-material/Print';
import Divider from '@mui/material/Divider';
import CloseIcon from '@mui/icons-material/Close';
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import Loader2 from "../../../../_Layouts/Loader2";
import { TableVirtuoso } from "react-virtuoso";

interface IRect {
    bottom: number;
    height: number;
    left: number;
    right: number;
    top: number;
    width: number;
    x: number;
    y: number;
}

interface IUseRectOptions {
    ref: React.RefObject<HTMLElement>;
}

const useRect = ({ ref }: IUseRectOptions): IRect | null => {
    const [rect, setRect] = React.useState<IRect | null>(null);
    let resizeObserver: ResizeObserver | null = null;

    React.useEffect(() => {
        if (ref.current) {
            const initialRect = ref.current.getBoundingClientRect();
            setRect(initialRect);
        }

        const handleResize = () => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            setRect(rect);
        };

        if (typeof ResizeObserver === 'function') {
            resizeObserver = new ResizeObserver(handleResize);
            if (ref.current instanceof Element) {
                resizeObserver.observe(ref.current);
            }

            return () => {
                if (resizeObserver) {
                    resizeObserver.disconnect();
                    resizeObserver = null;
                }
            };
        } else {
            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, [ref]);

    return rect;
};
interface IProps {
    billMode?: string;
    tab_ipd_opd_item?: IOPDIPDFormTabDetails;
    ListData?: any[];
    loading?: boolean
}

type ItemWiseVirtualTableProps = {
    item: any;
    columns: any;
    props: any;
    openDepartmentId: number | null;
    handleOpenOverlay: (id: string) => void;
    boxRef: React.RefObject<HTMLElement | null>;
};

const ItemVirtualTable: React.FC<ItemWiseVirtualTableProps> = ({
    item,
    columns,
    props,
    openDepartmentId,
    handleOpenOverlay,
    boxRef,
}) => {
    const data = Array.isArray(item?.items) ? item.items : [];
    // const data = React.useMemo(() => {
    //     return Array.from({ length: 10000 }, (_, i) => ({
    //         id: i + 1,
    //         items: `Test Item ${i + 1}`,
    //         item_code: `CODE-${i + 1}`,
    //         doc_bed: `Dr. ${i % 5}`,
    //         quantity: (i % 4) + 1,
    //         price: ((i % 20) + 1) * 50,
    //         discount_percent: i % 10,
    //         mou_discount: i % 5,
    //         bill_date: "31-03-2026",
    //         package_departments: i % 2 === 0 ? [
    //             {
    //                 department_id: 1,
    //                 department_name: "Dummy",
    //                 package_items: [{ item_name: "Sub Item", quantity: 1 }]
    //             }
    //         ] : []
    //     }));
    // }, []);

    return (
        <Box
            ref={boxRef}
            sx={{
                position: "relative",
                display: "flex",
                right: 0,
                transition: "1s 0.7s ease-in-out",
                transform:
                    openDepartmentId === item?.department_id
                        ? "translateX(-100%)"
                        : "translateX(0)",
            }}
        >
            <TableVirtuoso
                style={{ height: 350, width: "100%" }}
                data={data}
                components={{
                    Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
                        <div ref={ref} {...props} />
                    )),

                    Table: (props) => (
                        <Table
                            {...props}
                            className="list_table"
                            size="sm"
                            stripe="odd"
                            borderAxis="xBetween"
                            sx={{ ...CSSTableHeader1, p: 0, m: 0 }}
                        />
                    ),

                    TableHead: (props) => <thead {...props} />,
                    TableRow: (props) => <tr {...props} />,
                    TableBody: React.forwardRef<HTMLTableSectionElement>(
                        (props, ref) => <tbody ref={ref} {...props} />
                    ),
                }}

                fixedHeaderContent={() => (
                    <tr>
                        {columns?.lbl_item_sl_no?.column_visibility && (
                            <ColumnTH1 sx={{ width: 50 }}>
                                {columns?.lbl_item_sl_no?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_item_name?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                Item Code
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_doc?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {columns?.lbl_item_doc?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_quantity?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {columns?.lbl_item_quantity?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_amount?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {/* {columns?.lbl_item_amount?.column_display_name_1} */}
                                {`${columns?.lbl_item_amount?.column_display_name_1}(₹)`}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_discount?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {/* {columns?.lbl_item_discount?.column_display_name_1} */}
                                {`${columns?.lbl_item_discount?.column_display_name_1}(₹)`}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_mou_discount?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {`${columns?.lbl_item_mou_discount?.column_display_name_1}(₹)`}
                                {/* {columns?.lbl_item_mou_discount?.column_display_name_1} */}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_billdate?.column_visibility && (
                            <ColumnTH1 sx={{ width: 70 }}>
                                {columns?.lbl_item_billdate?.column_display_name_1}
                            </ColumnTH1>
                        )}
                        {columns?.lbl_item_action?.column_visibility && (
                            <ColumnTH1 sx={{ width: 50 }}>
                                {columns?.lbl_item_action?.column_display_name_1}
                            </ColumnTH1>
                        )}
                    </tr>
                )}

                itemContent={(index, x: any) => (

                    <>

                        <ColumnAT1 data-label={columns?.lbl_item_sl_no?.column_display_name_1}>
                            {props?.billMode === 'only_ipd' && (
                                <Stack alignItems={"flex-start"}>  {index + 1}</Stack>

                            )}
                            {props?.billMode === 'with_opd' && (
                                <Checkbox size="sm" label={index + 1}></Checkbox>
                            )}
                        </ColumnAT1>

                        <ColumnAT1 data-label={columns?.lbl_item_item_name?.column_display_name_1}>
                            {x.item_code}

                        </ColumnAT1>
                        <ColumnAT1 data-label={columns?.lbl_item_doc?.column_display_name_1}>
                            {x.doc_bed}
                        </ColumnAT1>
                        <ColumnAT1 data-label={columns?.lbl_item_quantity?.column_display_name_1}>
                            {x.quantity}
                        </ColumnAT1>

                        <ColumnAT1 data-label={columns?.lbl_item_amount?.column_display_name_1}>
                            {Number(x?.line_amount || 0).toFixed(2)}
                        </ColumnAT1>
                        <ColumnAT1 data-label={columns?.lbl_item_discount?.column_display_name_1}>
                            {x.discount_amt || x.discount_percent}
                        </ColumnAT1>
                        <ColumnAT1 data-label={columns?.lbl_item_mou_discount?.column_display_name_1}>
                            {x.mou_discount}
                        </ColumnAT1>

                        <ColumnAT1 data-label={columns?.lbl_item_billdate?.column_display_name_1}>
                            {x.bill_date}
                        </ColumnAT1>


                        <ColumnAT1>
                            {Array.isArray(x?.package_departments) &&
                                x.package_departments.length > 0 ? (
                                <Tooltip title="Package Details">
                                    <IconButton
                                        sx={CSSEditIconBtn1}
                                        onClick={() => handleOpenOverlay(item?.item_name)}
                                        size="sm"
                                        variant="solid"
                                    >
                                        <KeyboardArrowLeftIcon sx={iconSize_15px} />
                                    </IconButton>
                                </Tooltip>
                            ) : null}
                        </ColumnAT1>


                    </>
                )}
            />
        </Box>
    );
};
const Bms_ipd_opd_bill_item_wise_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_ipd_opd_item = props?.tab_ipd_opd_item;
    const columns = props?.tab_ipd_opd_item?.columns;
    // const [showDetails, setShowDetails] = React.useState(false);
    // const handleOpenOverlay = () => {
    //     setShowDetails(true);
    // };

    // const handleCloseOverlay = () => {
    //     setShowDetails(false);
    // };
    const [openDepartmentId, setOpenDepartmentId] = React.useState<string | null>(null);


    const handleOpenOverlay = (value: string | null) => {
        if (value !== "") {
            setOpenDepartmentId(value);
        }
    };

    const handleCloseOverlay = () => {
        setOpenDepartmentId(null);

    };

    const pathologyitem = [{
        "Code": "98437",
        "SCode": "gse623",
        "Item_name": "cbc",
        "Quantity": "4",
        "Amount": "5000",
        "MOU_Discount": "10%",
        "doctor_bed": "Mr.ranjan singh",
        "discount": "5%",
        "billdate": "11-sep-24(4:00am)"
    },
    {
        "Code": "98437",
        "SCode": "gse623",
        "Item_name": "cbc",
        "Quantity": "4",
        "Amount": "5000",
        "MOU_Discount": "10%",
        "doctor_bed": "Mr.ranjan singh",
        "discount": "5%",
        "billdate": "11-sep-24(4:00am)"
    },
    {
        "Code": "98437",
        "SCode": "gse623",
        "Item_name": "cbc",
        "Quantity": "4",
        "Amount": "5000",
        "MOU_Discount": "10%",
        "doctor_bed": "Mr.ranjan singh",
        "discount": "5%",
        "billdate": "11-sep-24(4:00am)"
    },
    {
        "Code": "98437",
        "SCode": "gse623",
        "Item_name": "cbc",
        "Quantity": "4",
        "Amount": "5000",
        "MOU_Discount": "10%",
        "doctor_bed": "Mr.ranjan singh",
        "discount": "5%",
        "billdate": "11-sep-24(4:00am)"
    },
    {
        "Code": "98437",
        "SCode": "gse623",
        "Item_name": "cbc",
        "Quantity": "4",
        "Amount": "5000",
        "MOU_Discount": "10%",
        "doctor_bed": "Mr.ranjan singh",
        "discount": "5%",
        "billdate": "11-sep-24(4:00am)"
    }]

    const boxRef = React.useRef<HTMLElement>(null);
    const rect = useRect({ ref: boxRef as React.RefObject<HTMLElement> });


    return (
        <LayoutSet1
            title={tab_ipd_opd_item?.tab_display_name_1}
        // containerSx={{ p: 0, m: 0 }}
        >
            <Box>
                <Loader2
                    sx={{ display: Boolean(props.loading) ? 'flex' : 'none' }}
                    msg={`Loading's data ..`}>
                </Loader2>
                <Box sx={{ visibility: Boolean(props.loading) ? 'hidden' : 'visible', }}>
                    <Stack
                        direction="column"
                        spacing={1}
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "stretch",
                        }}
                    >

                        {props?.ListData?.map((item, index: number) => {

                            const totalQuantity = Array.isArray(item?.items)
                                ? item.items.reduce((sum: number, x: any) => {
                                    return sum + Number(x?.quantity || 0);
                                }, 0)
                                : 0;
                            const totalAmount = Array.isArray(item?.items)
                                ? item.items.reduce((sum: number, x: any) => {
                                    return sum + Number(x?.tot_after_discount || 0);
                                }, 0)
                                : 0;

                            return (
                                <LayoutSet2
                                    key={item?.item_code}
                                    title={item?.item_name}
                                    containerSx={{ p: 0, m: 0 }}
                                    contentSx={{ p: 0 }}
                                    layoutset_box1Sx={{ p: 0 }}
                                    // subtitle={
                                    //     <Typography>
                                    //         {item?.item_code}
                                    //         {/* | {item?.label} */}
                                    //     </Typography>
                                    // }
                                    toolbar={
                                        <Stack direction={"row"} alignItems={"center"} spacing={0.5}>
                                            <Stack direction={"row"} spacing={0.2} alignItems={"center"}>

                                                <Typography sx={{ ...CSSTiltle1, }}>Total Qty. :</Typography>
                                                <Typography sx={{ ...CSSTiltle1, }}> {totalQuantity}</Typography>
                                            </Stack>
                                            <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                                                <Typography sx={{ ...CSSTiltle1, }}>|</Typography>
                                                <Typography sx={{ ...CSSTiltle1, }}>Total Billed Amt. :</Typography>
                                                <Typography sx={{ ...CSSTiltle1, }}>₹ {totalAmount?.toFixed(2)}</Typography>
                                            </Stack>
                                            <Checkbox size="sm" label={''}></Checkbox>
                                            <Button
                                                variant="soft"
                                                color="primary"
                                                startDecorator={<PrintIcon />}
                                            // onClick={addLocation}
                                            >
                                                Print
                                            </Button>
                                        </Stack>
                                    }>
                                    <Box
                                        sx={{
                                            minHeight: rect ? rect.height : "auto",
                                            position: "relative",
                                            overflow: "hidden",
                                        }}
                                    >

                                        {(openDepartmentId === item?.item_name &&
                                            <LayoutSet1 title={"Package detail"}
                                                containerSx={{ p: 0, m: 0 }}
                                                sx={{
                                                    // position: "absolute",
                                                    position: "relative",
                                                    width: "100%",
                                                    top: 0,
                                                    left: 0,
                                                    zIndex: 2,
                                                }}
                                                toolbar={
                                                    <Stack direction={"row"} alignItems={"center"} spacing={0.5}>
                                                        <Checkbox size="sm" label={''}></Checkbox>

                                                        <Button
                                                            variant="soft"
                                                            color="primary"
                                                            startDecorator={<PrintIcon />}
                                                        // onClick={addLocation}
                                                        >
                                                            Print
                                                        </Button>
                                                        <IconButton
                                                            sx={CSSEditIconBtn1}
                                                            onClick={handleCloseOverlay}

                                                        >
                                                            <CloseIcon />
                                                        </IconButton>
                                                    </Stack>
                                                }>
                                                <Grid container mt={1} spacing={1}>

                                                    <Grid xs={12} sm={4}>
                                                        <Stack direction='row' alignItems='center' spacing={1}>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>Package Name:</Typography>
                                                            <Typography fontSize={'sm'} fontWeight='bold'> 84387</Typography>
                                                        </Stack>
                                                    </Grid>

                                                    <Grid xs={12} sm={4}>
                                                        <Stack direction='row' alignItems='center' spacing={1}>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>Package Code:</Typography>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>874362</Typography>
                                                        </Stack>
                                                    </Grid>

                                                    <Grid xs={12} sm={4}>
                                                        <Stack direction='row' alignItems='center' spacing={1}>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>Package Total Amount:</Typography>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                                                        </Stack>
                                                    </Grid>

                                                    <Grid xs={12} sm={4}>
                                                        <Stack direction='row' alignItems='center' spacing={1}>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>Bill Amount:</Typography>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                                                        </Stack>
                                                    </Grid>
                                                    <Grid xs={12} sm={4}>
                                                        <Stack direction='row' alignItems='center' spacing={1}>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>Remove Package Cost:</Typography>
                                                            <Typography fontSize={'sm'} fontWeight='bold'>00.00</Typography>
                                                        </Stack>
                                                    </Grid>
                                                </Grid>

                                                <Grid container spacing={0.5}>
                                                    <Grid xs={12} sm={12} md={12}>
                                                        <Divider />
                                                    </Grid>
                                                    <Grid xs={12} sm={12} md={12}>
                                                        <TableVirtuoso
                                                            style={{ height: 350, width: "100%" }}
                                                            data={pathologyitem || []}
                                                            components={{
                                                                Scroller: React.forwardRef<HTMLDivElement>((props, ref) => (
                                                                    <div ref={ref} {...props} />
                                                                )),

                                                                Table: (props) => (
                                                                    <Table
                                                                        {...props}
                                                                        className="list_table"
                                                                        size="sm"
                                                                        stripe="odd"
                                                                        borderAxis="xBetween"
                                                                        sx={CSSTableHeader1}
                                                                    />
                                                                ),

                                                                TableHead: (props) => <thead {...props} />,
                                                                TableRow: (props) => <tr {...props} />,
                                                                TableBody: React.forwardRef<HTMLTableSectionElement>(
                                                                    (props, ref) => <tbody ref={ref} {...props} />
                                                                ),
                                                            }}

                                                            fixedHeaderContent={() => (
                                                                <tr>
                                                                    {columns?.lbl_department_sl_no?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 50 }}>
                                                                            {columns?.lbl_department_sl_no?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}

                                                                    {columns?.lbl_department_code?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 70 }}>
                                                                            {columns?.lbl_department_code?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}

                                                                    {columns?.lbl_department_item_name?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 150 }}>
                                                                            {columns?.lbl_department_item_name?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}

                                                                    {columns?.lbl_department_doc?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 100 }}>
                                                                            {columns?.lbl_department_doc?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}

                                                                    {columns?.lbl_department_quantity?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 70 }}>
                                                                            {columns?.lbl_department_quantity?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}

                                                                    {columns?.lbl_department_amount?.column_visibility && (
                                                                        <ColumnTH1 sx={{ width: 70 }}>
                                                                            {columns?.lbl_department_amount?.column_display_name_1}
                                                                        </ColumnTH1>
                                                                    )}
                                                                </tr>
                                                            )}

                                                            itemContent={(index, item: any) => (
                                                                <>
                                                                    {columns?.lbl_department_sl_no?.column_visibility && (
                                                                        <ColumnAT1>
                                                                            {props?.billMode === "only_ipd" ? (
                                                                                <Stack alignItems="flex-start">{index + 1}</Stack>
                                                                            ) : (
                                                                                <Checkbox size="sm" label={index + 1} />
                                                                            )}
                                                                        </ColumnAT1>
                                                                    )}

                                                                    {columns?.lbl_department_code?.column_visibility && (
                                                                        <ColumnAT1>{item.Code}</ColumnAT1>
                                                                    )}

                                                                    {columns?.lbl_department_item_name?.column_visibility && (
                                                                        <ColumnAT1>
                                                                            <Stack direction="column" sx={{ textAlign: "start" }}>
                                                                                {props?.billMode === "with_opd" && (
                                                                                    <Chip
                                                                                        size="sm"
                                                                                        color="warning"
                                                                                        variant="soft"
                                                                                        sx={{
                                                                                            "--Chip-radius": "0px",
                                                                                            fontSize: "10px",
                                                                                            height: "16px",
                                                                                            padding: "2px 4px",
                                                                                        }}
                                                                                    >
                                                                                        OPD
                                                                                    </Chip>
                                                                                )}
                                                                                <Typography sx={{ ...CSSListTextStyleTitle1, paddingLeft: "1px" }}>
                                                                                    {item.Item_name}
                                                                                </Typography>
                                                                            </Stack>
                                                                        </ColumnAT1>
                                                                    )}

                                                                    {columns?.lbl_department_doc?.column_visibility && (
                                                                        <ColumnAT1>{item.doctor_bed}</ColumnAT1>
                                                                    )}

                                                                    {columns?.lbl_department_quantity?.column_visibility && (
                                                                        <ColumnAT1>{item.Quantity}</ColumnAT1>
                                                                    )}

                                                                    {columns?.lbl_department_amount?.column_visibility && (
                                                                        <ColumnAT1>{item.Amount}</ColumnAT1>
                                                                    )}
                                                                </>
                                                            )}
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </LayoutSet1>

                                        )}

                                        {openDepartmentId !== item?.item_name && (
                                            <ItemVirtualTable
                                                item={item}
                                                columns={columns}
                                                props={props}
                                                openDepartmentId={Number(openDepartmentId)}
                                                handleOpenOverlay={handleOpenOverlay}
                                                boxRef={boxRef}
                                            />
                                        )}
                                    </Box>
                                </LayoutSet2>
                            )
                        })}

                    </Stack>
                </Box>
            </Box>
        </LayoutSet1 >
    )
}
export default React.memo(Bms_ipd_opd_bill_item_wise_segment)
Bms_ipd_opd_bill_item_wise_segment.displayName = 'Bms_ipd_opd_bill_item_wise_segment'