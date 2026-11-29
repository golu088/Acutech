import { IconButton, Stack, Table } from "@mui/joy";
import * as React from "react";
import { IShipmentItem } from "./Ipus_item_shipment_form";
import { ColumnData } from "./pus_item_shipment_form_entry_sgm";
import { CSSJoyTable1 } from "@acutech_appearance/customStyle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import AddIcon from "@mui/icons-material/Add";
export interface IShipmentChild {
  shipment_child_id: number;
  shipment_item_id: number; // Parent Id

  item_id: number;
  item_name: string;

  department_id: number;
  department_name: string;

  uom_id: number;
  uom: string;

  batch_no: string;

  uom1_qty: number;
  uom2_qty: number;

  cp: number;
  sp: number;
  mrp: number;

  disc_per: number;
  disc_amount: number;

  tax_per: number;
  tax_amount: number;

  payable_amt: number;
  total: number;

  exp_date: Date | null;
  mfg_date: Date | null;

  free: boolean;
}
interface IProps {
  
  row: IShipmentItem;
  index: number;
  parentColumns: ColumnData[];
  childColumns: ColumnData[];

  onDelete?: (row: IShipmentItem, index: number) => void;
  handleOnEdit?: (row: IShipmentItem, index: number) => void;

  onAddChild?:(

parentIndex:number,

child:any

)=>void;



}

const getValueByPath = (obj: any, path: string) =>
  path.split(".").reduce((acc, part) => acc && acc[part], obj);

const Pus_item_shipment_row_sgm = ({
  row,
  index,
  parentColumns,
  childColumns,
  onDelete,
  handleOnEdit
}: IProps) => {
  const [open, setOpen] = React.useState(false);

  const cellValue = getValueByPath(row, "total");
const [isAddChild, setIsAddChild] = React.useState(false);

  const handleDeleteItem=(row:IShipmentItem,index:number)=>{

    onDelete?.(row,index);


  }
  const handleOnEditItem=(row:IShipmentItem,index:number)=>{

    handleOnEdit?.(row,index);


  }
  
  return (
    <>
      {/* Parent */}
      <tr>
        <td>
          {index + 1}

        </td>

        {parentColumns?.filter(
          (x) => x?.dataKey !== "payable_amount"
        )?.map(column => {
          const cellValue = getValueByPath(row, column.dataKey);

          if (column.dataKey === "exp_date") {
            return (
              <td key={column.dataKey}>
                {row.exp_date?.toLocaleDateString() ?? ""}
              </td>
            );
          }

          if (column.dataKey === "mfg_date") {
            return (
              <td key={column.dataKey}>
                {row.mfg_date?.toLocaleDateString() ?? ""}
              </td>
            );
          }



          return (
            <td
              key={column.dataKey}
              style={{
                width: column.width,
                textAlign: column.isCenter
                  ? "center"
                  : column.numeric
                    ? "right"
                    : "left",
              }}
            >
              {column.numeric
                ? Number(cellValue ?? 0).toFixed(2)
                : cellValue ?? ""}
            </td>
          );
        })}
        <td style={{ width: 80, textAlign: "center" }}>
          <Stack direction="row"
            spacing={1}
            sx={{ justifyContent: "center" }}>
            <IconButton
              size="sm"
              variant="outlined"
              color="primary"
              //loading={isServiceLoading ?? false}
              onClick={() => {
               handleOnEditItem(row,index);
              }}
              sx={{ minHeight: "unset", height: "21px" }}
            >
              <EditIcon sx={{ fontSize: "15px" }} />
            </IconButton>

            <IconButton
              size="sm"
              variant="outlined"
              color="danger"
              sx={{ minHeight: "unset", height: "21px" }}
             onClick={(e) => {
                      handleDeleteItem(row,index);
                    }}
            >
              <DeleteForeverIcon sx={{ fontSize: "15px" }} />
            </IconButton>


            <IconButton
    size="sm"
    variant="outlined"
    color="success"
    sx={{ minHeight: "unset", height: "21px" }}
    onClick={() => {
        setIsAddChild(true);
    }}
>
    <AddIcon sx={{ fontSize: "15px" }} />
</IconButton>
          </Stack>
        </td>

        <td
          data-label={'total'}
          style={{
            width: 85,
            textAlign: "right",
            fontWeight: 500,
          }}
        >
          {!isNaN(Number(cellValue))
            ? Number(cellValue ?? 0).toFixed(2)
            : 0.0}
        </td>

      </tr>

      {/* Child */}

      {row?.child_items?.length > 0 && (

        <tr>

          <td colSpan={parentColumns.length} style={{ display: "table" }}>
            <td width={"20px"}><KeyboardArrowRightIcon fontSize="small" />  </td>
            
            <Table
              sx={CSSJoyTable1}
              borderAxis="both"
              hoverRow
            >
              <thead>
                <tr>

                  <th style={{ width: 25, textAlign: "left" }}
                    title={
                      ""
                    }>SL.</th>

                  {childColumns?.map(column => (
                    <th
                      key={column.dataKey as string}
                      style={{
                        width: column.width,
                        minWidth: column?.minWidth,
                        textAlign:
                          column?.isCenter === true || column?.isHeaderCenter === true
                            ? "center"
                            : column.numeric
                              ? "right"
                              : "left",
                        fontSize: "12px",
                      }}
                    >
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {row.child_items.map((child, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>

                    {childColumns.map(col => {
                      const value = getValueByPath(child, col.dataKey);

                      if (col.dataKey === "exp_date") {
                        return (
                          <td key={col.dataKey}>
                            {child.exp_date?.toLocaleDateString() ?? ""}
                          </td>
                        );
                      }

                      if (col.dataKey === "mfg_date") {
                        return (
                          <td key={col.dataKey}>
                            {child.mfg_date?.toLocaleDateString() ?? ""}
                          </td>
                        );
                      }

                      return (
                        <td key={col.dataKey}>
                          {col.numeric
                            ? Number(value ?? 0).toFixed(2)
                            : value ?? ""}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </Table>
          </td>

        </tr>
      )}


    </>
  );
};
export default React.memo(Pus_item_shipment_row_sgm);
Pus_item_shipment_row_sgm.displayName = "Pus_item_shipment_row_sgm";
