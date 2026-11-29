import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { AutocompleteOption, Button, Dropdown, Grid, IconButton, List, ListItem, ListSubheader, Menu, MenuButton, MenuItem, Option } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { vsCheckDate } from "@acutech_utils/validationSchema";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { useMediaQuery } from "@mui/material";
import { GetDrugRoutesEP } from "@acutech_WEP_GLOBAL/EMR/EMR_MedicineWEB/EMR_MedicineWEB";
interface IProps {
    PrescriptionDetailList?: [],
    prescription_sheet?: [],
    ProgressDetailList?: [],
    ProgressSheetList?: []
}
const Emr_patient_prescription_sheet_form_details_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    type Itype = {
        item_name: string;
        item_id: number;
    };
    const formMethods = useForm({
        defaultValues: {
            prescription_sheet: [
                {
                    // department: { specialization_type_id: "0", specialization_id: "0" },
                    entry_date: "",
                    Remarks: "",
                    prescription_sheet_id: null,
                    item: { item_name: "", item_id: 0 },
                    squence: null,
                    dose_qty: null,
                    dose_qty_unit: 0,
                    time: "",
                    flag: false,
                },
            ],
        },
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,

        formState: { isValid: fromIsValid },
    } = formMethods;

    const {
        fields: prescription_sheet,
        prepend: preaaddprescription,
        append: addprescription,
        remove: removeprescription,
        update: updateprescription,
    } = useFieldArray({
        control,
        name: "prescription_sheet",
    });
    const {
        isLoading: israteLoading,
        error: rateError,
        data: rateList,
        isFetching: israteFetching,
    } = useQuery({
        queryKey: ["rate"],

        queryFn: async () => {
            return await GetUomEP("Item", 0);
        },
    });


    const {
        isLoading: isRouteLoading,
        error: RouteError,
        data: RouteList,
        isFetching: isRouteFetching,
    } = useQuery({
        queryKey: ["Route"],

        queryFn: async () => {
            return await GetDrugRoutesEP(true, 3, 5, 1);
        },
    });
    React.useEffect(() => {
        // reset()

        if (props?.PrescriptionDetailList && props?.PrescriptionDetailList?.length > 0) {
            props?.ProgressDetailList?.map((item: any, index: any) => {


                updateprescription(
                    index,

                    {

                        entry_date: new Date(item.entry_date).toISOString(),
                        Remarks: item.Remarks,

                        prescription_sheet_id: null,
                        squence: null,
                        item: { item_name: item.item_name, item_id: item.item_id },
                        dose_qty: item.dose_qty,
                        dose_qty_unit: item.dose_qty_unit,
                        time: new Date(Date.parse(`1970-01-01 ${item.time}`)).toISOString(),
                        // time: "",


                        flag: true,
                    }

                );
            }
            );

        } else {

            reset();
        }
    }, [props.ProgressDetailList]);

    React.useImperativeHandle(
        ref,
        () => ({
            getData: async () => {

                var param = null;

                await handleSubmit(


                    (param1: any) => {



                        param = {
                            ...param1,
                            ...{
                                // values,
                            },
                        };
                    },
                    (param: any) => {
                        toast.error(param[Object.keys(param)[0]].message);
                    }
                )();
                //  }

                return param;
            },
        }),
        [handleSubmit]
    );


    const AddProgress = () => {
        preaaddprescription({
            entry_date: "",
            Remarks: "",
            prescription_sheet_id: null,
            squence: null,
            item: { item_name: "", item_id: 0 },
            dose_qty: null,
            dose_qty_unit: 0,
            time: "",
            flag: false,
        },);
    };
    const CopyProgress = (current: any) => {

        const prescription_sheetAll = getValues("prescription_sheet");
        addprescription({
            entry_date: "",
            Remarks: prescription_sheetAll[current].Remarks,
            prescription_sheet_id: null,
            squence: null,
            item: prescription_sheetAll[current].item,
            dose_qty: prescription_sheetAll[current].dose_qty,
            dose_qty_unit: prescription_sheetAll[current].dose_qty_unit,
            time: "",

            flag: false,
        },);
    }


    const handleEdit = (current: any) => {
        const prescription_sheetAll = watch("prescription_sheet");

        prescription_sheet.length !== 1
            ? prescription_sheet.map(
                (item, index) => {
                    current !== index
                        ? updateprescription(
                            index,
                            {
                                entry_date: "",
                                Remarks: item.Remarks,
                                item: prescription_sheetAll[index].item,

                                prescription_sheet_id: item.prescription_sheet_id,
                                squence: null,
                                dose_qty: null,
                                dose_qty_unit: 0,
                                time: item.time,

                                flag: true,
                            }
                            // { AddConsult }
                        )
                        : updateprescription(index, {
                            entry_date: "",
                            Remarks: item.Remarks,
                            item: prescription_sheetAll[index].item,
                            prescription_sheet_id: item.prescription_sheet_id,
                            squence: null,
                            time: item.time,
                            dose_qty: null,
                            dose_qty_unit: 0,

                            flag: false,
                        });
                }

            )
            : props?.prescription_sheet?.map((item: any, index: any) => { });
    };
    const isXs = useMediaQuery("(max-width:575.98px)");
    const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
    const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
    const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
    const isXl = useMediaQuery("(min-width:1200px)");

    const width = isXs ? "98%" : isSm ? "100%" : isMd ? "90%" : isLg || isXl ? "75%" : "auto";


    var lvisibility = "hidden"
    var visibility = "visible"
    var display = "flow"
    var ldisplay = "none"
    if (width == "98%") {
        visibility = "hidden",
            lvisibility = "visible"
        display = "none"
        var ldisplay = "flex"

    }
    console.log("RouteList", RouteList)
    return (
        (<FormProvider {...formMethods}>
            <Grid xs={2} sm={2} md={0.5} justifyItems={"center"} display={ldisplay} justifyContent={"flex-end"}>
                <Button
                    size="sm"
                    onClick={AddProgress}
                    sx={{
                        fontSize: "12px",
                        marginLeft: "10px",
                        minHeight: "2vh",
                        //  maxHeight: "25px",
                    }}
                    color="primary"
                // startDecorator={<NewIcon sx={{ ...iconSize_15px }} />}
                >
                    New
                </Button>
            </Grid>
            {/* // <LayoutSet1 */}
            {/* sx={{
                    justifyItems: 'center',
                    paddingTop: '2px', paddingBottom: '0px',
                    paddingLeft: { xs: '2px', sm: '10px' },
                    paddingRight: { xs: '2px', sm: '10px' }
                }}
                title=""
                subtitle="Progress Details"  > */}
            <List size="sm" >
                <ListSubheader sx={{ display: display, justifyContent: "space-between", }}  >

                    <Grid container spacing={0.5} sx={{ fontSize: "small", fontWeight: "bold" }}  >
                        <Grid xs={1} sm={1} md={0.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"} ><FormLabelAT sx={{ visibility: "false" }}>Seq#</FormLabelAT></Grid>
                        <Grid xs={2} sm={2} md={3} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Drug</Grid>
                        <Grid xs={1.5} sm={2} md={1} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Route</Grid>
                        <Grid xs={1.5} sm={2} md={1} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Dose</Grid>
                        <Grid xs={1.5} sm={2} md={2} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Date</Grid>
                        <Grid xs={1.5} sm={2} md={2} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Time</Grid>
                        <Grid xs={11} sm={2} md={1.5} sx={{ visibility: visibility }} justifyItems={"center"} display={"grid"}>Remarks</Grid>

                        <Grid xs={1} sm={2} md={1} sx={{ paddingBottom: "2px" }} justifyItems={"center"} display={"grid"}>
                            <Button
                                size="sm"
                                onClick={AddProgress}
                                sx={{
                                    fontSize: "12px",
                                    marginLeft: "10px",
                                    minHeight: "3vh",
                                    maxHeight: "25px",
                                }}
                                color="primary"
                            // startDecorator={<NewIcon sx={{ ...iconSize_15px }} />}
                            >
                                New
                            </Button>
                        </Grid>
                    </Grid>


                </ListSubheader>


                <List sx={{
                    width: '100%',
                    //maxWidth: 560,
                    //bgcolor: 'background.paper',
                    position: 'relative',
                    overflow: 'auto',
                    maxHeight: 500,
                    // paddingTop: "10"

                    // '& ul': { padding: 0 },
                }}>

                    {prescription_sheet.map((item, index) => (
                        <ListItem key={item.id} sx={{
                            display: "flow", justifyContent: "space-between",

                            ...(props?.ProgressSheetList !== null ? { disabled: true } : "")
                        }}


                        >


                            <Grid container spacing={0.5}  >
                                <Grid xs={12} sm={1} md={0.5}  >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}
                                    >Seq #</FormLabelAT>
                                    <InputRF name={`prescription_sheet.${index}.squence`} label=""></InputRF></Grid>
                                <Grid xs={12} sm={2} md={3} sx={{}} >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}>Drug</FormLabelAT>
                                    <AutoCompleteRF<Itype>
                                        name={`prescription_sheet.${index}.item`}
                                        label=""
                                        optionList={[]}
                                        disabled={item.flag}
                                        apiFn={() => {

                                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/EMR/emr_investigation/GetItemsAgainstDepartment?department_code=${"pathology"}&status=${"true"}`;
                                        }}
                                        getOptionLabel={(option: Itype) =>
                                            `${option.item_name}`
                                        }
                                        isOptionEqualToValue={(
                                            option: Itype,
                                            value: Itype
                                        ) => option.item_name === value.item_name}
                                        renderOption={(
                                            propss: any,
                                            option: Itype
                                        ) => (
                                            <AutocompleteOption
                                                {...propss}
                                                key={option.item_id}
                                            >
                                                {option.item_name}
                                            </AutocompleteOption>
                                        )}
                                        defaultValue={null}
                                    ></AutoCompleteRF>
                                </Grid>
                                <Grid xs={12} sm={2} md={1}  >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }} aria-hidden={true}>Route</FormLabelAT>
                                    <SelectRF
                                        name={`prescription_sheet.${index}.durge_route`}
                                        label=""
                                    // disabled={true}

                                    // borderStyle={"unset"}


                                    //sx={{ width: "120px" }}
                                    >

                                        {!isRouteLoading &&
                                            (RouteList != undefined ||
                                                RouteList != null)
                                            ? RouteList?.data?.map(
                                                (data: any) => (
                                                    <Option key={data.drug_route_id} value={data.drug_route_id} >{data.drug_route_code} </Option>
                                                )
                                            )
                                            : null}
                                    </SelectRF>
                                </Grid>

                                <Grid xs={12} sm={2} md={1.5}  >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }}>Dose</FormLabelAT>
                                    <InputRF
                                        //control={{}}
                                        disabled={item.flag}
                                        name={`prescription_sheet.${index}.dose_qty`}
                                        label=""
                                        //disabled={true}
                                        sx={{ paddingRight: "unset", "...MuiSelect-sizeSm joy-1fqu2yk-JoySelect-root": { Style: "border: unset" } }}


                                        //  sx={{ width: "80px" }}
                                        endDecorator={

                                            <SelectRF
                                                name={`prescription_sheet.${index}.dose_qty_unit`}
                                                label=""
                                            // disabled={true}

                                            // borderStyle={"unset"}


                                            //sx={{ width: "120px" }}
                                            >

                                                {!israteLoading &&
                                                    (rateList != undefined ||
                                                        rateList != null)
                                                    ? rateList?.data?.map(
                                                        (data: any) => (
                                                            <Option key={data.uom_id} value={data.uom_id} >{data.uom_code} </Option>
                                                        )
                                                    )
                                                    : null}
                                            </SelectRF>



                                        }
                                    ></InputRF></Grid>
                                <Grid xs={12} sm={2} md={1.8} sx={{}} >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }}>Date</FormLabelAT>
                                    <DatePickerRF
                                        sx={{
                                            width: '100%'

                                        }}
                                        rules={{ ...vsCheckDate("entry_date") }}

                                        formControlSx={{ width: "100%" }}

                                        name={`prescription_sheet.${index}.entry_date`}

                                        disabled={item.flag}
                                    // onClose={()=>  handeldate()

                                    ></DatePickerRF>
                                </Grid>
                                <Grid xs={12} sm={2} md={1.5}  >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }}>Time</FormLabelAT>    <TimePickerRF
                                        sx={{
                                            width: '100%'

                                        }}
                                        formControlSx={{ width: "100%" }}

                                        name={`prescription_sheet.${index}.time`}
                                        label=""
                                        disabled={item.flag}

                                    ></TimePickerRF></Grid>
                                <Grid xs={11} sm={2} md={2.4} sx={{ ":disabled": "true" }}   >
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }}>Remarks</FormLabelAT>
                                    <TextAreaRF sx={{
                                        width: '100%',
                                        height: "25px"
                                        //minHeight:"25px"

                                    }} style={{ minHeight: "25px" }} name={`prescription_sheet.${index}.Remarks`} label="" disabled={item.flag} ></TextAreaRF></Grid>

                                <Grid xs={1} sm={1} md={0.3}>
                                    <FormLabelAT sx={{ visibility: lvisibility, display: ldisplay }}>{"   ."}</FormLabelAT>
                                    <Dropdown>
                                        <MenuButton
                                            size="sm"
                                            slots={{
                                                root: IconButton,
                                            }}
                                            slotProps={{
                                                root: {
                                                    variant: "plain",
                                                    color: "neutral",
                                                    sx: { "--IconButton-size": "1.5rem" },
                                                },
                                            }}
                                        >
                                            <MoreVertIcon sx={{ ...iconSize_15px }} />
                                        </MenuButton>
                                        <Menu
                                            size="sm"
                                            sx={{
                                                zIndex: "11111",
                                            }}
                                        >
                                            <MenuItem
                                                onClick={() => handleEdit(index)}
                                            >
                                                Edit
                                            </MenuItem>
                                            <MenuItem
                                                onClick={() => CopyProgress(index)}
                                            >
                                                Copy
                                            </MenuItem>
                                            <MenuItem

                                                onClick={() => removeprescription(1)}
                                            >
                                                Remove
                                            </MenuItem>
                                        </Menu>
                                    </Dropdown>
                                </Grid>


                            </Grid>
                        </ListItem>

                    ))}
                </List>

            </List>
            {/* </LayoutSet1> */}
        </FormProvider>)
    );


}
export default React.memo(Emr_patient_prescription_sheet_form_details_segment);
Emr_patient_prescription_sheet_form_details_segment.displayName =
    "Emr_patient_prescription_sheet_form_details_segment";
