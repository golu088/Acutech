'use client'
import * as React from "react";
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Button, Grid, IconButton, Sheet, Stack, Table, Tooltip, Typography } from '@mui/joy';
import AddIcon from '@mui/icons-material/Add';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { IBuildingPopupDefault } from '../hcs_building_room_bed_setup_form/hcs_building_master_segment';
import { IBuildingFormTabDetails } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import Hcs_building_master_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_master_popup_segment';
import Hcs_building_master_view_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_master_view_popup_segment';
import { useBuildingSection } from "../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store";
import BusinessIcon from '@mui/icons-material/Business';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { ImmutableObject } from "@hookstate/core";
const initValues = {

}
interface IProps {
    handleOnBuildingSave: () => void;
    floorIndex: number;
    buildingIndex?: number;
    tab_building_master: IBuildingFormTabDetails | undefined;
    handleOnSelectBuilding: (pBuildingRow: number) => void
    tab_building_list?: IBuildingFormTabDetails
    buildingData?: IBuildingPopupDefault

}

const Hcs_building_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const {
        getValues, reset, handleSubmit, watch, setValue, control, register, formState: { isValid: fromIsValid },
    } = formMethods;

    const [stripe, setStripe] = React.useState("odd");
    const buildingSectionStore = useBuildingSection();
    const storeBuildingList = React.useMemo(() => buildingSectionStore.getBuildingDetails(),
        [buildingSectionStore.getBuildingDetails]);
    const columns = props?.tab_building_list?.columns;
    const tab_building_master = props?.tab_building_master
    const tab_building_list = props?.tab_building_list
    const [open, setOpen] = React.useState<boolean>(false);
    const [viewOpen, setViewOpen] = React.useState<boolean>(false);
    const [rows, setRows] = React.useState<IBuildingPopupDefault[]>([]);
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const [isEditing, setIsEditing] = React.useState(false);

    const handleAddRow = () => {
        setOpen(true)
        setEditIndex(null)
        setIsEditing(true)
    };
    const handleOnEdit = (index: number | null) => {
        setOpen(true)
        setEditIndex(index)
    }
    const handleOnView = (index: number | null) => {
        setViewOpen(true)
    }
    const handleRowClick = (index: number | null) => {
        setEditIndex(index)
        props?.handleOnSelectBuilding(Number(index))
    };
    const handleOnEditClick = () => {
        setIsEditing(!isEditing);
    };
    const handleOnUpdateClick = async () => {
        await props?.handleOnBuildingSave()
        setIsEditing(!isEditing);
    };
    const handleOnCancelClick = () => {
        setIsEditing(!isEditing);
    }

    return (
        <FormProvider {...formMethods}>
            <LayoutSet2 title={tab_building_list?.tab_display_name_1}
                subtitle={`Count : ${storeBuildingList.length}`}
                widgetIcon={<BusinessIcon sx={{ color: '#007475' }}></BusinessIcon>}
                toolbar={
                    <Box about="accordionToolbarContainer">
                        <Stack about="accordionToolbarContainer" spacing={0.5} direction="row"
                            sx={{
                                display: "flex", alignItems: "center", justifyContent: "center",
                                height: "100%"
                            }}>
                            {isEditing && (
                                <Button size="sm"
                                    color="danger" variant="soft" startDecorator={<CloseIcon />}
                                    onClick={handleOnCancelClick}>Cancel</Button>
                            )}
                            {(isEditing || storeBuildingList.length === 0) && (
                                <Tooltip title="Add Buildings">
                                    <Button about="accordionToolbarContainer"
                                        onClick={handleAddRow}
                                        size='sm' color="primary" variant="solid"
                                    >{<AddIcon fontSize="small" />} {'Add Buildings'}</Button>
                                </Tooltip>
                            )}
                            {(storeBuildingList.length !== 0) && (
                                <Button
                                    title="Edit"
                                    size="sm"
                                    onClick={isEditing ? handleOnUpdateClick : handleOnEditClick}
                                    startDecorator={isEditing ? <SaveIcon /> : <EditIcon />}
                                >
                                    {isEditing ? "Update" : "Edit"}
                                </Button>
                            )}
                        </Stack>
                    </Box>}>

                <Grid container >
                    <Grid md={12} xs={12} sm={12} sx={{ paddingY: '2px' }} >
                        <FormLabelAT sx={{ fontSize: '14px', color: '#007475' }}>Hospital Name: ACUTECH SOLUTION PVT LTD</FormLabelAT>
                    </Grid>

                    <Grid md={12} xs={12} sm={12} flexDirection='column'>
                        <Sheet
                            sx={{
                                maxWidth: 'calc(100vw - 32px)',
                                overflow: 'auto',
                            }} >
                            <Table
                                size="sm"
                                className="list_table"
                                stickyHeader
                                stripe={stripe}
                                sx={CSSTableHeader1}
                                borderAxis="both">
                                <thead>
                                    <tr>
                                        {columns?.lbl_building_code?.column_visibility && (
                                            <th scope="col" style={{ width: 100 }} title={`${columns.lbl_building_code.column_tool_tip}`}>
                                                {columns?.lbl_building_code?.column_display_name_1}</th>
                                        )}
                                        {columns?.lbl_building_name?.column_visibility && (
                                            <th scope="col" style={{ width: 200 }} title={`${columns?.lbl_building_name?.column_tool_tip}`}>{columns?.lbl_building_name?.column_display_name_1}</th>
                                        )}
                                        {columns?.lbl_building_no?.column_visibility && (
                                            <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_building_no?.column_tool_tip}`}>{columns?.lbl_building_no?.column_display_name_1}</th>
                                        )}
                                        {columns?.lbl_no_of_floor?.column_visibility && (
                                            <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_no_of_floor?.column_tool_tip}`}>{columns?.lbl_no_of_floor?.column_display_name_1}</th>
                                        )}
                                        {columns?.lbl_full_adress?.column_visibility && (
                                            <th scope="col" style={{ width: 200 }} title={`${columns?.lbl_full_adress?.column_tool_tip}`}>{columns?.lbl_full_adress?.column_display_name_1}</th>
                                        )}
                                        {columns?.lbl_action?.column_visibility && (
                                            <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_action?.column_tool_tip}`}>{columns?.lbl_action?.column_display_name_1}</th>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {storeBuildingList?.map((row: ImmutableObject<IBuildingPopupDefault>, index: number) => (
                                        <tr className="table-row"
                                            key={index} onClick={() => handleRowClick(index)} style={{
                                                cursor: 'pointer',
                                                backgroundColor: props?.buildingIndex === index ? 'var(--Highlighter-Background)' : '', // Change background color if row is selected

                                            }}>
                                            <td data-label={columns?.lbl_building_code?.column_display_name_1}>
                                                {row.txt_building_code}
                                            </td>
                                            <td data-label={columns?.lbl_building_name?.column_display_name_1}>
                                                {row.txt_building_name}
                                            </td>
                                            <td data-label={columns?.lbl_building_no?.column_display_name_1}>
                                                {row.txt_building_number}
                                            </td>
                                            <td data-label={columns?.lbl_no_of_floor?.column_display_name_1}>
                                                {row.txt_no_of_floor}
                                            </td>
                                            <td data-label={columns?.lbl_full_adress?.column_display_name_1}>
                                                {row.txt_full_address}
                                            </td>
                                            <td data-label={columns?.lbl_action?.column_display_name_1}>

                                                <Stack
                                                    direction={"row"}
                                                    sx={{

                                                        alignItems: "center",
                                                        justifyContent: {
                                                            xs: "flex-end",
                                                            sm: "flex-start",
                                                        },

                                                    }} gap={1}>
                                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                                        <Tooltip title={isEditing ? "Edit" : 'First Click On Edit'}>
                                                            <span>
                                                                <IconButton
                                                                    sx={CSSEditIconBtn1}
                                                                    size="sm" onClick={() => handleOnEdit(index)} variant="solid" color="primary"
                                                                    disabled={isEditing ? false : true}>
                                                                    <EditIcon sx={{ ...iconSize_15px }} fontSize="small" />
                                                                </IconButton>
                                                            </span>
                                                        </Tooltip>
                                                        <Button sx={{ height: "10px" }}
                                                            size="sm" onClick={() => handleOnView(index)} variant="soft" color="danger">
                                                            view
                                                        </Button>

                                                    </Box>
                                                </Stack>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>
                            </Table>
                        </Sheet>
                    </Grid>
                    <Grid>

                    </Grid>
                </Grid>

                {open && (
                    <Hcs_building_master_popup_segment open={open}
                        setOpen={setOpen} addRow={handleAddRow}
                        setEditIndex={setEditIndex}
                        editIndex={editIndex}
                        tab_building_master={tab_building_master}></Hcs_building_master_popup_segment>
                )}

                {viewOpen && (
                    <Hcs_building_master_view_popup_segment viewOpen={viewOpen} setViewOpen={setViewOpen}
                        editIndex={Number(editIndex)}></Hcs_building_master_view_popup_segment>

                )}
            </LayoutSet2>

        </FormProvider >
    )
}
export default React.memo(Hcs_building_list_segment);
Hcs_building_list_segment.displayName = "Hcs_building_list_segment"
