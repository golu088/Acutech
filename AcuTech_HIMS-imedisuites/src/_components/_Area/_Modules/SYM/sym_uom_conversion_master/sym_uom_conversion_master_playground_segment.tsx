'use client';
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Typography, Option } from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IUomConversionMasterTabDetails } from "./Isym_uom_conversion_master_sec";
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import { iconSize_15px } from "@acutech_appearance/iconSize";

type UOM = 'kg' | 'gm' | 'Lt.' | 'ml.' | "pound";
type UnitConversions = {
    [key in UOM]?: { [key in UOM]?: number };
};
type UOMAll = 'kg' | 'gm' | "mg" | 'Lt.' | "cl." | "dl." | "μg" | 'ml.' | "μl." | "pound";
type UnitConversionsAll = {
    [key in UOMAll]?: { [key in UOMAll]?: number };
};
export interface IUomMastrDefault {
    ddl_uom_group?: string
    txt_from_uom?: string | number | null | undefined;
    ddl_uom?: string
    ddl_to_uom?: string
}
const initValues: IUomMastrDefault = {
    ddl_uom_group: "",
    txt_from_uom: "",
    ddl_uom: "",
    ddl_to_uom: ""
}
interface IProps {
    tab_uom_conversion_master_playground?: IUomConversionMasterTabDetails | undefined;
}
const SYM_uom_conversion_master_playground_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_uom_conversion_master_playground = props?.tab_uom_conversion_master_playground
    const columns = tab_uom_conversion_master_playground?.columns
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const [stripe, setStripe] = React.useState("odd");
    // const watchFromUOM = watch("txt_from_uom")
    // const watchToUOM = watch("ddl_to_uom")
    // const watchUOM = watch("ddl_uom")
    const [showPreview, setShowPreview] = React.useState<boolean>(false)
    const [previewResult, setPreviewResult] = React.useState("");
    const [showAllPreview, setShowAllPreview] = React.useState<boolean>(false)
    const [conversions, setConversions] = React.useState<string[]>([]);
    const uom_group = [
        { id: "1", value: "Diagnostics Test" },
        { id: "1", value: "Drugs" },
        { id: "1", value: "Height" },
        { id: "1", value: "Item" },
        { id: "1", value: "Valuem" },
        { id: "1", value: "Weight" }
    ]
    const allUnitConversions: UnitConversionsAll = {
        "kg": {
            "kg": 1,
            "gm": 1000,
            "mg": 1000000,
            "μg": 1000000000,
            "pound": 2.205
        },
        "gm": {
            "kg": 0.001,
            "gm": 1,
            "mg": 1000,
            "μg": 1000000,
            "pound": 0.002
        },
        "Lt.": {
            "Lt.": 1,
            "ml.": 1000,
            "cl.": 100,
            "dl.": 10,
            "μl.": 1000000
        },
        "ml.": {
            "Lt.": 0.001,
            "ml.": 1,
            "cl.": 0.1,
            "dl.": 0.01,
            "μl.": 1000
        },
        "pound": {
            "kg": 0.453592,
            "gm": 453.6,
            "mg": 453592.37,
            "μg": 453592370,
            "pound": 1
        }
    }

    const handleOnAllPreview = () => {
        setValue("ddl_to_uom", "")
        setShowAllPreview(true)
        setShowPreview(false)
        const vValue = getValues()
        const ddl_uom = vValue?.ddl_uom as UOM | undefined
        const quantity = Number(vValue?.txt_from_uom)
        if (quantity && ddl_uom) {
            const unitConversions = allUnitConversions[ddl_uom];
            const newConversions: string[] = [];
            for (let targetUnit in unitConversions) {
                if (unitConversions.hasOwnProperty(targetUnit)) {
                    const conversionRate = unitConversions[targetUnit as UOMAll]
                    if (conversionRate) {
                        const convertedValue = quantity * conversionRate;
                        newConversions.push(`${quantity} ${ddl_uom} = ${convertedValue} ${targetUnit}`);
                    }

                }
            }

            setConversions(newConversions);
        }
    }
    const [preview, setPreview] = React.useState<IUomMastrDefault>({
        txt_from_uom: "",
        ddl_to_uom: "",
        ddl_uom: ""
    })
    const unitConversions: UnitConversions = {
        "kg": { "gm": 1000, "kg": 1, "pound": 2.205 },
        "gm": { "gm": 1, "kg": 0.001, "pound": 0.002 },
        "Lt.": { "Lt.": 1, "ml.": 1000, "pound": 1 },
        "ml.": { "ml.": 1, "Lt.": 0.001, "pound": 1 },
        "pound": { "kg": 0.453592, "gm": 453.6, "pound": 1 }
        // Add other unit conversions here as needed
    };



    // const handleOnPreview = () => {
    //     const vValue = getValues()
    //     setPreview({
    //         txt_from_uom: vValue?.txt_from_uom,
    //         ddl_to_uom: vValue?.ddl_to_uom,
    //         ddl_uom: vValue?.ddl_uom
    //     })
    //     const ddlUom = vValue?.ddl_uom as UOM | undefined;
    //     const toUom = vValue?.ddl_to_uom as UOM | undefined;
    //     const quantity = Number(vValue?.txt_from_uom);
    //     if (unitConversions && ddlUom && toUom && quantity) {
    //         const fromUnitConversions = unitConversions[ddlUom];
    //         if (fromUnitConversions && fromUnitConversions[toUom] !== undefined) {
    //             const convertedValue = quantity * fromUnitConversions[toUom];
    //             setPreviewResult(`${quantity} ${vValue?.ddl_uom} = ${convertedValue} ${vValue?.ddl_to_uom}`);
    //         } else {
    //             setPreviewResult("Conversion not possible for the selected units.");
    //         }
    //     } else {
    //         setPreviewResult("Please ensure all input fields are correctly selected.");
    //     }
    //     setShowPreview(true)
    //     setShowAllPreview(false)
    // }
    const handleOnPreview = () => {
        const vValue = getValues();
        setPreview({
            txt_from_uom: vValue?.txt_from_uom ?? "",
            ddl_to_uom: vValue?.ddl_to_uom,
            ddl_uom: vValue?.ddl_uom,
        });

        const ddlUom = vValue?.ddl_uom as UOM | undefined;
        const toUom = vValue?.ddl_to_uom as UOM | undefined;
        const quantity = Number(vValue?.txt_from_uom);

        if (unitConversions && ddlUom && toUom && quantity) {
            // Use optional chaining to check both the source unit and target unit conversions
            const convertedValue = unitConversions[ddlUom]?.[toUom];

            if (convertedValue !== undefined) {
                const finalValue = quantity * convertedValue;
                setPreviewResult(`${quantity} ${vValue?.ddl_uom} = ${finalValue} ${vValue?.ddl_to_uom}`);
            } else {
                setPreviewResult("Conversion not possible for the selected units.");
            }
        } else {
            setPreviewResult("Please ensure all input fields are correctly selected.");
        }

        setShowPreview(true);
        setShowAllPreview(false);
    };



    const { data: UomData, isLoading: isUomLoading } = useQuery({
        queryKey: ["conversionUomKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetUomEP("Weight");
        },
    });
    console.log("UomData", UomData);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_uom_conversion_master_playground?.tab_display_name_1}
                subtitle={tab_uom_conversion_master_playground?.tab_display_name_2}>
                <Grid container sx={{ ...containerSpacing2CSS }}>
                    {columns?.ddl_uom_group_preview?.column_visibility && (
                        <Grid sm={2.5} xs={12} md={2.5}>
                            <SelectRF name="ddl_uom_group" size='sm'
                                label={columns?.ddl_uom_group_preview?.column_display_name_1}
                                title={columns?.ddl_uom_group_preview?.column_tool_tip}>
                                {uom_group?.map((x, index) => (
                                    <Option key={index} value={x?.value}>{x?.value}</Option>
                                ))}
                            </SelectRF>
                        </Grid>
                    )}

                    {columns?.txt_from_uom?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_from_uom"
                                label={columns?.txt_from_uom?.column_display_name_1}
                                title={`${columns?.txt_from_uom?.column_tool_tip}`}
                                endDecorator={
                                    columns?.ddl_uom?.column_visibility && (
                                        <SelectRF name="ddl_uom"
                                            title={columns?.ddl_uom?.column_tool_tip}>
                                            {UomData?.data?.map((x: { uom_id: number, uom_display_name: string, uom_code: string }, index: number) => (
                                                <Option key={index} value={x?.uom_code}>{x?.uom_code}</Option>
                                            ))}
                                            <Option value="pound">pound</Option>
                                        </SelectRF>
                                    )

                                }></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_to_uom?.column_visibility && (
                        <Grid sm={2} xs={12} md={2}>
                            <SelectRF name="ddl_to_uom" label={columns?.ddl_to_uom?.column_display_name_1}
                                title={`${columns?.ddl_to_uom?.column_tool_tip}`}>
                                {UomData?.data?.map((x: { uom_id: number, uom_display_name: string, uom_code: string }, index: number) => (
                                    <Option key={index} value={x?.uom_code}>{x?.uom_display_name}</Option>
                                ))}
                                <Option value="pound">pound</Option>
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.btn_preview?.column_visibility && (
                        <><Grid sm={2} xs={6} md={2} sx={{ display: "flex", alignSelf: "flex-end" }}>
                            <Button onClick={handleOnPreview} sx={{ flex: "1 1 auto" }}
                                title={`${columns?.btn_preview?.column_tool_tip}`}
                                startDecorator={<ViewInArIcon sx={iconSize_15px} />}>
                                {columns?.btn_preview?.column_display_name_1}
                            </Button>
                        </Grid>
                            <Grid sm={2.5} xs={6} md={2.5} sx={{ display: "flex", alignSelf: "flex-end", whiteSpace: "nowrap" }}>
                                <Button onClick={handleOnAllPreview} sx={{ flex: "1 1 auto" }}
                                    startDecorator={<ViewInArIcon sx={iconSize_15px} />}
                                    title={`${columns?.btn_preview_all?.column_tool_tip}`}>
                                    {columns?.btn_preview_all?.column_display_name_1}
                                </Button>
                            </Grid></>
                    )}
                    {showPreview && (
                        <Grid>
                            <Typography
                                color="danger"
                                sx={{
                                    fontSize: {
                                        xs: "0.715rem",
                                        sm: "0.715rem",
                                    },
                                    fontWeight: "bold",
                                }}
                                lineHeight={1.3}>From UOM</Typography>
                            <Typography sx={{
                                fontSize: {
                                    xs: "0.715rem",
                                    sm: "0.715rem",
                                },
                                fontWeight: "bold",
                            }}>
                                {/* {preview?.txt_from_uom} {preview?.ddl_uom} = */}
                                {previewResult}
                            </Typography>
                        </Grid>
                    )}
                    {showAllPreview && (
                        <Grid>
                            <Typography
                                color="danger"
                                sx={{
                                    fontSize: {
                                        xs: "0.715rem",
                                        sm: "0.715rem",
                                    },
                                    fontWeight: "bold",
                                }}
                                lineHeight={1.3}>From UOM</Typography>
                            {/* <Typography sx={{
                                fontSize: {
                                    xs: "0.715rem",
                                    sm: "0.715rem",
                                },
                                fontWeight: "bold",
                            }}>
                                1 km= 1000m
                            </Typography> */}
                            <Typography sx={{
                                fontSize: {
                                    xs: "0.715rem",
                                    sm: "0.715rem",
                                },
                                fontWeight: "bold",
                            }}>
                                {/* <ul> */}
                                {conversions.map((conversion, index) => (
                                    <li key={index}>{conversion}</li>
                                ))}
                                {/* </ul> */}
                            </Typography>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>

        </FormProvider>

    );
};

export default React.memo(SYM_uom_conversion_master_playground_segment);
SYM_uom_conversion_master_playground_segment.displayName = "SYM_uom_conversion_master_playground_segment"
