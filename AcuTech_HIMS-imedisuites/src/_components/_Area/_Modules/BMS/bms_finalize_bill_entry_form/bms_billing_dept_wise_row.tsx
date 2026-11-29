import * as React from "react";
import { Box, Grid, IconButton, Input, Sheet, Stack, Table, Tooltip } from "@mui/joy";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { UseFormGetValues, UseFormSetValue, useWatch } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import InfoIcon from '@mui/icons-material/Info';
import { iconSize_13px } from "@acutech_appearance/iconSize";

interface IProps {
    itemList: any[];
    department_name: string;
    index: number;
    amount: number;
    discountable_amount?: number;
    total_payable_amt?: number;
    setValue: UseFormSetValue<any>
    getValues: UseFormGetValues<any>;
    allDiscountCodes: string[]
    allDiscountCodeschild: string[],
    apInvoice?: string
}

interface DiscountCellProps {
    amount: number;
    percent: number;
}

const DiscountCell: React.FC<DiscountCellProps> = ({ amount, percent }) => {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ color: "orange", minWidth: "39px" }}>{percent}%</span>
            <span style={{ color: "gray" }}>|</span> {/* visual separator */}
            <span style={{ color: "green" }}>₹{amount}</span>
        </div>
    );
};

const Bms_billing_dept_wise_row = ({
    itemList,
    department_name,
    index,
    discountable_amount,
    amount,
    setValue,
    getValues,
    allDiscountCodes,
    allDiscountCodeschild,
    apInvoice
}: IProps) => {
    const [open, setOpen] = React.useState(false);
    const [stripe] = React.useState("odd");
    const watchedItemList = useWatch({ name: `list_data.${index}.item_list_json` });
    const watchedDeptDiscounts = useWatch({ name: `list_data.${index}.department_discounts` });

    const total_payable_amt = React.useMemo(() => {
        return (
            watchedItemList?.reduce(
                (sum: number, item: any) => sum + (Number(item?.total_line_amount) || 0),
                0
            ) ?? 0
        );
    }, [watchedItemList]);
    const totalQuantity = Array.isArray(itemList)
        ? itemList?.reduce((sum: number, x: any) => {
            return sum + Number(x?.quantity || 0);
        }, 0)
        : 0;

    React.useEffect(() => {
        if (Array.isArray(watchedDeptDiscounts) && Array.isArray(watchedItemList)) {
            const updatedItems = watchedItemList.map((item: any) => {
                // Only perform calculations if ap_invoice_line_id is not null
                if (item.ap_invoice_line_id !== null) {
                    const updatedDiscounts = item.discounts?.map((disc: any) => {
                        const matchingDeptDisc = watchedDeptDiscounts.find(
                            (d: any) => d.discount_type_code === disc.discount_type_code
                        );

                        const percent = matchingDeptDisc?.discount_rate_percent ?? 0;
                        const calculatedAmount = parseFloat(((percent / 100) * item?.line_amount).toFixed(2));

                        return {
                            ...disc,
                            discount_rate_percent: percent,
                            discount_amount: calculatedAmount,
                        };
                    }) ?? [];

                    const itemDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "ITEM_DISC")?.discount_amount || 0;
                    const mouDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "MOU_DISC")?.discount_amount || 0;
                    const orgDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "ORG_DISC")?.discount_amount || 0;
                    const disallowed = updatedDiscounts.find((d: any) => d.discount_type_code === "DIS_DISC")?.discount_amount || 0;
                    const headerDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "HEAD_DISC")?.discount_amount || 0;

                    const lineAmount = (item.unit_price || 0) * (item.quantity || 0);
                    const totalDiscounts = itemDisc + mouDisc + orgDisc + disallowed + headerDisc;
                    const payable = lineAmount - totalDiscounts;

                    return {
                        ...item,
                        discounts: updatedDiscounts,
                        total_line_amount: parseFloat(payable.toFixed(2)),
                    };
                }

                // If ap_invoice_line_id is null, return item as is
                return item;
            });

            setValue(`list_data.${index}.item_list_json`, updatedItems);
        }
    }, [watchedDeptDiscounts, watchedItemList, index, setValue]);
    // React.useEffect(() => {
    //     if (Array.isArray(watchedDeptDiscounts) && Array.isArray(watchedItemList)) {
    //         const updatedItems = watchedItemList.map((item: any) => {
    //             const updatedDiscounts = item.discounts?.map((disc: any) => {
    //                 const matchingDeptDisc = watchedDeptDiscounts.find(
    //                     (d: any) => d.discount_type_code === disc.discount_type_code
    //                 );

    //                 const percent = matchingDeptDisc?.discount_rate_percent ?? 0;
    //                 const calculatedAmount = parseFloat(((percent / 100) * item?.line_amount).toFixed(2));

    //                 return {
    //                     ...disc,
    //                     discount_rate_percent: percent,
    //                     discount_amount: calculatedAmount,
    //                 };
    //             }) ?? [];
    //             const itemDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "ITEM_DISC")?.discount_amount || 0;
    //             const mouDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "MOU_DISC")?.discount_amount || 0;
    //             const orgDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "ORG_DISC")?.discount_amount || 0;
    //             const disallowed = updatedDiscounts.find((d: any) => d.discount_type_code === "DIS_DISC")?.discount_amount || 0;
    //             const headerDisc = updatedDiscounts.find((d: any) => d.discount_type_code === "HEAD_DISC")?.discount_amount || 0;

    //             const lineAmount = (item.unit_price || 0) * (item.quantity || 0);
    //             const totalDiscounts = itemDisc + mouDisc + orgDisc + disallowed + headerDisc;
    //             const payable = lineAmount - totalDiscounts;

    //             return {
    //                 ...item,
    //                 discounts: updatedDiscounts,
    //                 total_line_amount: parseFloat(payable.toFixed(2)),
    //             };
    //         });

    //         setValue(`list_data.${index}.item_list_json`, updatedItems);
    //     }
    // }, [watchedDeptDiscounts, watchedItemList, index, setValue]);

    return (
        <React.Fragment>
            {/* Parent Row with Inputs */}
            <tr style={{ backgroundColor: "#f0f4f8" }}>
                <td>
                    <IconButton
                        aria-label="expand row"
                        variant="plain"
                        color="neutral"
                        size="sm"
                        onClick={() => setOpen(!open)}
                    >
                        {index + 1}{" "}
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </td>

                <td>{department_name}</td>
                <td style={{ textAlign: "right" }}>₹{discountable_amount}</td>
                <td style={{ textAlign: "right" }}>₹{amount}</td>

                {/* <td></td> */}
                {/* <td colSpan={5}></td> */}


                {allDiscountCodes?.map((discount: any, discIndex: number) => (
                    <td key={discount.discount_type_code}>
                        {/* <Tooltip arrow title={apInvoice}> */}
                        <Stack direction={"row"} spacing={1}>
                            <Grid container columnSpacing={1}>
                                <Grid xs={6}>
                                    <InputRF
                                        size="sm"
                                        placeholder={`${discount.discount_type_name}`}
                                        type="number"
                                        disabled={discountable_amount === 0 ? true : false}
                                        endDecorator="%"
                                        name={`list_data.${index}.department_discounts.${discIndex}.discount_rate_percent`}
                                        onBlur={() => {
                                            const percent = getValues(`list_data.${index}.department_discounts.${discIndex}.discount_rate_percent`);
                                            if (percent && discountable_amount) {
                                                const calculatedAmount = (discountable_amount * percent) / 100;
                                                setValue(`list_data.${index}.department_discounts.${discIndex}.discount_amount`, parseFloat(calculatedAmount.toFixed(2)));
                                            }
                                        }}
                                    />
                                </Grid>
                                <Grid xs={6}>
                                    <InputRF
                                        size="sm"
                                        placeholder={`${discount.discount_type_name}`}
                                        startDecorator="₹"
                                        disabled={discountable_amount === 0 ? true : false}
                                        type="number"
                                        name={`list_data.${index}.department_discounts.${discIndex}.discount_amount`}
                                        onBlur={() => {
                                            const amt = getValues(`list_data.${index}.department_discounts.${discIndex}.discount_amount`);
                                            if (amt && discountable_amount) {
                                                const calculatedPercent = (amt / discountable_amount) * 100;
                                                setValue(`list_data.${index}.department_discounts.${discIndex}.discount_rate_percent`, parseFloat(calculatedPercent.toFixed(2)));
                                            }
                                        }}
                                    />

                                </Grid>
                            </Grid>
                        </Stack>
                        {/* </Tooltip> */}
                    </td>
                ))}

                <td style={{ textAlign: "right" }}>{totalQuantity}</td>

                <td style={{ textAlign: "right" }}>
                    {discountable_amount === 0 && (
                        <Tooltip title={
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    maxWidth: 150,
                                    justifyContent: "center",
                                }}
                            >{apInvoice || "No message"}</Box>} arrow sx={{ mx: 0.5 }}>
                            <IconButton size="sm"
                                // variant="soft"
                                color="danger"
                                sx={{

                                    p: 0,
                                    m: 0,
                                    minWidth: 0,
                                }}>
                                <InfoIcon color="error" sx={{
                                    ...iconSize_13px,
                                    position: 'relative',
                                    top: '2px' // This moves the icon slightly downward
                                }} />
                            </IconButton>
                        </Tooltip>
                    )}
                    ₹{total_payable_amt}
                </td>
            </tr>

            <tr>
                <td colSpan={11} style={{ height: 0, padding: 0 }}>
                    {open && (
                        <Sheet
                            variant="outlined"
                            sx={{
                                borderRadius: "8px",
                                overflow: "auto",
                                margin: 1,
                                marginBottom: "10px",
                            }}
                        >
                            <Table
                                className="list_table"
                                stripe={stripe}
                                size="sm"
                                sx={{
                                    borderCollapse: "collapse",
                                    borderRadius: "100px",
                                    "& th": {
                                        backgroundColor: "var(--Main-Header-Background)",
                                        color: "white",
                                        minHeight: 0,
                                        height: "0.4rem",
                                        fontSize: "11px",
                                        padding: "3px",
                                    },
                                    "& td": {
                                        height: "unset !important",
                                    },
                                }}
                                borderAxis="both"
                            >
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: 35 }}>
                                            Sl.
                                        </th>
                                        <th scope="col" style={{ width: 200 }}>
                                            Item
                                        </th>
                                        <th scope="col" style={{ width: 150 }}>
                                            Doctor
                                        </th>
                                        <th scope="col" style={{ width: 50 }}>
                                            Rate
                                        </th>
                                        <th scope="col" style={{ width: 50 }}>
                                            UOM
                                        </th>
                                        <th scope="col" style={{ width: 40 }}>
                                            Qty
                                        </th>
                                        <th scope="col" style={{ width: 70, textAlign: "right" }}>
                                            Bill. Amt.
                                        </th>
                                        {allDiscountCodeschild.includes("ITEM_DISC") && (
                                            <th scope="col" style={{ width: 100 }}>
                                                <Tooltip title="Item Discount">
                                                    <span>Item Disc.</span>
                                                </Tooltip>
                                            </th>)}
                                        {allDiscountCodeschild.includes("MOU_DISC") && (
                                            <th scope="col" style={{ width: 100 }}>
                                                <Tooltip title="MOU Discount">
                                                    <span>MOU Disc.</span>
                                                </Tooltip>
                                            </th>)}
                                        {allDiscountCodeschild.includes("DIS_DISC") && (
                                            <th scope="col" style={{ width: 100 }}>
                                                <Tooltip title="Disallowed Amount">
                                                    <span>Disallow. Disc.</span>
                                                </Tooltip>
                                            </th>)}
                                        {allDiscountCodeschild.includes("HED_DISC") && (
                                            <th scope="col" style={{ width: 100 }}>
                                                <Tooltip title="Header Discount">
                                                    <span>Head. Disc.</span>
                                                </Tooltip>
                                            </th>)}
                                        {allDiscountCodeschild.includes("ORG_DISC") && (
                                            <th scope="col" style={{ width: 100 }}>
                                                <Tooltip title="Organization Discount">
                                                    <span>ORG Disc.</span>
                                                </Tooltip>
                                            </th>)}
                                        <th scope="col" style={{ width: 110, textAlign: "right" }}>
                                            Payable
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {itemList?.map((item: any, cindex: number) => {
                                        debugger;
                                        const payable = watchedItemList[cindex]?.total_line_amount;
                                        const discounts = watchedItemList[cindex]?.discounts || [];
                                        return (
                                            <tr
                                                className="table-row"
                                                key={`${item?.item_id}_${item?.depatment_id}`}
                                            >
                                                <td scope="row" data-label="SL No.">
                                                    {cindex + 1}
                                                </td>
                                                <td scope="row" data-label="Item Name">
                                                    {item?.item_name}
                                                </td>
                                                <td scope="row" data-label="Doctor Name">
                                                    {item?.employee_name ?? ""}
                                                </td>
                                                <td scope="row" data-label="Rate" style={{ textAlign: "right" }}>
                                                    ₹{item?.unit_price}
                                                </td>
                                                <td scope="row" data-label="UOM">
                                                    {item?.unit}
                                                </td>
                                                <td scope="row" data-label="Qty" style={{ textAlign: "right" }}>
                                                    {item?.quantity}
                                                </td>
                                                <td scope="row" data-label="Bill. Amt." style={{ textAlign: "right" }}>
                                                    ₹{item?.line_amount}
                                                </td>

                                                {discounts?.map((discount: any, dIndex: number) => (
                                                    <td key={dIndex} scope="row" data-label={`${discount.discount_type_name} Disc.`}>
                                                        <DiscountCell
                                                            amount={discount.discount_amount ?? 0}
                                                            percent={discount.discount_rate_percent ?? 0}
                                                        />
                                                    </td>
                                                ))}


                                                <td scope="row" data-label="Payable" style={{ textAlign: "right" }}>
                                                    {item?.ap_invoice_line_id !== null && (
                                                        <Tooltip title={
                                                            <Box
                                                                sx={{
                                                                    display: "flex",
                                                                    flexDirection: "column",
                                                                    maxWidth: 150,
                                                                    justifyContent: "center",
                                                                }}
                                                            >{item?.ap_invoice_tooltip || "No message"}</Box>} arrow sx={{ mx: 0.5 }}>
                                                            <IconButton size="sm"
                                                                // variant="soft"
                                                                color="danger"
                                                                sx={{

                                                                    p: 0,
                                                                    m: 0,
                                                                    minWidth: 0,
                                                                }}>
                                                                <InfoIcon color="error" sx={{
                                                                    ...iconSize_13px,
                                                                    position: 'relative',
                                                                    top: '2px'
                                                                }} />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}
                                                    ₹{payable || 0}
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </Table>
                        </Sheet>
                    )}
                </td>
            </tr>
        </React.Fragment>
    );
};

export default React.memo(Bms_billing_dept_wise_row);
