"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, ModalClose, Sheet, Table } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
interface IProps {
  numericCopyDataCallback: (copyFormData: Idata) => void;
  buttonClickCallback: (ck: boolean) => void;
}
interface Idata {
  serial_no: number;
  txt_low_value: string;
  txt_high_value: string;
  ddl_reporting_uom: string;
  txt_range_label: string;
  swt_status: boolean;
}
interface IFormdata {
  LowValue: string;
  HighValue: string;
  ReportingUOM: string;
  RangeLabel: string;
  Status: boolean;
}
const Dms_numeric_copied_popup = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [copyFormData, setCopyFormData] = React.useState<Idata>({
    serial_no: 0,
    txt_low_value: "",
    txt_high_value: "",
    ddl_reporting_uom: "",
    txt_range_label: "",
    swt_status: false,
  });

  const tablData = [
    {
      serial_no: 1,
      txt_low_value: "Qwerty",
      txt_high_value: "1234",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 2,
      txt_low_value: "Asdfg",
      txt_high_value: "3245",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 3,
      txt_low_value: "Zxcvb",
      txt_high_value: "5443",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 4,
      txt_low_value: "Qwsed",
      txt_high_value: "4567",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 5,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 6,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 8,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 9,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 10,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 11,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
    {
      serial_no: 12,
      txt_low_value: "Dsqwq",
      txt_high_value: "8769",
      ddl_reporting_uom: "1234",
      txt_range_label: "Qwerty",
      swt_status: true,
    },
  ];
  const [selectedRow, setSelectedRow] = React.useState<Idata | null>(null);

  const handleClick = (list: Idata) => {
    setCopyFormData({
      serial_no: list.serial_no,
      txt_low_value: list.txt_low_value,
      txt_high_value: list.txt_high_value,
      ddl_reporting_uom: list.ddl_reporting_uom,
      txt_range_label: list.txt_range_label,
      swt_status: list.swt_status,
    });
    setSelectedRow(list);
    props.numericCopyDataCallback(list);
    props.buttonClickCallback(false);
  };
  return (
    <LayoutSet1
      title="Numeric Test Type Details List"
      sx={{ margin: 0 }}
      toolbar={<ModalClose />}
    >
      <Grid container sx={containerSpacing2CSS}>
        <Grid sm={12} xs={12} md={12}>
          <Sheet sx={{ overflow: "auto", height: 300, padding: 0 }}>
            <Table stickyHeader aria-label="table with sticky header" hoverRow>
              <thead>
                <tr>
                  <th>Sl. No.</th>
                  <th>Low Value</th>
                  <th>High Value</th>
                  <th>Reporting UOM</th>
                  <th>Range Label</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tablData?.map((list: Idata, index: number) => (
                  <tr
                    key={index}
                    style={{
                      cursor: "pointer",
                      backgroundColor: selectedRow === list ? "gray" : "",
                    }}
                    onClick={() => handleClick(list)}
                  >
                    <td>{list?.serial_no}</td>
                    <td>{list?.txt_low_value}</td>
                    <td>{list?.txt_high_value}</td>
                    <td>{list?.ddl_reporting_uom}</td>
                    <td>{list?.txt_range_label}</td>

                    <td>{list?.swt_status ? "Active" : "Deactive"}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Sheet>
        </Grid>
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Dms_numeric_copied_popup);
Dms_numeric_copied_popup.displayName = "Dms_numeric_copied_popup";
