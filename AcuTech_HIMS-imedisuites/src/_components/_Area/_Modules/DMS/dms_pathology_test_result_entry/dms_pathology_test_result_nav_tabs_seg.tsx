import * as React from "react";
import {
  Box,
  Button,
  Chip,
  IconButton,
  ListDivider,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Typography,
  tabClasses,
} from "@mui/joy";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SxProps } from "@mui/joy/styles/types";

const tabList = [
  {
    tab_name: "OPD",
    sequence: 0,
  },
  {
    tab_name: "IPD",
    sequence: 1,
  },
  {
    tab_name: "Casulity",
    sequence: 2,
  },
  {
    tab_name: "Equipment",
    sequence: 3,
  },
];
interface IProps {
  tabValueCallback: (tabValue: string) => void;
}
const Dms_pathology_test_result_nav_tab_seg = (props: IProps) => {
  const [billType, setBillType] = React.useState("OPD");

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

  const ref = React.useRef<HTMLDivElement>(null);

  const [isTabOverflow, setIsTabOverflow] = React.useState<boolean | null>(
    false
  );

  React.useEffect(() => {
    const vIsTabOverflow =
      ref.current && ref.current.offsetWidth < ref.current.scrollWidth;

    console.log("vIsTabOverflow-", vIsTabOverflow);

    setIsTabOverflow(vIsTabOverflow);
  }, [ref.current]);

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
            props.tabValueCallback(value as string);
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
            {tabList?.map((item, index) => (
              <Tab
                key={item?.sequence}
                indicatorInset
                value={item.tab_name}
                sx={{
                  flex: "none",
                  scrollSnapAlign: "start",
                  order: item.sequence,
                  minHeight: "15px",
                  maxHeight: "25px",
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
export default React.memo(Dms_pathology_test_result_nav_tab_seg);
Dms_pathology_test_result_nav_tab_seg.displayName =
  "Dms_pathology_test_result_nav_tab_seg";
