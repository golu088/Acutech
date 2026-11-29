import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { Box, ListDivider, Stack, Typography } from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import Bms_bill_navigator_tabs_sgm from "./bms_billing_navigator/bms_bill_navigator_tabs_sgm";
import { IBillType, INavType } from "./Ibms_billing";
import { useBillingNavigatorStore, Status, IOnClickBillingNavItem, IOnClickReqNavItem, IOnClickReqReturnNavItem } from "../bms_billing/context/BillingNavigatorZustand";

interface IProps {
  onHandleClickReqReturnItem: (data: IOnClickReqReturnNavItem) => void;
  onClickBillingNavItem: (res: IOnClickBillingNavItem) => void;
  onClickReqNavItem: (res: IOnClickReqNavItem) => void;
  billType: IBillType,
  onHandleChangeNavBillType: (data: IBillType) => void;
  navBillType: INavType | undefined;
  canViewOPD: boolean;
  canViewIPD: boolean;
  canViewOPDReturn: boolean;
  canViewCasualReturn: boolean;
  isRequisitionVisible: boolean;
  isReturnBill: boolean
}
const Bms_billing_navigator_sgm = ({
  onHandleClickReqReturnItem,
  onClickBillingNavItem,
  onClickReqNavItem,
  ref,
  billType,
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

  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });

  React.useEffect(() => {
    if (navigatorStatus.isLoading || navigatorStatus.isFetching) {
      setSegmentProperty({
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      });
    } else if (navigatorStatus.isError) {
      setSegmentProperty({
        navLabel: "Something Went Wrong",
        navFlag: "ERROR",
        forceKey: +new Date(),
      });
    } else {
      setSegmentProperty({
        navLabel: `Count : ${navigatorStatus.count}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      });
    }
  }, [navigatorStatus.isLoading, navigatorStatus.isFetching, navigatorStatus.isError, navigatorStatus.count]);

  return (
    <Stack
      sx={{
        flexDirection: "column",
        flexGrow: 1,
        height: "100%",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        sx={{
          borderTopLeftRadius: "sm",
          borderTopRightRadius: "sm",
          background: "#d0ecf4",
          px: 0.5,
          py: 0.45,
        }}
        about="Nav Header"
      >
        <Stack sx={{ flexDirection: "row", justifyContent: "space-between", margin: '5px' }}>

          <Typography level="title-sm" color="primary">
            Navigator
          </Typography>

          <AnimatePresence mode="wait">
            <Typography
              component={motion.p}
              initial="enter"
              animate="center"
              exit="exit"
              level="title-sm"
              key={segmentProperties.forceKey}
              variants={AV_FadeInOut}
              color={segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"}
            >
              {segmentProperties.navLabel}
            </Typography>
          </AnimatePresence>
        </Stack>
        <ListDivider inset="gutter"></ListDivider>
      </Box>
     
      <Bms_bill_navigator_tabs_sgm
        onClickBillingNavItem={onClickBillingNavItem}
        onClickReqNavItem={onClickReqNavItem}
        onHandleClickReqReturnItem={onHandleClickReqReturnItem}
        ref={ref}
        globalBillType={billType}
        onHandleChangeNavBillType={onHandleChangeNavBillType}
        navBillType={navBillType}
        canViewOPD={canViewOPD}
        canViewIPD={canViewIPD}
        canViewOPDReturn={canViewOPDReturn}
        canViewCasualReturn={canViewCasualReturn}
        isRequisitionVisible={isRequisitionVisible}
        isReturnBill={isReturnBill}
        ref2={ref2}
      ></Bms_bill_navigator_tabs_sgm>
    </Stack>
  );
};

export default React.memo(Bms_billing_navigator_sgm);
Bms_billing_navigator_sgm.displayName = "Bms_billing_navigator_sgm";





