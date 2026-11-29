"use client";
import { Box, Button, Card, CardActions, CardContent, Grid, Option, Typography } from "@mui/joy";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import * as React from "react";
import ReactCardFlip from "react-card-flip";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { toast } from "react-toastify";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IServiceProviderFormTabDetails } from "./Iems_service_provider_appointment_setup_sec";
interface IProps {
    visit_name?: "Regular" | "Emergency" | "Revisit";
    p_mode: "Edit" | "Add";
    limit?: number;
    handleOnSum?: (data: JSON) => void;
    index?: number;
    isOnlineMaxCountValid?: boolean;
    isCounterMaxCountValid?: boolean;
    tab_ser_prov_common?: IServiceProviderFormTabDetails | undefined;
}
const initValues = {
    ddl_visit_type: 0,
    txt_limit: "",
    txt_validity: "",
    txt_advance: "",
    txt_fee: "",
    online_max: "",
    counter_max: ""
};
const Ems_serv_provi_online_tab_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<HTMLDivElement>;
    }
) => {
    const { visit_name, p_mode, limit, handleOnSum, index, isOnlineMaxCountValid, isCounterMaxCountValid, tab_ser_prov_common } = props;
    const columns = props?.tab_ser_prov_common?.columns;
    console.log("columns", columns);

    const [isFlipped, setIsFlipped] = React.useState(false);
    const [mode, setMode] = React.useState<"Edit" | "Add">(p_mode);
    const visittype = [
        { id: '1', value: 'Regular', label: 'Regular' },
        { id: '2', value: 'Revisit', label: 'Revisit' },
        { id: '3', value: 'Emergency', label: 'Emergency' },
    ]
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        setFocus,

        formState: { isValid: fromIsValid },
    } = formMethods;
    const handleAddClick = React.useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();
            setIsFlipped(!isFlipped);
        },
        [isFlipped]
    );
    const validateSlotVisitType = () => {
        let valid = true;
        const filledValues = getValues();

        if (filledValues.ddl_visit_type === 0) {
            valid = false;
            toast.error("Select Visit Type");
            return valid;
        }
        if (filledValues.txt_limit === undefined && Number(filledValues.txt_limit) <= 0) {
            valid = false;
            toast.error(" Limit should be greater than 0");
            return valid;
        }
        if (isOnlineMaxCountValid === false) {
            valid = false;
            toast.error(" Limit should not be greater than Online max");
            return valid;
        }
        if (isCounterMaxCountValid === false) {
            valid = false;
            toast.error(" Limit should not be greater than Counter max");
            return valid;
        }

        if (Number(filledValues.txt_limit) > 0) {
            if (Number(filledValues.txt_validity) == 0) {
                valid = false;
                toast.error(" Validity is required");
                return valid;
            }
        }
        if (filledValues.txt_fee === "") {
            valid = false;
            toast.error(" Fee is required");
            return valid;
        }
        return valid;
    };
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Card
                    sx={{ minHeight: 200, height: "100%", display: "flex", flexDirection: "column", p: 0.5 }} variant="outlined">
                    <CardContent sx={{ flexGrow: 1, minHeight: 200, height: "100%" }}>
                        <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
                            <Box className="CardFront">
                                {mode === "Edit" ? (
                                    <React.Fragment >
                                        {columns?.lbl_visit_name?.column_visibility && (
                                            <Typography startDecorator={<Typography level="title-sm" sx={{ fontSize: "bold", color: "chocolate" }}>{visit_name}:-</Typography>}
                                                endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold", color: "chocolate" }} >
                                                    {limit}</Typography>} ></Typography>
                                        )}
                                        {columns?.lbl_valid_days?.column_visibility && (
                                            <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>{columns?.lbl_valid_days?.column_display_name_1}</FormLabelAT>}
                                                endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }}>
                                                    15</Typography>} ></Typography>
                                        )}
                                        {columns?.lbl_advance_days?.column_visibility && (
                                            <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>{columns?.lbl_advance_days?.column_display_name_1}</FormLabelAT>}
                                                endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }}>
                                                    15</Typography>} ></Typography>
                                        )}
                                        {columns?.lbl_common_fees?.column_visibility && (
                                            <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>{columns?.lbl_common_fees?.column_display_name_1}</FormLabelAT>}
                                                endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }}>
                                                    ₹500</Typography>} ></Typography>
                                        )}
                                    </React.Fragment>
                                ) : (
                                    <CardActions

                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center'
                                        }}>
                                        {/* <Stack direction={"row"}> */}

                                        {columns?.btn_add?.column_visibility && (
                                            <Button
                                                color="primary"
                                                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                                                    handleAddClick(e);
                                                }}
                                            >
                                                <AddCircleIcon fontSize="small"></AddCircleIcon> {columns?.btn_add?.column_display_name_1}
                                            </Button>
                                        )}
                                        {/* </Stack> */}
                                    </CardActions>


                                )}
                            </Box>
                            <Grid container >
                                {columns?.ddl_visit_type?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <SelectRF
                                            label={columns?.ddl_visit_type?.column_display_name_1}
                                            variant="outlined"
                                            name="ddl_visit_type"
                                        >
                                            {visittype.map((item) => (
                                                <Option key={item.id} value={item.value}>
                                                    {item.label}
                                                </Option>
                                            ))}
                                        </SelectRF>
                                    </Grid>
                                )}
                                {columns?.txt_limit?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <InputRF name="txt_limit" label={columns?.txt_limit?.column_display_name_1} autoComplete="off"></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_validity?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <InputRF name="txt_validity" label={columns?.txt_validity?.column_display_name_1} autoComplete="off"></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_advance?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <InputRF name="txt_advance" label={columns?.txt_advance?.column_display_name_1} autoComplete="off"></InputRF>
                                    </Grid>
                                )}
                                {columns?.txt_fee?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <InputRF name="txt_fee" label={columns?.txt_fee?.column_display_name_1} autoComplete="off"></InputRF>
                                    </Grid>
                                )}
                            </Grid>
                        </ReactCardFlip>
                    </CardContent>
                    <CardActions
                        sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}
                    >
                        {columns?.btn_common_save?.column_visibility && (
                            <Button
                                sx={{ width: '90px', padding: "0px", margin: "0px" }} // add this line
                                onClick={(e) => {
                                    validateSlotVisitType();
                                    handleOnSum;
                                }}
                            >
                                {columns?.btn_common_save?.column_display_name_1}
                            </Button>
                        )}
                        {columns?.ddl_visit_type?.column_visibility && (
                            <Button
                                onClick={() => {
                                    setIsFlipped(!isFlipped);
                                }}
                            >
                                {isFlipped ? "Show Less" : "Show More"}
                            </Button>
                        )}
                    </CardActions>
                </Card>

            </FormProvider>
        </React.Fragment >

    )
}
export default React.memo(Ems_serv_provi_online_tab_sgm)
Ems_serv_provi_online_tab_sgm.displayName = 'Ems_serv_provi_online_tab_sgm'