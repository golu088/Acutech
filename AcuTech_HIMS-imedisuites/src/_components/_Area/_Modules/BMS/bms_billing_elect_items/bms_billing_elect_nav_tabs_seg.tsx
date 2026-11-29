import * as React from "react";
import {
  Box, IconButton, Stack,
  Tab,
  TabList, Tabs, tabClasses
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
    tab_name: "Casualty",
    sequence: 2,
  },
];
interface Iprops {
  tabValue: (tabValue: string) => void;
  urlId: {
    temp_bill_no: string;
    bill_type: string;
  }
}
const Bms_billing_elect_nav_tabs_sgm = ({ tabValue, urlId }: Iprops) => {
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
    let bill_type = '';

    if (urlId?.bill_type === 'CAT120') {
      bill_type = 'IPD';
    } else if (urlId?.bill_type === 'CAT130') {
      bill_type = 'OPD';
    } else if (urlId?.bill_type === 'CAT190') {
      bill_type = 'Casualty';
    }
    if (bill_type) {
      setBillType(bill_type)

    } else {
      setBillType('OPD')
    }



  }, [urlId])

  React.useEffect(() => {
    const vIsTabOverflow =
      ref.current && ref.current.offsetWidth < ref.current.scrollWidth;

    console.log("vIsTabOverflow-", vIsTabOverflow);

    setIsTabOverflow(vIsTabOverflow);
  }, [ref.current]);
  React.useEffect(() => {
    if (billType !== '') {
      tabValue(billType)
    }

  }, [billType])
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
          }}
          sx={{ ...tabSx, display: "flex", justifyContent: "space-between" }}
          slotProps={{ root: { ref: ref } }}
        >
          <TabList
            size="sm"
            tabFlex={1}
            sx={{
              //fontSize: '14px',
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
            }}
          >
            {tabList?.map((item, index) => (
              <Tab
                key={item.sequence}
                indicatorInset
                value={item.tab_name}
                sx={{
                  flex: "none",
                  scrollSnapAlign: "start",
                  order: item.sequence,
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
export default React.memo(Bms_billing_elect_nav_tabs_sgm);
Bms_billing_elect_nav_tabs_sgm.displayName = "Bms_billing_elect_nav_tabs_sgm";
