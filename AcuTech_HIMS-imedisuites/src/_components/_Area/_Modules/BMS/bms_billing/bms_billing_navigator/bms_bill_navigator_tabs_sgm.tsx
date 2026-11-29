import * as React from "react";
import {
  Box,
  CircularProgress,
  IconButton,
  ListDivider,
  Stack,
  Tab,
  TabList,
  Tabs,
  tabClasses,
} from "@mui/joy";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Bms_bill_opd_nav_sgm from "./bms_bill_opd_nav_sgm";
import Bms_bill_ipd_nav_sgm from "./bms_bill_ipd_nav_sgm";
import Bms_bill_adv_book_nav_sgm from "./bms_bill_adv_book_nav_sgm";
import Bms_bill_req_nav_sgm from "./bms_bill_req_nav_sgm";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { IBillType, INavType } from "../Ibms_billing";
import Bms_bill_req_return_nav_sgm from "./bms_bill_req_return_nav_sgm";
import Bms_bill_opd_return_nav_sgm from "./bms_bill_opd_return_nav_sgm";
import { IOnClickBillingNavItem, IOnClickReqNavItem, IOnClickReqReturnNavItem, useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
interface IProps {
  onHandleClickReqReturnItem: (data: IOnClickReqReturnNavItem) => void;
  onClickBillingNavItem: (res: IOnClickBillingNavItem) => void;
  onClickReqNavItem: (res: IOnClickReqNavItem) => void;
  globalBillType: IBillType;
  onHandleChangeNavBillType: (data: IBillType) => void;
  navBillType: INavType | undefined;
  canViewOPD: boolean;
  canViewIPD: boolean;
  canViewOPDReturn: boolean;
  canViewCasualReturn: boolean;
  isRequisitionVisible: boolean;
  isReturnBill: boolean;
}
const Bms_bill_navigator_tabs_sgm = ({
  onHandleClickReqReturnItem,
  onClickBillingNavItem,
  onClickReqNavItem,
  ref,
  globalBillType,
  onHandleChangeNavBillType,
  navBillType,
  canViewOPD,
  canViewIPD,
  canViewOPDReturn,
  canViewCasualReturn,
  isRequisitionVisible,
  isReturnBill,
  ref2
}: IProps & {
  ref: React.RefObject<unknown>;
  ref2: React.RefObject<unknown>;
}) => {
  const navigatorStatus = useBillingNavigatorStore(state => state.navigatorStatus);
  const setNavigatorStatus = useBillingNavigatorStore(state => state.setNavigatorStatus);

  const { data: tabList, isLoading: isBillTypeLoading } = useQuery({

    queryKey: ["BILLING_BILL_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("BILLING_BILL_TYPE", true, 5, 1);
      return res?.data;
    },
  });

  const getDefaultBillType = React.useCallback(() => {
    if (canViewOPD) return "OPD";
    if (canViewIPD) return "IPD";
    if (isRequisitionVisible) return "REQUISITION";
    if (canViewOPDReturn) return "OPD_RETURN";
    return "";
  }, [canViewOPD, canViewIPD, canViewOPDReturn, canViewCasualReturn, isRequisitionVisible]);

  const [billType, setBillType] = React.useState(getDefaultBillType());
  const tabListRef = React.useRef<HTMLDivElement>(null);
  const [isTabOverflow, setIsTabOverflow] = React.useState(false);

  React.useImperativeHandle(ref2, () => ({
    selectTab: (billType: IBillType) => {
      setBillType(billType as "OPD");
      onHandleChangeNavBillType(billType);
    },
  }), []);

  React.useEffect(() => {

    const defaultType = getDefaultBillType();
    if (!billType && defaultType) {
      queueMicrotask(async () => {

        React.startTransition(() => {
          setBillType(defaultType);

        });
      })
    }
  }, [getDefaultBillType]);

  React.useEffect(() => {
    if (!globalBillType) return;
    if (billType === "OPD_RETURN" || billType === "REQUISITION" || billType === "REQUISITION_RETURN") return;
    if (billType !== globalBillType) {
      queueMicrotask(async () => {

        React.startTransition(() => {
          setBillType(globalBillType as any);
          onHandleChangeNavBillType(globalBillType);
        });
      })
    }
  }, [globalBillType]);

  React.useEffect(() => {
    if (tabListRef.current) {
      setIsTabOverflow(tabListRef.current.scrollWidth > tabListRef.current.clientWidth);
    }
  }, [tabList]);

  const scrollTabList = (scrollOffset: number) => {
    if (tabListRef.current) {
      tabListRef.current.scrollBy({ left: scrollOffset, behavior: "smooth" });
    }
  };

  const navBtnStyle: React.CSSProperties = {
    position: "absolute", top: "50%", transform: "translateY(-50%)", zIndex: 1,
    opacity: 0, pointerEvents: "none", transition: "opacity 0.2s ease",
    backgroundColor: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    borderRadius: "50%", width: 20, height: 20, minHeight: 20, minWidth: 20,
  };
  return (
    <Box>
      <Box sx={{
        position: "relative", display: "flex", alignItems: "center",
        "&:hover .nav-btn": navBtnStyle, "& .nav-btn": navBtnStyle,
      }}
        onMouseEnter={() => {
          if (tabListRef.current) {
            setIsTabOverflow(tabListRef.current.scrollWidth > tabListRef.current.clientWidth);
          }
        }}
      >
        {isTabOverflow && (
          <IconButton size="sm" sx={{ ...navBtnStyle, left: 0, opacity: 1, pointerEvents: "auto" }}
            onClick={() => scrollTabList(-300)}>
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
        )}
        <Box sx={{ position: "relative", flex: 1, overflow: "hidden" }}>
          <Tabs
            value={billType}
            onChange={(_e: any, value: any) => {
              queueMicrotask(async () => {

                React.startTransition(() => {
                  setBillType(value as "OPD" | "IPD" | "OPD_RETURN" | "REQUISITION");
                  if (value === "IPD") {
                    setNavigatorStatus({ count: 0, isError: false, isFetching: false, isLoading: false });
                  }
                  onHandleChangeNavBillType(value);

                });
              })

            }}
          >
            <TabList ref={tabListRef} size="sm" sx={{
              display: "flex", overflowX: "auto", overflowY: "hidden",
              scrollBehavior: "smooth", borderRadius: 'sm', scrollbarWidth: "none",
              "&::-webkit-scrollbar": { display: "none" }, p: 0.4,
              [`&& .${tabClasses.root}`]: {
                bgcolor: "transparent",
                "&:hover": { bgcolor: "transparent" },
                [`&.${tabClasses.selected}`]: {
                  color: "white", backgroundColor: "var(--Main-Header-Background)",
                  borderRadius: "sm", borderStyle: "none",
                },
              },
              "--Tabs-spacing": "0.3rem",
            }}>
              {tabList
                ?.filter((item: IQuickCode) => {
                  if (item.value === "OPD") return canViewOPD;
                  if (item.value === "IPD") return canViewIPD;
                  if (item.value === "OPD_RETURN") return canViewOPDReturn;
                  if (item.value === "REQUISITION") return isRequisitionVisible;
                  return true;
                })
                .map((item: IQuickCode) => (
                  <Tab key={item?.value} indicatorInset value={item?.value} sx={{
                    flex: "none", scrollSnapAlign: "start",
                    order: item.sequence_number, minHeight: "15px", maxHeight: "25px",
                  }}>
                    {item.description}
                  </Tab>
                ))}
            </TabList>
          </Tabs>
        </Box>
        {isTabOverflow && (
          <IconButton size="sm" sx={{ ...navBtnStyle, right: 0, opacity: 1, pointerEvents: "auto" }}
            onClick={() => scrollTabList(300)}>
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      <Box>
        {billType === "IPD" ? (
          <Bms_bill_ipd_nav_sgm ref={ref} onClickBillingNavItem={onClickBillingNavItem}></Bms_bill_ipd_nav_sgm>
        ) : billType === "OPD" ? (
          <Bms_bill_opd_nav_sgm ref={ref} onClickBillingNavItem={onClickBillingNavItem} />
        ) : billType === "OPD_RETURN" ? (
          <Bms_bill_opd_return_nav_sgm ref={ref} onClickBillingNavItem={onClickBillingNavItem} />
        ) : billType === "REQUISITION" ? (
          <Bms_bill_req_nav_sgm
            onClickReqNavItem={onClickReqNavItem} ref={ref} />
        ) : billType === "REQUISITION_RETURN" ? (
          <Bms_bill_req_return_nav_sgm onHandleClickReqReturnItem={onHandleClickReqReturnItem} ref={ref} />
        ) : billType === "Advanced Booking" ? (
          <Bms_bill_adv_book_nav_sgm />
        ) : null}
      </Box>
    </Box>
  );
};

export default React.memo(Bms_bill_navigator_tabs_sgm);
Bms_bill_navigator_tabs_sgm.displayName = "Bms_bill_navigator_tabs_seg";

