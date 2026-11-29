import {
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent, Typography,
  Skeleton,
  Tooltip,
  Stack,
  IconButton,
  CircularProgress
} from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { ITempBillTabDetails } from "./Ibms_finalize_bill_sec";
import { GetTempBillListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { useQuery } from "@tanstack/react-query";
import { CSSTiltle1, tealColorCode } from "@acutech_appearance/customStyle";
import { Components, Virtuoso } from "react-virtuoso";
import en from "javascript-time-ago/locale/en.json";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";

TimeAgo.addLocale(en);
import RefreshIcon from "@mui/icons-material/Refresh";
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
        direction: "rtl",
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
  tab_temp_bill?: ITempBillTabDetails;
  handleonListClick: (selectedtempData?: any) => void;
  BillingHeaderId?: number;
  selectedListData: any;
}

const Bms_temp_bill_list_seg = ({ ...props }: IProp) => {
  const tab_temp_bill = props?.tab_temp_bill;
  const columns = props?.tab_temp_bill?.columns;
  const [lastRefreshAt, setLastRefreshAt] = React.useState<Date>(new Date());
  const [selected, setSelected] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState("");

  const {
    isLoading: isGetTempBillListLoading,
    error: error,
    data: GetTempBillList,
    isFetching: isGetTempBillListFetching,
    isError: isGetTempBillListError,
    refetch: GetTempBillListref,
  } = useQuery({
    queryKey: ["GetTempBillListkey", props?.BillingHeaderId, props?.selectedListData],
    enabled: props?.selectedListData?.bill_date !== '',
    // refetchOnWindowFocus: false,
    queryFn: async () => {
      const rawDate = props?.selectedListData?.bill_date;

      const billDate =
        rawDate === "All"
          ? ""
          : new Date(rawDate).toISOString().split("T")[0];

      const allValue = rawDate === "All" ? "ALL" : "";
      return await GetTempBillListEP("", props?.BillingHeaderId, billDate, "", "", allValue, true, 5, 1);
    },
  });

  const tempBillData: { temp_bill_no: string; item_count: number }[] =
    GetTempBillList?.data ?? [];

  return (
    <LayoutSet1
      title={
        <Tooltip
          arrow
          variant="outlined"
          title={`${tab_temp_bill?.tab_display_name_1}(${tempBillData?.length})`}
        >
          <span
            style={{
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              maxWidth: "100%",
            }}
          >
            {`${tab_temp_bill?.tab_display_name_1}(${tempBillData?.length})`}
          </span>
        </Tooltip>
      }
      titleContainerSx={{
        minWidth: 0,
        overflow: "hidden",
      }}
      titleSx={{
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        display: "block",
        // fontSize: "0.7rem",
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
                    {`${tab_temp_bill?.tab_display_name_1}(${tempBillData?.length})`}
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
                loading={isGetTempBillListFetching}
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
                    await GetTempBillListref();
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
      {tempBillData?.length > 0 ? (
        <Virtuoso
          style={{ height: "100%" }}
          data={tempBillData}
          components={MUIComponents}
          itemContent={(index) => {
            const x = tempBillData[index];
            const isSelected = selectedIndex === x.temp_bill_no;

            return (
              <ListItemButton
                selected={isSelected}
                onClick={() => {
                  props.handleonListClick(x);
                  setSelected(true);
                  setSelectedIndex(x.temp_bill_no);
                }}
                sx={{
                  borderRadius: 0,
                  px: 1,
                  py: 0.5,
                  m: 0,
                  width: "100%",
                  direction: "rtl",
                  "&.Mui-selected": {
                    backgroundColor: "var(--Highlighter-Hover-Active-Background)",
                  },
                }}
              >
                <ListItemContent>
                  <Typography sx={{ ...CSSTiltle1 }}>
                    {x.temp_bill_no}
                  </Typography>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      ) : isGetTempBillListLoading || isGetTempBillListFetching ? (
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

export default React.memo(Bms_temp_bill_list_seg);
Bms_temp_bill_list_seg.displayName = "Bms_temp_bill_list_seg";