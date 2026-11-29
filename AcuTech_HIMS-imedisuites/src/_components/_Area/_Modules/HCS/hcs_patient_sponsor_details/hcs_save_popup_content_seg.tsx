"use client"
import { iconSize_15px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { Box, Button, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/joy";
import { CellValueChangedEvent, ColDef, SelectionChangedEvent } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import CloseIcon from '@mui/icons-material/Close';
import UpdateIcon from '@mui/icons-material/Update';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';
import SearchIcon from '@mui/icons-material/Search';
import * as React from "react";
import { IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { FormProvider, UseFormReturn } from "react-hook-form";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import Fds_patient_discharged_details_segment from "@acutech_modules/FDS/fds_templates/fds_patient_discharged_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";

interface IDefault {
    txt_search_key: string
    ddl_sortby_id: number
    tgl_btn_filter: string
}

interface IProps {
    columns: IPatientDetailsTabDetails["columns"] | undefined;
    formMethods: UseFormReturn<IDefault>;
    gridRef: React.RefObject<AgGridReact | null>;
    rowData: any[];
    columnDefs: ColDef[];
    gridStyle: { height: string; width: string };
    isDataFetching: boolean;
    handleOnSearch: () => void;
    handleOnClearClick: () => void;
    handleOnChangeValue: (event: SelectionChangedEvent | CellValueChangedEvent) => void;
    vTotalBillAmount: number;
    vPrevPrice: number;
    vNewPrice: number;
    sectionProperty: { isNewLoading: boolean; isSavingLoading: boolean };
    HandleOnSave: () => void;
    HandleOnUpdate: () => void;
    onHandlePopupClose: (refresh?: string | undefined) => void;
    patientDetailentry?: IPatientTemplateRes1 | null;
}

const Hcs_save_popup_content_seg = ({
    columns,
    formMethods,
    gridRef,
    rowData,
    columnDefs,
    gridStyle,
    isDataFetching,
    handleOnSearch,
    handleOnClearClick,
    handleOnChangeValue,
    vTotalBillAmount,
    vPrevPrice,
    vNewPrice,
    sectionProperty,
    HandleOnSave,
    HandleOnUpdate,
    onHandlePopupClose,
    patientDetailentry
}: IProps) => {

    const [patientsdetail, setPatientsDetail] = React.useState<
        IPatientAdmissionBillingDetails | IPatientTemplateRes1
    >({} as IPatientAdmissionBillingDetails | IPatientTemplateRes1);
    const handleGetpatientDetail = React.useCallback(
        async (vPatientData: IPatientAdmissionBillingDetails | IPatientTemplateRes1) => {
            await setPatientsDetail(vPatientData);
        },
        [patientsdetail]
    );
    return (
        <LayoutSet1
            title={"Billing"}
            subtitle={" Would you like to update the price of billed items?"}
            sx={{
                borderRadius: "16px",
                margin: 0,
                boxShadow: "none",
                borderColor: "divider",
            }}
        >
            <form
                onSubmit={(event: React.FormEvent<HTMLFormElement>) => {
                    event.preventDefault();
                    onHandlePopupClose();
                }}
            >
                <FormProvider {...formMethods}>
                    <Grid container sx={containerSpacing2CSS}>
                        <Grid sm={12} xs={12}>
                            <LayoutSet2
                                sx={{ height: "unset", margin: "unset" }}
                                expanded={Number(patientDetailentry?.patient_id) > 0 ? false : true}
                                title={
                                    Number(patientDetailentry?.patient_id) > 0
                                        ? patientsdetail?.patient_name
                                        : "Patients Detail"
                                }
                                subtitle={
                                    <>
                                        {(patientDetailentry?.ip_number === null) && (
                                            <>
                                                {patientDetailentry?.admission_number && (
                                                    <React.Fragment>
                                                        <Tooltip arrow title={"Admission Number"}>
                                                            <span style={{ fontWeight: "bold" }}>{patientDetailentry?.admission_number}</span>
                                                        </Tooltip>
                                                        {" "}
                                                        ( <Tooltip arrow title={"Admission Date"}>
                                                            <span style={{ fontWeight: "bold" }}>{patientDetailentry?.admission_date}</span>
                                                        </Tooltip>)
                                                    </React.Fragment>
                                                )}

                                                {patientDetailentry?.customer_number && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Company Name"}>
                                                            <Typography>
                                                                <span style={{ fontWeight: "bold" }}>{patientDetailentry?.customer_name}</span>
                                                                {" "}
                                                                (<span style={{ fontWeight: "bold" }}>{patientDetailentry?.customer_number}</span>)
                                                            </Typography>
                                                        </Tooltip>

                                                    </>
                                                )}

                                                {patientDetailentry?.bed_number && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Bed Number ( Category )"}>
                                                            <Typography>
                                                                <span style={{ fontWeight: "bold" }}>{patientDetailentry?.bed_number}</span>
                                                                {" "}
                                                                (<span style={{ fontWeight: "bold" }}>{patientDetailentry?.facility_name}</span>)
                                                            </Typography>

                                                        </Tooltip>

                                                    </>
                                                )}
                                            </>

                                        )}

                                        {(patientDetailentry?.ip_number !== null) && (
                                            <Typography>
                                                {patientsdetail?.admission_number && (
                                                    <Tooltip arrow title={"Admission Number"}><span>{patientsdetail?.admission_number}</span></Tooltip>
                                                )}
                                                {patientsdetail?.customer_type && (
                                                    <>{" | "}<Tooltip arrow title={"Sponsor Name"}><span>{patientsdetail?.customer_type}</span></Tooltip></>
                                                )}
                                                {patientsdetail?.in_time && (
                                                    <>{" | "}<Tooltip arrow title={"Admission Date"}><span>{isParseDateFormatter((patientsdetail?.in_time as unknown) as Date, GlobalDateTimeFormat())}</span></Tooltip></>
                                                )}
                                                {patientsdetail?.billing_number && (
                                                    <>{" | "}<Tooltip arrow title={"Billing Number"}><span>{patientsdetail?.billing_number}</span></Tooltip></>
                                                )}
                                                {patientsdetail && (
                                                    <div>
                                                        {patientsdetail.customer_code && (
                                                            <Tooltip arrow title="Sponsor Code"><span>{patientsdetail.customer_code}</span></Tooltip>
                                                        )}
                                                        {patientsdetail.out_time && (
                                                            <>{" | "}<Tooltip arrow title="Discharge Date"><span>{isParseDateFormatter((patientsdetail?.out_time as unknown) as Date, GlobalDateTimeFormat())}</span></Tooltip></>
                                                        )}
                                                        {patientsdetail.ip_number && (
                                                            <>{" | "}<Tooltip arrow title="IP Number"><span>{patientsdetail.ip_number}</span></Tooltip></>
                                                        )}
                                                    </div>
                                                )}
                                            </Typography>
                                        )}
                                    </>
                                }
                                widgetIcon={
                                    patientsdetail ? (
                                        patientsdetail?.gender?.toUpperCase() === "MALE" ? <SVG_Male_Icon fontColor="#077263" />
                                            : patientsdetail?.gender?.toUpperCase() === "FEMALE" ? <SVG_Female_Icon fontColor="#077263" />
                                                : <Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />
                                    ) : null
                                }
                            >
                                {patientDetailentry?.ip_number === null && (
                                    <Fds_patient_admitted_details_segment1

                                        patient_encounter_id={Number(patientDetailentry?.patient_encounter_id)}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    />
                                )}

                                {(patientDetailentry?.ip_number !== null) && (
                                    <Fds_patient_discharged_details_segment

                                        patient_encounter_id={Number(patientDetailentry?.patient_encounter_id)}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    />
                                )}
                            </LayoutSet2>
                        </Grid>
                        {columns?.ddl_sortby_id?.column_visibility && (
                            <Grid sm={6} xs={12} md={6}
                                sx={{ order: columns?.ddl_sortby_id?.column_sequence_no }}>
                                <SelectRF
                                    label={columns?.ddl_sortby_id?.column_display_name_1}
                                    title={columns?.ddl_sortby_id?.column_tool_tip ?? ''}
                                    name="ddl_sortby_id"
                                    variant="outlined">
                                </SelectRF>
                            </Grid>
                        )}
                        {columns?.txt_search_key?.column_visibility && (
                            <Grid sm={6} xs={12} md={6}>
                                <InputRF
                                    label={columns?.txt_search_key?.column_display_name_1}
                                    title={columns?.txt_search_key?.column_tool_tip ?? ''}
                                    name="txt_search_key"
                                    variant="outlined"
                                    autoComplete='off'>
                                </InputRF>
                            </Grid>
                        )}
                        {columns?.tgl_btn_filter?.column_visibility && (
                            <Grid sm={8}
                                sx={{ order: columns?.tgl_btn_filter?.column_sequence_no }}>
                                <ToggleButtonGroupRF
                                    name={"tgl_btn_filter"}
                                    label={columns?.tgl_btn_filter?.column_display_name_1}
                                    color='primary'
                                    variant='soft'
                                >
                                    <Button size='sm' value="show_all">Show All</Button>
                                    <Button size='sm' value="show_only_different">Show Only Different</Button>
                                </ToggleButtonGroupRF>
                            </Grid>
                        )}
                        {columns?.btn_search?.column_visibility && (
                            <Grid sm={4}
                                sx={{ order: columns?.btn_search?.column_sequence_no }}>
                                <Stack
                                    marginTop={1}
                                    spacing={2}
                                    direction="row"
                                    height={"26px"}
                                >
                                    <Button
                                        sx={{ padding: '5px 10px', height: "20px" }}
                                        size='sm'
                                        variant="soft"
                                        color="warning"
                                        startDecorator={<SearchIcon />}
                                        loading={isDataFetching}
                                        onClick={handleOnSearch}
                                    >{columns?.btn_search?.column_display_name_1}</Button>

                                    <IconButton
                                        sx={{ padding: "5px 10px", height: "20px" }}
                                        variant="soft"
                                        color="danger"
                                        title="Clear"
                                        onClick={handleOnClearClick}
                                        size="sm"
                                    >
                                        <ClearAllIcon></ClearAllIcon>
                                    </IconButton>
                                </Stack>
                            </Grid>
                        )}
                        {columns?.lib_savepopup?.column_visibility && (
                            <Grid sm={12} xs={12} md={12}
                                sx={{ order: columns?.lib_savepopup?.column_sequence_no }}>
                                <Box sx={gridStyle}>
                                    <AgGridReact
                                        ref={gridRef}
                                        rowData={rowData}
                                        columnDefs={columnDefs}
                                        onSelectionChanged={handleOnChangeValue}
                                        onCellValueChanged={handleOnChangeValue}
                                        gridOptions={{
                                            theme: agGridThemeAT
                                        }}
                                        singleClickEdit
                                        rowSelection="multiple"
                                    />
                                </Box>
                            </Grid>
                        )}

                        <Grid sm={12} xs={12} md={6} sx={{ order: columns?.lbl_payable_previous?.column_sequence_no }}>
                            <Typography level="title-lg" startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>Total Payabled (Billed):</FormLabelAT>}
                                endDecorator={<Typography level="title-sm">₹{new Intl.NumberFormat('en-IN').format(vTotalBillAmount)}</Typography>}></Typography>
                        </Grid>
                        {columns?.lbl_payable_previous?.column_visibility && (
                            <Grid sm={12} xs={12} md={4} sx={{ order: columns?.lbl_payable_previous?.column_sequence_no }}>
                                <Typography level="title-lg" startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>{columns?.lbl_payable_previous?.column_display_name_1}</FormLabelAT>}
                                    endDecorator={<Typography level="title-sm">₹{new Intl.NumberFormat('en-IN').format(vPrevPrice)}</Typography>}></Typography>
                            </Grid>
                        )}
                        <Grid sm={12} xs={12} md={6} sx={{ order: columns?.lbl_payable_new?.column_sequence_no }}>
                            <Typography level="title-lg" startDecorator={<FormLabelAT sx={{ fontSize: "bold" }}>{columns?.lbl_payable_new?.column_display_name_1}</FormLabelAT>}
                                endDecorator={<Typography level="title-sm"> ₹{new Intl.NumberFormat('en-IN').format(vNewPrice)}</Typography>}></Typography>
                        </Grid>
                        <Grid container sm={12} sx={{
                            order: columns?.lbl_payable_new?.column_sequence_no,
                            display: 'flex', justifyContent: "flex-end"
                        }}>
                            <Grid spacing={1} gap={0.5}
                                sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end' }}>
                                {columns?.btn_cancel?.column_visibility && (
                                    <Button type="submit" color="danger" variant="soft" size="sm" startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}>
                                        {columns?.btn_cancel?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_change_price_update?.column_visibility && (
                                    <Button type="button"
                                        variant="solid"
                                        size="sm"
                                        onClick={HandleOnSave}
                                        loading={sectionProperty.isSavingLoading}
                                        startDecorator={<ChangeCircleIcon sx={{ ...iconSize_15px }} />}>
                                        {columns?.btn_change_price_update?.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_update_sponsor_only?.column_visibility && (
                                    <Button type="button"
                                        variant="solid"
                                        size="sm"
                                        onClick={HandleOnUpdate}
                                        loading={sectionProperty.isSavingLoading}
                                        startDecorator={<UpdateIcon sx={{ ...iconSize_15px }} />}>
                                        {columns?.btn_update_sponsor_only?.column_display_name_1}
                                    </Button>
                                )}
                            </Grid>
                        </Grid>
                    </Grid>
                </FormProvider>
            </form></LayoutSet1>
    )
}
export default React.memo(Hcs_save_popup_content_seg);
Hcs_save_popup_content_seg.displayName = "Hcs_save_popup_content_seg";