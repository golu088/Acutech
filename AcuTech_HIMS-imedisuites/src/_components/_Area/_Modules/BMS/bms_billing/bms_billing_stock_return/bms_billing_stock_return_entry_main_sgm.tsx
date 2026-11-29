"use client";

import React from "react";
import { Grid } from "@mui/joy";
import Bms_billing_stock_return_entry_sgm, { IStockReturnRef, IStockTypeBillType } from "./bms_billing_stock_return_entry_sgm";

interface IPros {
    bill_type: IStockTypeBillType;
    reference_number: string;
    isStockReturnMode: boolean;
}

const Bms_billing_stock_return_entry_main_sgm = ({ bill_type, reference_number,isStockReturnMode,ref }: IPros & {
  ref: React.RefObject<unknown>
}) => {
    return (
        <Grid container spacing={1}>
            <Grid xs={12} >
                <Bms_billing_stock_return_entry_sgm
                    bill_type={bill_type}
                    reference_number={reference_number}
                    isCasualReturn={false}
                    isStockReturnMode={isStockReturnMode}
                    ref={ref}
                />
            </Grid>
        </Grid>
    );
};

export default React.memo(
    Bms_billing_stock_return_entry_main_sgm
);

Bms_billing_stock_return_entry_main_sgm.displayName =
    "Bms_billing_stock_return_entry_main_sgm";