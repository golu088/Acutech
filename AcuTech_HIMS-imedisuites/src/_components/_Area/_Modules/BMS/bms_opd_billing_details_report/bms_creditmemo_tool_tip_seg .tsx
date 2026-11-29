import React from "react";
import { Sheet, Typography, Divider, Stack } from "@mui/joy";

interface ICreditMemoDetail {
    billing_header_id: number;
    billing_number: string;
    billing_date: string;
    credit_memo_amount: number;
}

interface IProps {
    creditMemoDetails: ICreditMemoDetail[];
}

const Bms_creditmemo_tool_tip_seg = ({ creditMemoDetails }: IProps) => {
    if (!creditMemoDetails || creditMemoDetails.length === 0) {
        return (
            <Typography level="body-xs" sx={{ color: "white" }}>
                No Data
            </Typography>
        );
    }

    return (
        <Sheet
            variant="outlined"
            sx={{
                p: 1,
                borderRadius: "sm",
                bgcolor: "background.level1",
                minWidth: 220,
            }}
        >
            {creditMemoDetails.map((item, idx) => (
                <React.Fragment key={item.billing_header_id ?? idx}>
                    <Stack spacing={0.5} sx={{ p: 0.5 }}>
                        <Typography level="body-xs">
                            <b>Credit Memo No:</b> {item?.billing_number}
                        </Typography>
                        <Typography level="body-xs">
                            <b>Credit Memo Date:</b> {item?.billing_date}
                        </Typography>
                        <Typography level="body-xs">
                            <b>Credit Memo Amount:</b>{" "}
                            {item?.credit_memo_amount?.toFixed(2)}
                        </Typography>
                    </Stack>

                    {idx < creditMemoDetails.length - 1 && (
                        <Divider sx={{ my: 0.5, bgcolor: "neutral.outlinedBorder" }} />
                    )}
                </React.Fragment>
            ))}
        </Sheet>
    );
};

export default Bms_creditmemo_tool_tip_seg;