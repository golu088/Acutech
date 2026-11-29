import React from "react";
import {
    Sheet,
    Typography,
    CircularProgress,
    Divider,
    Stack,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { GetTooltipByBillLineIdEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";

interface ICreditMemoTooltipProps {
    billing_line_id: number;
    credit_memo_no: string;
    memo_qty: number;
    memo_amount: number;
    return_amount: number;
}

interface IProps {
    billingLineId: number;
}

const Bms_credit_memo_tool_tip_seg = ({ billingLineId }: IProps) => {
    const { data, isLoading } = useQuery<ICreditMemoTooltipProps[]>({
        queryKey: [
            "GetTooltipByBillLineIdEP",
            "TOOLTIP",
            billingLineId,
            "BILLING_CREDIT_MEMO_TOOLTIP",
        ],
        refetchOnWindowFocus: false,
        enabled: (billingLineId ?? 0) > 0,
        queryFn: async () => {
            const res = await GetTooltipByBillLineIdEP(
                billingLineId,
                "BILLING_CREDIT_MEMO_TOOLTIP",
                true,
                5,
                1
            );
            return res?.data;
        },
    });

    if (isLoading) {
        return (
            <Sheet
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 80,
                    width: 150,
                }}
            >
                <CircularProgress size="sm" />
            </Sheet>
        );
    }

    if (!data || data.length === 0) {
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
                minWidth: 200,
            }}
        >
            {data.map((item, idx) => (
                <React.Fragment key={idx}>
                    <Stack spacing={0.5} sx={{ p: 0.5 }}>
                        <Typography level="body-xs">
                            <b>Credit Memo No:</b> {item?.credit_memo_no}
                        </Typography>
                        <Typography level="body-xs">
                            <b>Memo Qty:</b> {item.memo_qty}
                        </Typography>
                        {/* <Typography level="body-xs">
                            <b>Memo Amount:</b> {item.memo_amount?.toFixed(2)}
                        </Typography>
                        <Typography level="body-xs">
                            <b>Return Amount:</b> {item.return_amount?.toFixed(2)}
                        </Typography> */}
                    </Stack>

                    {idx < data.length - 1 && (
                        <Divider sx={{ my: 0.5, bgcolor: "neutral.outlinedBorder" }} />
                    )}
                </React.Fragment>
            ))}
        </Sheet>
    );
};

export default Bms_credit_memo_tool_tip_seg;
