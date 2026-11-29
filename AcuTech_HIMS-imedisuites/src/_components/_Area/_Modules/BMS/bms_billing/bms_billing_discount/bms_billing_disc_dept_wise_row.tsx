// import * as React from "react";
// import { IDeptDiscBillingRow } from "./bms_billing_department_wise_discount";
// import { IconButton, Input, Sheet, Stack, Table, Tooltip } from "@mui/joy";
// import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
// import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

// interface IProps {
//   itemList: IDeptDiscBillingRow[];
//   department_name: string;
//   index: number;
// }

// interface DiscountCellProps {
//   amount: number;
//   percent: number;
// }

// const DiscountCell: React.FC<DiscountCellProps> = ({ amount, percent }) => {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
//       <span style={{ color: "orange", minWidth: "39px" }}>{percent}%</span>
//       <span style={{ color: "gray" }}>|</span> {/* visual separator */}
//       <span style={{ color: "green" }}>{amount} ₹</span>
//     </div>
//   );
// };

// const Bms_billing_disc_dept_wise_row = ({
//   itemList,
//   department_name,
//   index,
// }: IProps) => {
//   const [open, setOpen] = React.useState(false);
//   const [stripe] = React.useState("odd");

//   return (
//     <React.Fragment>
//       {/* Parent Row with Inputs */}
//       <tr style={{ backgroundColor: "#f0f4f8" }}>
//         <td>
//           <IconButton
//             aria-label="expand row"
//             variant="plain"
//             color="neutral"
//             size="sm"
//             onClick={() => setOpen(!open)}
//           >
//             {index + 1}{" "}
//             {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
//           </IconButton>
//         </td>

//         <td>{department_name}</td>
//         <td colSpan={3}></td>
//         <td></td>
//         {/* <td colSpan={5}></td> */}
//         <td>
//           <Stack direction={"row"} spacing={1}>
//             <Input size="sm" placeholder="Disc(₹)" type="number" />
//             <Input size="sm" placeholder="Disc(%)" type="number" />
//           </Stack>
//         </td>
//         {/* MOU Discount Input */}
//         {/* <td>
//           <Stack direction={"row"} spacing={1}>
//             <Input size="sm" placeholder="Disc(₹)" type="number" />
//             <Input size="sm" placeholder="Disc(%)" type="number" />
//           </Stack>
//         </td> */}

//         {/* <td>
//           <Stack direction={"row"} spacing={1}>
//             <Input size="sm" placeholder="Disc(₹)" type="number" />
//             <Input size="sm" placeholder="Disc(%)" type="number" />
//           </Stack>
//         </td> */}
//         <td style={{textAlign:"right"}} >460</td>
//       </tr>

//       <tr>
//         <td colSpan={10} style={{ height: 0, padding: 0 }}>
//           {open && (
//             <Sheet
//               variant="outlined"
//               sx={{
//                 borderRadius: "8px",
//                 overflow: "auto",
//                 margin: 1,
//                 marginBottom: "10px",
//               }}
//             >
//               <Table
//                 className="list_table"
//                 stripe={stripe}
//                 size="sm"
//                 sx={{
//                   borderCollapse: "collapse",
//                   borderRadius: "100px",
//                   "& th": {
//                     backgroundColor: "var(--Main-Header-Background)",
//                     color: "white",
//                     minHeight: 0,
//                     height: "0.4rem",
//                     fontSize: "11px",
//                     padding: "3px",
//                   },
//                   "& td": {
//                     height: "unset !important",
//                   },
//                 }}
//                 borderAxis="both"
//               >
//                 <thead>
//                   <tr>
//                     <th scope="col" style={{ width: 50 }}>
//                       Sl.
//                     </th>
//                     <th scope="col" style={{ width: 200 }}>
//                       Item
//                     </th>
//                     <th scope="col" style={{ width: 70 }}>
//                       Rate
//                     </th>
//                     <th scope="col" style={{ width: 60 }}>
//                       UOM
//                     </th>
//                     <th scope="col" style={{ width: 50 }}>
//                       Qty
//                     </th>
//                     <th scope="col" style={{ width: 70,textAlign:"right" }}>
//                       Bill. Amt.
//                     </th>
//                     <th scope="col" style={{ width: 100 }}>
//                       <Tooltip title="SP Discount">
//                         <span>Item Disc.</span>
//                       </Tooltip>
//                     </th>
//                     {/* <th scope="col" style={{ width: 100 }}>
//                       <Tooltip title="MOU Discount">
//                         <span>MOU Disc.</span>
//                       </Tooltip>
//                     </th>
//                     <th scope="col" style={{ width: 100 }}>
//                       <Tooltip title="Disallowed Amount">
//                         <span>Disallow. ₹</span>
//                       </Tooltip>
//                     </th>
//                     <th scope="col" style={{ width: 100 }}>
//                       <Tooltip title="Header Discount">
//                         <span>Head. Disc.</span>
//                       </Tooltip>
//                     </th>
//                     <th scope="col" style={{ width: 100 }}>
//                       <Tooltip title="Organization Discount">
//                         <span>ORG Disc.</span>
//                       </Tooltip>
//                     </th> */}
//                     <th scope="col" style={{ width: 110,textAlign:"right" }}>
//                       Payable
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {itemList?.map((item, index) => (
//                     <tr
//                       className="table-row"
//                       key={`${item?.item_id}_${item?.depatment_id}`}
//                     >
//                       <td scope="row" data-label="SL No.">
//                         {index + 1}
//                       </td>
//                       <td scope="row" data-label="Item Name">
//                         {item?.item}
//                       </td>
//                       <td scope="row" data-label="Rate">
//                         {item?.rate}
//                       </td>
//                       <td scope="row" data-label="UOM">
//                         {item?.uom}
//                       </td>
//                       <td scope="row" data-label="Qty">
//                         {item?.qty}
//                       </td>
//                       <td scope="row" data-label="Bill. Amt." style={{textAlign:"right"}}>
//                         {item?.billing_amount}
//                       </td>
//                       <td scope="row" data-label="SP Disc.">
//                         <DiscountCell
//                           amount={item.item_discount_amount}
//                           percent={item.item_discount_percent}
//                         />
//                       </td>
//                       {/* <td scope="row" data-label="MOU Disc.">
//                         <DiscountCell
//                           amount={item.mou_discount_amount}
//                           percent={item.mou_discount_percent}
//                         />
//                       </td>
//                       <td scope="row" data-label="Disallow. ₹">
//                         <DiscountCell
//                           amount={item.disallowed_amount}
//                           percent={item.disallowed_percent}
//                         />
//                       </td>
//                       <td scope="row" data-label="Head. Disc.">
//                         <DiscountCell
//                           amount={item.header_discount_amount}
//                           percent={item.header_discount_percent}
//                         />
//                       </td>
//                       <td scope="row" data-label="ORG Disc.">
//                         <DiscountCell
//                           amount={item.org_discount_amount}
//                           percent={item.org_discount_percent}
//                         />
//                       </td> */}
//                       <td scope="row" data-label="Payable" style={{textAlign:"right"}}>
//                         {item?.payable_after_discount}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </Table>
//             </Sheet>
//           )}
//         </td>
//       </tr>
//     </React.Fragment>
//   );
// };

// export default React.memo(Bms_billing_disc_dept_wise_row);
