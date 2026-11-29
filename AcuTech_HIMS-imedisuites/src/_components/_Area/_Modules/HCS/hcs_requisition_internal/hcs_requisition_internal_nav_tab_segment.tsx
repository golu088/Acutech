import * as React from "react";
import {
  Box,
  IconButton,
  Stack,
  Tab,
  TabList,
  Tabs,
  tabClasses,
} from "@mui/joy";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SxProps } from "@mui/joy/styles/types";
import { IPatientReqDetailsTabDetails } from "./Ihcs_requisition_internal_section";

// const tabList = [
//   {
//     tab_name: "IPD Req",
//     sequence: 0,
//   },
//   {
//     tab_name: "OPD Req",
//     sequence: 1,
//   },
//   {
//     tab_name: "Store Req",
//     sequence: 2,
//   },
//   {
//     tab_name: "Med Rtn",
//     sequence: 3,
//   },
// ];
interface IProps {
  tabValue: (tabValue: string) => void;
  lbl_tab_list?: IPatientReqDetailsTabDetails | undefined;
  tabdefalut?: string;
}
interface TabItem {
  tab_name: string;
  sequence: number;
  code: string;
}
const Hcs_requisition_internal_nav_tab_segment = (props: IProps) => {
  const [billType, setBillType] = React.useState("Med Rtn");

  const pLink = {
    textAlign: "left",
    backgroundColor: "transparent",
    margin: 0,
    padding: 0,
    border: "none",
    cursor: "pointer",
    userSelect: "none",
  };

  const tabViewNav: SxProps = {
    background: "#ffffff",
    color: " #06b6d4",
    //width: "1rem",
    boxShadow:
      "0 3px 1px -2px rgba(0, 0, 0, 0.2), 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12)",
    borderRadius: 0,
    ...pLink,
    minWidth: "20px",
    width: "20px",
  };

  const tabSx = {
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    scrollbarWidth: "none",
    overscrollBehavior: "contain auto",
    position: "relative",
    width: "100%",
  };

  // console.log("formData", formData);

  const ref = React.useRef<HTMLDivElement>(null);

  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false
  );

  React.useEffect(() => {
    const vIsTabOverflow =
      ref.current && ref.current.offsetWidth < ref.current.scrollWidth;
    setIsTabOverflow(vIsTabOverflow);
  }, [ref.current]);

  const tabList: any = React.useMemo(() => {
    const fValue =
      props?.lbl_tab_list?.columns?.lbl_tab_list?.column_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [props?.lbl_tab_list?.columns?.lbl_tab_list?.column_filter_values]);

  React.useEffect(() => {
    const selectedTab = tabList.find(
      (tab: { code: string | number | null }) => tab.code === props?.tabdefalut
    );
    if (selectedTab) {
      setBillType(selectedTab.tab_name);
    }
  }, [props?.tabdefalut]);

  console.log("gettooglelist121", tabList);

  return (
    <Box>
      <Stack
        sx={{
          flexDirection: "row",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        {isTabOverflow && (
          <IconButton
            size="sm"
            sx={{
              left: "0",
              ...tabViewNav,
              padding: 0,
            }}
            onClick={() => {
              if (ref.current) {
                ref.current.scrollLeft -= 300;
              }
            }}
          >
            <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
          </IconButton>
        )}

        <Tabs
          value={billType}
          onChange={(event, value) => {
            setBillType(value as string);
            // props.tabValue(value as string);
            debugger;
            const selectedTab = tabList.find(
              (tab: { tab_name: string | number | null }) =>
                tab.tab_name === value
            );
            console.log("selectedTab", selectedTab);

            if (selectedTab) {
              props.tabValue(selectedTab.code);
            }
          }}
          sx={{ ...tabSx, display: "flex", justifyContent: "space-between" }}
          slotProps={{ root: { ref: ref } }}
        >
          <TabList
            size="sm"
            tabFlex={1}
            sx={{
              // fontSize: "14px",
              tabSize: "15px",
              display: "flex",
              p: 0.4,
              justifyContent: "center",
              [`&& .${tabClasses.root}`]: {
                bgcolor: "transparent",
                "&:hover": {
                  bgcolor: "transparent",
                },
                [`&.${tabClasses.selected}`]: {
                  color: "white",
                  backgroundColor: "var(--Main-Header-Background)",
                  borderRadius: "sm",
                  borderStyle: "none",
                },
              },
              "--Tabs-spacing": "0.55rem",
              "--Tabs-size": "10px",
            }}
          >
            {tabList?.map((item: TabItem, index: number) => (
              <Tab
                key={index}
                indicatorInset
                value={item.tab_name}
                sx={{
                  flex: "none",
                  scrollSnapAlign: "start",
                  order: item.sequence,
                  minHeight: "15px",
                  maxHeight: "25px",
                  fontSize: "11px",
                }}
              >
                {item.tab_name}
              </Tab>
            ))}
          </TabList>
        </Tabs>

        {isTabOverflow && (
          <IconButton
            size="sm"
            sx={{
              right: "0",
              ...tabViewNav,
            }}
            onClick={() => {
              if (ref.current) {
                ref.current.scrollLeft += 300;
              }
            }}
          >
            <ChevronRightIcon fontSize="small"></ChevronRightIcon>
          </IconButton>
        )}
      </Stack>
    </Box>
  );
};
export default React.memo(Hcs_requisition_internal_nav_tab_segment);
Hcs_requisition_internal_nav_tab_segment.displayName =
  "Hcs_requisition_internal_nav_tab_segment";
