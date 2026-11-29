"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, CircularProgress, ListItemButton, Sheet, Table } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { GetTabularTestHeadersDetailsEP } from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_headersWEB";
import {
  ITabularComponentsListTabsDetails,
  Root,
} from "./Idms_test_components_tabular_section";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
interface IProps {
  formListCallback: (tabularHeaderId: number, testComponentId: number) => void;
  tabularHeaderId: number | null;
  testComponentId: number | null;
  tab_tabular_list_details: ITabularComponentsListTabsDetails | undefined;
  isTabularListLoading: boolean;
}
const Dms_test_components_tabular_list = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_tabular_list_details = props?.tab_tabular_list_details;
  const columns = props?.tab_tabular_list_details?.columns;
  const {
    data: tabularListData,
    isLoading: isTabularLoading,
    refetch: tabularListRefetch,
  } = useQuery({
    queryKey: ["dms_test_components_tabular_list-", props.testComponentId],
    queryFn: async () => {
      return await GetTabularTestHeadersDetailsEP(
        0,
        props.testComponentId,
        1,
        5,
        true
      );
    },
  });
  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async () => {
        return tabularListRefetch();
      },
    }),
    [tabularListRefetch]
  );
  console.log("qqqq", ref);
  const [selectedRow, setSelectedRow] = React.useState<Root | null>(null);
  const handleClick = (list: Root) => {
    props.formListCallback(list.tabular_header_id, list.test_component_id);
    setSelectedRow(list);
  };
  const [stripe, setStripe] = React.useState<string>("odd");
  return (
    <LayoutSet1
      title={tab_tabular_list_details?.tab_display_name_1}
      sx={{ position: "relative", minHeight: "40vh" }}
    >
      <Box
        className="box"
        display="flex"
        flexDirection="column"
        borderRadius={"4px"}
        margin={"0 auto"}
        maxHeight={"auto"}
        position={"absolute"}
        top={"55px"}
        bottom={"15px"}
        right={"10px"}
        left={"10px"}
      >
        {isTabularLoading ? (
          <center>
            <CircularProgress
              sx={{
                "--CircularProgress-size": "20px",
              }}
              size="sm"
              variant="plain"
            />
          </center>
        ) : (
          tabularListData?.data &&
          tabularListData?.data.length > 0 && (
            <Sheet sx={{ overflow: "auto", flex: "1 90%", padding: "2px" }}>
              <Table
                stickyHeader
                className="list_table"
                size="sm"
                aria-label="striped table"
                stripe={stripe}
                borderAxis="xBetween"
                sx={CSSTableHeader1}
              >
                <thead>
                  <tr>
                    {columns?.tbl_series_number?.column_visibility && (
                      <ColumnTH1 scope="col" sx={{ width: "70px" }}>
                        {columns?.tbl_series_number?.column_display_name_1}
                      </ColumnTH1>
                    )}
                    {columns?.tbl_tabular_code?.column_visibility && (
                      <ColumnTH1 scope="col" sx={{ width: "125px" }}>
                        {columns?.tbl_tabular_code?.column_display_name_1}
                      </ColumnTH1>
                    )}
                    {columns?.tbl_gender_code?.column_visibility && (
                      <ColumnTH1 scope="col" sx={{ width: "155px" }}>
                        {columns?.tbl_gender_code?.column_display_name_1}
                      </ColumnTH1>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {tabularListData?.data?.map((list: Root, index: number) => (
                    <tr
                      key={list.tabular_header_id}
                      style={{
                        backgroundColor:
                          selectedRow === list ? "lightblue" : "",
                      }}
                    >
                      <ColumnAT1>{index + 1}</ColumnAT1>
                      <ColumnAT1 style={{ padding: 0 }}>
                        <ListItemButton
                          sx={{ height: "100%", width: "100%" }}
                          color="primary"
                          onClick={() => {
                            handleClick(list);
                          }}
                        >
                          {list?.tabular_code}
                        </ListItemButton>
                      </ColumnAT1>
                      <ColumnAT1>{list?.gender_codes}</ColumnAT1>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Sheet>
          )
        )}
      </Box>
    </LayoutSet1>
  );
};
export default React.memo(Dms_test_components_tabular_list);
Dms_test_components_tabular_list.displayName =
  "Dms_test_components_tabular_list";
