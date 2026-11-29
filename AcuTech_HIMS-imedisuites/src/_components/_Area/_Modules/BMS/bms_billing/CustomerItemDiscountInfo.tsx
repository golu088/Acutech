import { IGetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { IItemDiscontResponse } from "./Ibms_billing";
import { Divider, Stack, Tooltip, Typography } from "@mui/joy";
import React from "react";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";

const CustomerItemDiscountInfo = ({
  customerItemDetails,
  tempItemDiscount,
  priceDetails,
  quantity,
}: {
  customerItemDetails: IGetCustomerItemDetailsEP | undefined;
  tempItemDiscount: IItemDiscontResponse | null | undefined;
  priceDetails: IGetBillingPriceListDetailsEP | undefined;
  quantity: number | null | undefined;
}) => {
  if (!customerItemDetails?.discount_allowed) return null;

  const unitPrice = Number(priceDetails?.price_amount ?? 0);
  const qty = (quantity && quantity > 0 )? Number(quantity ):1;

  console.log('CustomerItemDiscountInfo-qty-',qty );


  const discountList = tempItemDiscount?.discount_list ?? [];  

  const mouDiscount = discountList.find((d) => d.code === "MOU_DISC");

  let mouAmount = Number(mouDiscount?.discount_amount ?? 0);
  let mouPercent = Number(mouDiscount?.discount_percent ?? 0);

  if (mouAmount > 0 && mouPercent === 0 && unitPrice > 0) {
    mouPercent = (mouAmount / unitPrice) * 100;
  }

  if (mouPercent > 0 && mouAmount === 0 && unitPrice > 0) {
    mouAmount = (unitPrice * mouPercent) / 100;
  }

  const totalDiscount = discountList.reduce(
    (acc, d) => acc + Number(d.discount_amount ?? 0),
    0
  );

  const grossAmount = unitPrice * qty;

  const payable = Math.max(grossAmount - totalDiscount, 0);

  return (
   
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        width={"100%"}
        sx={{
          justifyContent: "flex-end",
          "& .MuiTypography-root": {
            fontSize: "11px",
          },
        }}
      >
          <Tooltip
              title={`MOU Discount (Per Unit)\n${mouPercent.toFixed(2)}% = ₹${mouAmount.toFixed(2)}`}
              arrow
              placement="bottom"
          >
              <Typography level="body-sm" sx={{ fontWeight: 600 }}>
                  Discount: {mouPercent.toFixed(2)}% | ₹{mouAmount.toFixed(2)}
              </Typography>
          </Tooltip>

          <Divider orientation="vertical" />

          
          {/* <Tooltip
              title={`Final Payable (Qty + All Discounts + Tax)`}
              arrow
              placement="bottom"
          > */}
              <Typography
                  level="body-sm"
                  sx={{ fontWeight: 600, color: "green" }}
              >
                  Payable: ₹{payable.toFixed(2)}
              </Typography>
          {/* </Tooltip> */}
      </Stack>
  );
};

export default React.memo(CustomerItemDiscountInfo);
CustomerItemDiscountInfo.displayName = "CustomerItemDiscountInfo";