import { GetRequisitionNavigatorDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { IGetRequisitionNavigatorIPDDetails } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import * as React from "react";
import { IOnClickReqNavItem, useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
import { IRequistionDefaultValue } from "../Ibms_billing";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
  Option,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { Components, Virtuoso } from "react-virtuoso";
import { toSqlDateTime } from "@acutech_utils/appConstants";

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};

const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{ "--ListItemDecorator-size": "56px" }}
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          <ListItemButton>{children}</ListItemButton>
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

interface IProps {
  filteredData: IRequistionDefaultValue | undefined;
  onHandleLoadingChange: (isLoading: boolean) => void;
   onClickReqNavItem: (res: IOnClickReqNavItem) => void;
}

const Bms_bill_req_ipd_tab_sgm = ({
  filteredData,
  onHandleLoadingChange,
  ref,
  onClickReqNavItem
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const setNavigatorStatus = useBillingNavigatorStore(state => state.setNavigatorStatus);
  const [selectedIndex, setSelectedIndex] = React.useState<number>();

  const {
    data: reqNavData,
    isLoading: isNavLoading,
    isFetching: isNavFetching,
    isError: isNavDataError,
    refetch: refreshNavData,
  } = useQuery<IGetRequisitionNavigatorIPDDetails[]>({
    queryKey: ["GetRequisitionNavigatorDetailsEP", filteredData?.refId],
    queryFn: async () => {
      const fromData = toSqlDateTime(filteredData?.dt_from_date);
      const toData = toSqlDateTime(filteredData?.dt_to_date);

      const filterData = {
        from_date: fromData,
        to_date: toData,
        ipd_opd: "IPD",
        search_text: filteredData?.txt_search_key,
        facility_id: filteredData?.ddl_facility_id,
      };
      const res = await GetRequisitionNavigatorDetailsEP(
        JSON.stringify(filterData),
        "",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    onHandleLoadingChange && onHandleLoadingChange(isNavLoading);
  }, [isNavLoading]);

  React.useEffect(() => {
    setNavigatorStatus({
      count: reqNavData?.length ?? 0,
      isError: isNavDataError,
      isFetching: isNavFetching,
      isLoading: isNavLoading,
    });
  }, [isNavLoading, isNavFetching, reqNavData?.length]);

  React.useImperativeHandle(ref, () => ({
    refresh: async (billingHeaderId: number) => {
      refreshNavData();
    },
    clear: async () => {
      setSelectedIndex(undefined);
    },
  }), []);
  console.log("reqNavData-", reqNavData, "--", reqNavData?.length);

  return (
    <Box>
      {reqNavData && reqNavData.length > 0 ? (
        <Virtuoso
          className="scrollbox"
          data={reqNavData ?? []}
          components={MUIComponents}
          style={{ height: "calc(100vh - 300px)", flexGrow: 1 }}
          itemContent={(index) => {
            const item = reqNavData && reqNavData[index];
            const isSelected =
              selectedIndex === Number(item?.requisition_header_id);

            return (
              <ListItemButton
                variant="plain"
                color="neutral"
                onClick={() => {
                  onClickReqNavItem({
                    requisition_header_id: item?.requisition_header_id,
                    bill_Type: "IPD",
                    patient_encounter_id: item?.patient_encounter_id,
                    patient_id: item?.patient_id,
                    billing_header_id:item?.billing_header_id,
                    requisition_number:item?.requisition_number
                  });
                  setSelectedIndex(Number(item?.requisition_header_id));
                }}
                sx={{
                  position: "relative",
                  py: 0.3,
                  minHeight: 32,
                  fontSize: "10px",
                  backgroundColor: isSelected ? "var(--Highlighter-Hover-Active-Background)" : "transparent",
                  transition: "background-color 0.2s ease-in-out !important",
                }}
              >
                <ListItemDecorator
                  sx={{ "--ListItemDecorator-size": "15px", mr: 0.1 }}
                >
                  {index + 1}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography
                    level="title-sm"
                    sx={{
                      fontSize: "11px",
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "block",
                        flexShrink: 1,
                        minWidth: 0,
                      }}
                    >
                      {item?.patient_name}
                    </Box>

                    {item?.ssn && item?.ssn !== "" && (
                      <Box component="span" sx={{ flexShrink: 0 }}>
                        |
                      </Box>
                    )}

                    {item?.ssn && (
                      <Box
                        component="span"
                        sx={{
                          whiteSpace: "nowrap",
                          flexShrink: 0,
                          fontWeight: 500,
                        }}
                      >
                        {item?.ssn}
                      </Box>
                    )}
                  </Typography>

                  <Typography
                    level="body-sm"
                    noWrap
                    sx={{
                      display: "flex",
                      columnGap: "25px",
                      alignItems: "flex-end",
                    }}
                  >
                    <Typography
                      level="body-sm"
                      sx={{
                        display: "flex",

                        alignItems: "flex-end",
                      }}
                    >
                      <Tooltip arrow title={"Requisition Number"}>
                        <span>
                          {item?.requisition_number
                            ? ` ${item?.requisition_number} | `
                            : ""}{" "}
                        </span>
                      </Tooltip>

                      <Tooltip arrow title={"Requisition Date"}>
                        <span style={{ marginLeft: '3px' }}>
                          {item?.requisition_date
                            ? `${new Date(
                              item?.requisition_date
                            ).toLocaleDateString("en-GB")} | `
                            : ""}{" "}
                        </span>
                      </Tooltip>

                      <Tooltip arrow title={"Bed No."}>
                        <span style={{ marginLeft: '3px' }}>
                          {item?.bed
                            ? `${item?.bed}`
                            : ""}{" "}
                        </span>
                      </Tooltip>
                    </Typography>
                  </Typography>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      ) : isNavLoading || isNavFetching ? (
        <Virtuoso
          style={{ flexGrow: 1 }}
          data={Array.from({ length: 8 })}
          components={MUIComponents}
          itemContent={(index) => (
            <ListItemButton sx={{ height: 45 }}>
              <ListItemDecorator
                sx={{ "--ListItemDecorator-size": "32px", mr: 0.5 }}
              >
                <Skeleton variant="circular" width={32} height={32} />
              </ListItemDecorator>
              <ListItemContent>
                <Skeleton
                  variant="rectangular"
                  width="80%"
                  height="1.2em"
                  sx={{ mb: 1 }}
                />
                <Skeleton variant="rectangular" width="60%" height="1.2em" />
              </ListItemContent>
            </ListItemButton>
          )}
        />
      ) : (
        <Stack
          sx={{
            marginTop: 2,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography level="body-md" color="danger">
            Data Not Found
          </Typography>
        </Stack>
      )}
    </Box>
  );
};

export default React.memo(Bms_bill_req_ipd_tab_sgm);
Bms_bill_req_ipd_tab_sgm.displayName = "Bms_bill_req_ipd_tab_sgm";


