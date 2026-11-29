'use client';
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Typography } from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { IUomMasterTabDetails } from "./Isym_unit_of_measurement_master_section";

export interface IUomMastrDefault {

}
const initValues: IUomMastrDefault = {

}
interface IProps {
    tab_uom_master_playground?: IUomMasterTabDetails | undefined;
}
const SYM_unit_of_measurement_master_playground_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const tab_uom_master_playground = props?.tab_uom_master_playground
    const columns = tab_uom_master_playground?.columns
    const [open, setOpen] = React.useState<boolean>(false);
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
    // const { data: UomData, isLoading: isUomLoading } = useQuery({
    //     queryKey: ["finalizebillListUomKey"],
    //     refetchOnWindowFocus: false,
    //     queryFn: async () => {
    //         return await GetUomEP("Item");
    //     },
    // });
    // console.log("UomData", UomData);
    const handleOnClose = async () => {
        setOpen(false)
    }
    const [showPreview, setShowPreview] = React.useState<boolean>(false)
    const [showAllPreview, setShowAllPreview] = React.useState<boolean>(false)
    const handleOnAllPreview = () => {
        setShowAllPreview(true)
        setShowPreview(false)
    }
    const handleOnPreview = () => {
        setShowPreview(true)
        setShowAllPreview(false)
    }
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={tab_uom_master_playground?.tab_display_name_1}>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                    {columns?.txt_from_uom?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <InputRF name="txt_from_uom"
                                label={columns?.txt_from_uom?.column_display_name_1}
                                title={`${columns?.txt_from_uom?.column_tool_tip}`}
                                endDecorator={
                                    <SelectRF name="ddl_uom"></SelectRF>
                                }></InputRF>
                        </Grid>
                    )}
                    {columns?.ddl_to_uom?.column_visibility && (
                        <Grid sm={3} xs={12} md={3}>
                            <SelectRF name="ddl_to_uom" label={columns?.ddl_to_uom?.column_display_name_1}
                                title={`${columns?.ddl_to_uom?.column_tool_tip}`}></SelectRF>
                        </Grid>
                    )}

                    <Grid sm={6} xs={12} md={6} sx={{ display: "flex", alignSelf: "flex-end", gap: 1 }}>
                        {columns?.btn_preview_all?.column_visibility && (
                            <Button onClick={handleOnAllPreview}>{columns?.btn_preview_all?.column_display_name_1}</Button>
                        )}
                        {columns?.btn_preview?.column_visibility && (
                            <Button onClick={handleOnPreview}>{columns?.btn_preview?.column_display_name_1}</Button>
                        )}
                    </Grid>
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
                                1 leter = 1000ml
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
                            <Typography sx={{
                                fontSize: {
                                    xs: "0.715rem",
                                    sm: "0.715rem",
                                },
                                fontWeight: "bold",
                            }}>
                                1 km= 1000m
                            </Typography>
                            <Typography sx={{
                                fontSize: {
                                    xs: "0.715rem",
                                    sm: "0.715rem",
                                },
                                fontWeight: "bold",
                            }}>
                                1km = 10000cm
                            </Typography>
                        </Grid>
                    )}
                </Grid>
            </LayoutSet1>

        </FormProvider>

    );
};

export default React.memo(SYM_unit_of_measurement_master_playground_segment);
SYM_unit_of_measurement_master_playground_segment.displayName = "SYM_unit_of_measurement_master_playground_segment"
