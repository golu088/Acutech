"use client";
import * as React from "react";
import { Tooltip, Typography } from "@mui/joy";
import { CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";

interface AgGridCellRenderTwoLineProps {
    titleValue?: React.ReactNode;
    subtitleValue?: React.ReactNode;
    titleTooltip?: string;
    subtitleTooltip?: string;
}



const AgGridCellRenderTwoLine = ({
    titleValue,
    subtitleValue,
    titleTooltip = "",
    subtitleTooltip = "",
}: AgGridCellRenderTwoLineProps) => {
    return (
        <div
            className="ag-two-cell-container"
        >
            <Tooltip arrow title={titleTooltip}>
                <Typography color="primary" sx={{ ...CSSTiltle1, pt: ".065rem", fontWeight: 600, color: 'var(--Primary-Font-Color)', userSelect: "all" }}>{titleValue}</Typography>
            </Tooltip>

            {!!subtitleValue && (
                <div style={{ display: "flex", flexDirection: "row" }}>
                    <Tooltip arrow title={subtitleTooltip}>
                        <Typography sx={{ ...CSSSubTiltle1, userSelect: "all" }}>{subtitleValue}</Typography>
                    </Tooltip>
                </div>
            )}
        </div>
    );
};

AgGridCellRenderTwoLine.displayName = "AgGridCellRenderTwoLine";

export default AgGridCellRenderTwoLine;