"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { GetTabularTestHeadersListEP } from "@acutech_WEP_MASTER/DMS/dms_tabular_test_headersWEB/dms_tabular_test_headersWEB";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import { useRouter } from "next/navigation";
import {
  IList,
  ITabularComponentsListTabsDetails,
} from "./Idms_test_components_tabular_list_section";
import {
  CSSEditIconBtn1,
  CSSListTextStyleTitle1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
interface IProps {
  tab_tabular_list_details: ITabularComponentsListTabsDetails | undefined;
  listData: IList[];
  isLoading: boolean;
}

const Dms_test_components_tabular_list = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_tabular_list_details = props?.tab_tabular_list_details;
  const columns = props?.tab_tabular_list_details?.columns;
  const isLoading = props.isLoading;
  const listData = props.listData;
  const router = useRouter();

  const [stripe, setStripe] = React.useState<string>("odd");
  const editClick = (data: IList) => {
    router.push(
      `/DMS/dms_test_components_tabular?tabular_header_id=${data?.tabular_header_id}&test_component_id=${data?.test_component_id}`
    );
  };
  // throw new Error('Oh no! Something went wrong.', {
  //     cause: "www",

  // })
  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    <LayoutSet1 title={tab_tabular_list_details?.tab_display_name_1}>
      <Box
        className="box"
        display="flex"
        flexDirection="column"
        borderRadius={"4px"}
        margin={"0 auto"}
      >
        {isLoading ? (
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
          listData &&
          listData?.length > 0 && (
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
                  {columns?.tbl_sl_no?.column_visibility && (
                    <ColumnTH1 scope="col" sx={{ minWidth: 100 }}>
                      {columns?.tbl_sl_no?.column_display_name_1}
                    </ColumnTH1>
                  )}
                  {columns?.tbl_tabular_code?.column_visibility && (
                    <ColumnTH1 scope="col" sx={{ minWidth: 200 }}>
                      {columns?.tbl_tabular_code?.column_display_name_1}
                    </ColumnTH1>
                  )}
                  {columns?.tbl_gender_code?.column_visibility && (
                    <ColumnTH1 scope="col" sx={{ minWidth: 400 }}>
                      {columns?.tbl_gender_code?.column_display_name_1}
                    </ColumnTH1>
                  )}
                  {columns?.tbl_test_component?.column_visibility && (
                    <ColumnTH1 scope="col" sx={{ minWidth: 400 }}>
                      {columns?.tbl_test_component?.column_display_name_1}
                    </ColumnTH1>
                  )}
                  {columns?.tbl_action?.column_visibility && (
                    <ColumnTH1 scope="col" sx={{ minWidth: 300 }}>
                      {columns?.tbl_action?.column_display_name_1}
                    </ColumnTH1>
                  )}
                </tr>
              </thead>
              <tbody>
                {listData?.map((list: IList, index: number) => (
                  <tr key={list.tabular_header_id}>
                    <ColumnAT1
                      data-label={columns?.tbl_sl_no?.column_display_name_1}
                    >
                      {list === undefined ? "" : index + 1}
                    </ColumnAT1>
                    <ColumnAT1
                      data-label={
                        columns?.tbl_tabular_code?.column_display_name_1
                      }
                    >
                      {list === undefined ? "" : list?.tabular_code}
                    </ColumnAT1>
                    <ColumnAT1
                      data-label={
                        columns?.tbl_gender_code?.column_display_name_1
                      }
                    >
                      {list === undefined ? "" : list?.gender_codes}
                    </ColumnAT1>
                    <ColumnAT1
                      data-label={
                        columns?.tbl_test_component?.column_display_name_1
                      }
                    >
                      {list === undefined
                        ? ""
                        : list?.test_component_print_name}
                    </ColumnAT1>
                    <ColumnAT1>
                      <Tooltip title={"Edit"}>
                        <IconButton
                          sx={CSSEditIconBtn1}
                          onClick={() => {
                            editClick(list);
                          }}
                          size="sm"
                          variant="solid"
                        >
                          <EditIcon sx={{ ...iconSize_15px }} />
                        </IconButton>
                      </Tooltip>
                    </ColumnAT1>
                  </tr>
                ))}
              </tbody>
            </Table>
          )
        )}
      </Box>
    </LayoutSet1>
  );
};
export default React.memo(Dms_test_components_tabular_list);
Dms_test_components_tabular_list.displayName =
  "Dms_test_components_tabular_list";
