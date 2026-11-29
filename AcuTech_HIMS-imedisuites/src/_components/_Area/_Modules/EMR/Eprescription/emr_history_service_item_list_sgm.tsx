import * as React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  IconButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import {
  IServicePrescribed,
} from "./IEmr_patient_prescription_history";

interface IProps {
  itemList?: IServicePrescribed[];
}

const Emr_history_service_item_list_sgm = (
  {
    itemList
  }: IProps
) => {
  const [stripe, setStripe] = React.useState("odd");


  return (
    <Sheet>
      <Table
        className="list_table"
        stickyHeader
        stripe={stripe}
        size="sm"
        sx={{
          borderCollapse: "collapse",
          borderRadius:'100px',
          "& th": {
            backgroundColor: "var(--Main-Header-Background)",
            color: "white",
            minHeight: 0,
            height: "0.4rem",
            fontSize: "11px",
            padding: "3px",
          },
          "& td": {
            height:"unset !important",
          },
          '& .doc':{
            textAlign: {
              xs: 'right !important',
              md: 'center !important',
            },
          },
          '& .remark':{
            paddingBottom: {
              xs: '13px !important',
              md: 'unset !important',
            },
          }
        }}
        borderAxis="both"
      >
        <thead>
          <tr>
            <th className="doc" scope="col" style={{ width: 50 }}>
              SL No.
            </th>
            <th scope="col" style={{ width: 100 }}>
              Department
            </th>
            <th scope="col" style={{ minWidth: 200 }}>
              Item Name
            </th>
{/* 
            <th scope="col" style={{ width: 90 }}>
              Price Amt.
            </th> */}

            <th scope="col" style={{ minWidth: 140 }}>
              Remarks
            </th>
          </tr>
        </thead>

        <tbody>
          {itemList &&
            itemList?.map((item: IServicePrescribed, index) => {

              return (
                <tr
                  className="table-row"
                  key={`${item?.department?.department_id}_${item?.item?.item_id}`}
                >
                  <td className="doc" scope="row" data-label="SL No.">
                    {index + 1}
                  </td>

                  <td scope="row" data-label="Department">
                    {item?.department?.department_name}
                  </td>

                  <td scope="row" data-label="Item Name">
                    {item?.item?.item_name}
                  </td>

                  <td className="remark" scope="row" data-label="Remarks">
                    {item?.remarks}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </Table>
    </Sheet>
  );
};

export default React.memo(Emr_history_service_item_list_sgm);
Emr_history_service_item_list_sgm.displayName = "Emr_history_service_item_list_sgm";
