import {
  CircularProgress,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent, Skeleton, Stack, Tooltip, Typography
} from "@mui/joy";

import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IBillDateTabDetails } from "./Ibms_finalize_bill_sec";
import { useQuery } from "@tanstack/react-query";
import { GetBillDateListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { CSSTiltle1, tealColorCode } from "@acutech_appearance/customStyle";
import { GlobalDateFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { Components, Virtuoso } from "react-virtuoso";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/joy/IconButton";
import en from "javascript-time-ago/locale/en.json";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";

TimeAgo.addLocale(en);
const scrollbarStyle = {
  "&::-webkit-scrollbar": { width: "4px" },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: tealColorCode,
    borderRadius: "8px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    backgroundColor: tealColorCode,
  },
  "&::-webkit-scrollbar-track": { backgroundColor: "transparent" },
};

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
      aria-labelledby="ellipsis-list-demo"
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{
        "--ListDivider-gap": 0,
        "--ListItem-minHeight": 0,
        "--ListItem-paddingY": 0,
        "--ListItem-paddingX": 0,
        p: 0,
        m: 0,
        ...scrollbarStyle,
      }}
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
        <ListItem component="div" {...props} sx={{ p: 0, m: 0 }}>
          {children}
        </ListItem>
        <ListDivider />
      </React.Fragment>
    );
  },
} as Components;

interface IProp {
  handleonListClick: (selectedData?: any) => void;
  tab_bill_date?: IBillDateTabDetails;
  BillingHeaderId?: number;
}

const Bms_bill_settlement_list_seg = ({ ...props }: IProp) => {
  const tab_bill_date = props?.tab_bill_date;
  const columns = props?.tab_bill_date?.columns;
  const [lastRefreshAt, setLastRefreshAt] = React.useState<Date>(new Date());
  const [selectedIndex, setSelectedIndex] = React.useState<number>(0);

  const {
    isLoading: isBillDateListLoading,
    error: error,
    data: BillDateList,
    isFetching: isBillDateListFetching,
    isError: isBillDateListError,
    refetch: BillDateListdataref,
  } = useQuery({
    queryKey: ["BillDateListkey", props?.BillingHeaderId],
    enabled: Number(props?.BillingHeaderId) > 0,
    queryFn: async () => {
      return await GetBillDateListEP("", Number(props?.BillingHeaderId), "", "", "", true, 5, 1);
    },
  });

  React.useEffect(() => {
    if (BillDateList?.data?.length > 0) {
      setSelectedIndex(0);

      props.handleonListClick(BillDateList.data[0]);
    }
  }, [BillDateList]);

  const billDateData: any[] = BillDateList?.data ?? [];
  return (
    <LayoutSet1
      title={tab_bill_date?.tab_display_name_1}
      titleContainerSx={{
        minWidth: 0,
        overflow: "hidden",
      }}
      titleSx={{
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "block",
      }}
      toolbarSx={{
        flexShrink: 0,
        whiteSpace: "nowrap",
      }}
      sx={{
        flexDirection: "row",
        flexGrow: 1,
        height: "50%",
        width: "100%",

        "& .ToolBarContainer": {
          flexWrap: "nowrap",
          pl: "4px",
        },
        "& .ToolBarContainer > div:first-of-type": {
          minWidth: 0,
          overflow: "hidden",
          flex: 1,
        },
        "& .ToolBarContainer > div:last-of-type": {
          flexShrink: 0,
          whiteSpace: "nowrap",
        },
      }}
      containerSx={{
        height: "calc(100% - 40px)",
        overflow: "auto",
        p: 0,
        m: 0,
      }}
      toolbar={
        <>
          {Number(props?.BillingHeaderId ?? 0) > 0 && (
            <Tooltip
              arrow
              variant="outlined"
              title={
                <Stack spacing={1}>
                  <Typography level="body-sm" sx={{ fontWeight: "bold" }}>
                    {tab_bill_date?.tab_display_name_1}
                  </Typography>
                  <Typography level="body-sm">
                    Click Here To Refetch Data
                  </Typography>
                  <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                    Last Refresh On :{" "}
                    <ReactTimeAgo date={lastRefreshAt} locale="en-US" />
                  </Typography>
                </Stack>
              }
            >
              <IconButton
                size="sm"
                color="success"
                variant="plain"
                loading={isBillDateListFetching}
                loadingIndicator={
                  <CircularProgress
                    size="sm"
                    thickness={1}
                    color="success"
                    sx={{ "--CircularProgress-size": "12px" }}
                  />
                }
                onClick={() => {
                  const fRefresh = async () => {
                    await BillDateListdataref();
                    setLastRefreshAt(new Date());
                  };
                  fRefresh();
                }}
              >
                <RefreshIcon sx={{ fontSize: "16px" }} />
              </IconButton>
            </Tooltip>
          )}
        </>
      }
    >
      {billDateData.length > 0 ? (
        <Virtuoso
          style={{ height: "100%" }}
          data={billDateData}
          components={MUIComponents}
          itemContent={(index) => {
            const x = billDateData[index];
            const isSelected = selectedIndex === index;

            return (
              <ListItemButton
                selected={isSelected}
                onClick={() => {
                  props.handleonListClick(x);
                  setSelectedIndex(index);
                  // setSelectedIndex((prev) => (prev === index ? null : index));
                }}
                sx={{
                  borderRadius: 0,
                  px: 1, // agar bilkul chipkana hai to 0 kar do
                  py: 0.5,
                  m: 0,
                  width: "100%",
                  // borderRadius: "sm",
                  // paddingBottom: 0,
                  "&.Mui-selected": {
                    backgroundColor: "var(--Highlighter-Hover-Active-Background)",
                  },
                }}
              >
                <ListItemContent>
                  <Typography sx={{ ...CSSTiltle1 }}>
                    {x.bill_date === "All"
                      ? "All"
                      : isParseDateFormatter(x?.bill_date, GlobalDateFormat())}
                  </Typography>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      ) : isBillDateListLoading || isBillDateListFetching ? (
        <Virtuoso
          style={{ height: "100%" }}
          data={Array.from({ length: 13 })}
          components={MUIComponents}
          itemContent={(index) => (
            <ListItemButton
              sx={{
                padding: 0,
                height: "6px",
                marginTop: index === 0 ? "4px" : undefined,
              }}
            >
              <ListItemContent>
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  height="0.8em"
                  sx={{ mb: 1 }}
                />
              </ListItemContent>
            </ListItemButton>
          )}
        />
      ) : null}
    </LayoutSet1>
  );
};
export default React.memo(Bms_bill_settlement_list_seg);
Bms_bill_settlement_list_seg.displayName = "Bms_bill_settlement_list_seg";