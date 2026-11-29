import * as React from "react";
import {
  Box,
  Sheet,
  Stack,
  Table,
} from "@mui/joy";
import { IMedicationList } from "./iemr_medication_segment";
import "@acutech_appearance/responsive_tabel.css";

interface IProps {
  defaultData?: IMedicationList[];
}


const Emr_history_medication_item_list_sgm = (
  {
    defaultData
  }: IProps
) => {
  const [stripe, setStripe] = React.useState("odd");
  const [itemList, setItemList] = React.useState<IMedicationList[]>();

  const [segmentProperty, setSegmentProperties] = React.useState({
    isDeletePopoverVisible: false,
    removeIndex: 0,
  });

  const customStyleTd: React.CSSProperties = {
    height: "auto",
    padding: "0px 6px 0px 6px",
    border: "none",
  };


    React.useEffect(() => {
      if (defaultData && defaultData?.length > 0) {
        if (defaultData && defaultData?.length > 0) {
          setItemList(defaultData);
        }
      }
    }, [defaultData]);

  return (
    <Sheet
      sx={{
        overflowY: "hidden",
        overflowX: "scroll",
      }}
    >
      <Table
        className="list_table"
        stickyHeader
        stripe={stripe}
        sx={{
          borderCollapse: "collapse",
          "& th": {
            backgroundColor: "var(--Main-Header-Background)",
            color: "white",
            minHeight: 0,
            height: "0.4rem",
            fontSize: "11px",
            padding: "3px",
          },
        }}
        borderAxis="both"
      >
        <thead>
          <tr>
            <th scope="col" style={{ width: 42 }}>
              SL No.
            </th>
            <th scope="col" style={{ width: 190 }}>
              Medicine Name
            </th>
            <th scope="col" style={{ width: 100 }}>
              Dose
            </th>
            <th scope="col" style={{ width: 150 }}>
              Frequency/Routine
            </th>
            <th scope="col" style={{ width: 110 }}>
              When To Take
            </th>
            <th scope="col" style={{ width: 80 }}>
              Duration
            </th>
            <th scope="col" style={{ width: 70 }}>
              Drug Route
            </th>
            <th scope="col" style={{ width: 140 }}>
              Remarks
            </th>
          </tr>
        </thead>

        <tbody>
          {itemList &&
            itemList?.map((item: IMedicationList, index) => {
              const drugUnit = item?.drug_unit;
              const drugUnitName =
                drugUnit?.drug_unit_description &&
                  drugUnit?.drug_unit_description !== ""
                  ? " - " + drugUnit?.drug_unit_description
                  : "";

              const duration = item?.duration;

              const itemDose = item?.dose?.dose_description;

              const vDurationValue = duration?.duration_value;
              const vDurationDisplayName = duration?.duration_display_name;
              const dutationUnit =
                vDurationDisplayName && vDurationDisplayName !== ""
                  ? ` - ${vDurationDisplayName}`
                  : "";

              return (
                <tr
                  className="table-row"
                  key={item?.row_code}
                >
                  <td scope="row" data-label="SL No.">
                    {index + 1}
                  </td>
                  <td scope="row" data-label="Medicine Name">
                    {item?.medicine?.medicine_name}
                  </td>
                  <td scope="row" data-label="Dose">{`${itemDose && itemDose !== ""
                    ? item?.dose?.dose_description + drugUnitName
                    : ""
                    }`}</td>
                  <td
                    scope="row"
                    data-label="Frequency/Routine"
                    style={{ padding: "0px" }}
                  >
                    <Box>
                      <Stack>
                        <td style={customStyleTd}>
                          {item?.frequency?.frequency_description}
                        </td>
                      </Stack>
                      <Stack>
                        <td style={customStyleTd}>
                          {item?.routine?.routine_label}
                        </td>
                      </Stack>
                    </Box>
                  </td>

                  <td scope="row" data-label="When To Take">
                    {item?.when_to_take?.take_description}
                  </td>
                  <td scope="row" data-label="Duration">
                    {vDurationValue && vDurationValue !== ""
                      ? (vDurationValue ?? "") + dutationUnit
                      : ""}
                  </td>
                  <td scope="row" data-label="Drug Route">
                    {item?.drug_route?.drug_route_description}
                  </td>
                  <td scope="row" data-label="Remarks">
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

export default React.memo(Emr_history_medication_item_list_sgm);
Emr_history_medication_item_list_sgm.displayName = "Emr_history_medication_item_list_sgm";
