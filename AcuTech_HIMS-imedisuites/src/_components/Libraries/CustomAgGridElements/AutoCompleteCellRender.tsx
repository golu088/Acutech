//@ts-nocheck
//@ts-ignore
'use client';
import React, { Children, useMemo } from "react";
import { ICellRendererParams, ICellRendererComp } from "ag-grid-community";
import { Box, Typography } from "@mui/joy";

const AutoCompleteCellRender = (props: ICellRendererParams) => {

    let selectlable = props?.colDef?.cellRendererParams?.placeholder;
    const param = props?.colDef?.cellRendererParams;

    if (props?.colDef?.cellEditorParams?.children && props?.colDef?.cellEditorParams?.children.length > 0) {


        if (props?.data[props?.default_value] && props?.data[props?.default_value][param.valueSelector]) {
            const value = props?.colDef?.cellEditorParams?.children?.find((x) => x[param.valueSelector] === props?.data[props?.default_value][param?.valueSelector]);
            selectlable = value && value[param?.labelSelector];
        }
    }

    // if (!selectlable || selectlable === "" && props?.colDef.cellRendererParams?.child_option) {

    //     const childOptionSeletor =
    //         props?.colDef.cellRendererParams?.child_option;



    //     if (childOptionSeletor && childOptionSeletor !== "" && props?.data && props?.data[childOptionSeletor]) {
    //         const child = props?.data[childOptionSeletor] ?? [];

    //         const value = child?.find((x) => x[param.valueSelector] === props?.data[props?.default_value][param?.valueSelector]);
    //         console.log("childOptionSeletorauto", param?.labelSelector, '--', value);
    //         if (value && param?.labelSelector !== "") {
    //             selectlable = value && value[param?.labelSelector];
    //         }
    //     }

    if (!selectlable || selectlable === "") {
        const childOptionSeletor = props?.colDef.cellRendererParams?.child_option;

        if (
            childOptionSeletor &&
            childOptionSeletor !== "" &&
            props?.data &&
            props?.data[childOptionSeletor]
        ) {
            const child = props?.data[childOptionSeletor] ?? [];

            const defaultData = props?.data[props?.default_value];
            const defaultValue = defaultData ? defaultData[param?.valueSelector] : null;

            const value = child?.find((x) => x[param.valueSelector] === defaultValue);

            console.log("childOptionSeletorauto", param?.labelSelector, '--', value);

            if (value && param?.labelSelector !== "") {
                selectlable = value[param?.labelSelector];
            }

        }
    }

    return (
        <React.Fragment>
            <Typography variant="outlined" sx={{
                display: "flex", alignItems: "center", height: "100%",
                borderRadius: '4px', borderColor: '#b3b3b3 ', width: '100%'
            }} component="span"
                fontSize={13}>
                {selectlable}
            </Typography>

        </React.Fragment>
    );
};

export default AutoCompleteCellRender;
AutoCompleteCellRender.displayName = "AutoCompleteCellRender";
