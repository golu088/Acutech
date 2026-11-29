
//@ts-nocheck
//@ts-ignore
"use client";
import React from "react";
import { ICellRendererParams } from "ag-grid-community";
import { Input, FormLabel } from "@mui/joy";

const InputWithSelectRenderer = React.memo(
    (props: ICellRendererParams) => {
        const valueObj = props.value || {};

        const vData =
            typeof valueObj === "object" ? valueObj?.value ?? "" : valueObj ?? "";

        const unitValue =
            typeof valueObj === "object" ? valueObj?.unit ?? "Unit" : "Unit";
        console.log("Renderer value:", valueObj);
        return (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    height: "100%",
                }}
            >
                <Input
                    size="sm"
                    value={vData}
                    readOnly
                    sx={{
                        flex: 1,
                        height: "100%",
                        borderRadius: "1px",
                    }}
                />

                <FormLabel
                    sx={{
                        ml: 1,
                        whiteSpace: "nowrap",
                        fontSize: "11.5px",
                        color: "#181D1F",
                    }}
                >
                    {unitValue}
                </FormLabel>
            </div>
        );
    }
);

export default InputWithSelectRenderer;

InputWithSelectRenderer.displayName = "InputWithSelectRenderer";

