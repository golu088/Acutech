'use client'
import * as React from "react";
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Button, Grid, Sheet, Stack, Table, Option, IconButton, Tooltip, Typography } from '@mui/joy';
import AddIcon from '@mui/icons-material/Add';
import SelectRF from '@acutech_lib/SelectRF';
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { IBuildingFloorDefault } from '../hcs_building_room_bed_setup_form/hcs_building_floor_master_segment';
import { IFloorProps } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import Hcs_building_floor_master_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_floor_master_popup_segment';
import Hcs_building_floor_master_view_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_floor_master_view_popup_segment';
import { IBuildingPopupDefault } from '../hcs_building_room_bed_setup_form/hcs_building_master_segment';
import { useBuildingSection } from "../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store";
import StairsOutlinedIcon from '@mui/icons-material/StairsOutlined';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { ImmutableObject } from "@hookstate/core";
export interface IbuildingBedListDefault {
    ddl_select_building: string | number
}
const initValues: IbuildingBedListDefault = {
    ddl_select_building: 0
}
const Hcs_building_floor_list_segment = (
    {
        ref,
        ...props
    }: IFloorProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const {
        getValues, reset, handleSubmit, watch, setValue, control, register, formState: { isValid: fromIsValid },
    } = formMethods;


    const tab_floor_list = props?.tab_floor_list
    const columns = tab_floor_list?.columns
    const floorStore = useBuildingSection();
    const allFloor = React.useMemo(() => floorStore.getFloorDetails(),
        [floorStore.getFloorDetails]);
    const storeFloorList = React.useMemo(() => floorStore.getFloorDetailsByIndex(Number(props?.buildingIndex)),
        [floorStore.getFloorDetailsByIndex]);
    const isBuildingReferenceId = floorStore.getBuildingDetails()[Number(props.buildingIndex)]?.building_reference_id
    const ddl_building_name = React.useMemo(() => floorStore.getBuildingDetails(),
        [floorStore.getBuildingDetails]);
    const vBuildingNameCode = ddl_building_name[Number(props?.buildingIndex)]
    const tab_floor_master = props?.tab_floor_master
    const buildingNameWatch = watch("ddl_select_building")
    const [stripe, setStripe] = React.useState("odd");
    const [open, setOpen] = React.useState<boolean>(false);
    const [viewOpen, setViewOpen] = React.useState<boolean>(false);
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const [viewIndex, setViewIndex] = React.useState<number | null>(null)
    const [isEditing, setIsEditing] = React.useState(false);
    const vvalue = getValues("ddl_select_building")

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
        setViewIndex(index)
    }
    const handleRowClick = (index: number) => {
        setEditIndex(index)
        props?.handleOnSelectFloor(index)
    };
    const handleOnEditClick = () => {
        setIsEditing(!isEditing);
    };
    const handleOnUpdateClick = async () => {
        await props?.handleOnFloorSave()
        setIsEditing(!isEditing);
    };
    const handleOnCancelClick = () => {
        setIsEditing(!isEditing);
    }

    React.useEffect(() => {
        if (Number(buildingNameWatch) >= 0) {
            props?.handleOnSelectBuilding(Number(buildingNameWatch))
        }
    }, [buildingNameWatch])
    React.useEffect(() => {
        if (props?.buildingIndex !== undefined) {
            console.log("BUILDINGINDEX", props?.buildingIndex);
            const vData = props?.buildingIndex && props?.buildingIndex > 0 ? props?.buildingIndex : 0
            setValue("ddl_select_building", vData)
        }
    }, [props?.buildingIndex])


    return (
        <FormProvider {...formMethods}>

            <LayoutSet2 title={tab_floor_list?.tab_display_name_1}
                widgetIcon={<StairsOutlinedIcon sx={{ color: '#007475' }}></StairsOutlinedIcon>}
                subtitle={`
                    ${vBuildingNameCode ? vBuildingNameCode.txt_building_name : ""} 
                    ${vBuildingNameCode ? `| ${vBuildingNameCode.txt_building_code} |` : ""}
                     Count : ${vvalue === "All" ? allFloor.length : storeFloorList.length}
                  `}
                expanded={true}
                toolbar={
                    <Box about="accordionToolbarContainer">
                        <Stack about="accordionToolbarContainer" spacing={0.5} direction="row"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 1,
                                height: "100%"
                            }}>
                            <Tooltip title={`${"Select Building"}`}
                                placement="top" >
                                <SelectRF name='ddl_select_building' label=""
                                    placeholder="Select Buildings"
                                    slotProps={{
                                        listbox: {
                                            about: "accordionToolbarContainer",
                                        }
                                    }}
                                    value={buildingNameWatch === null ? setValue("ddl_select_building", 0) : buildingNameWatch}>
                                    <Option value="All">All Buildings</Option>

                                    {
                                        ddl_building_name?.map((data: ImmutableObject<IBuildingPopupDefault>, index: number) =>
                                            <Option key={index} value={index} >{data.txt_building_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Tooltip>

                            {(isEditing && vvalue !== "All" && storeFloorList.length !== 0) && (
                                <Button
                                    sx={{ flex: '1 1 auto' }}
                                    color="danger" variant="soft" startDecorator={<CloseIcon />}
                                    onClick={handleOnCancelClick}>Cancel</Button>
                            )}
                            {(isEditing || storeFloorList.length === 0) && (
                                <Tooltip title={!isBuildingReferenceId ? "First Select Building" : "Add Floors"}>
                                    <span>
                                        <Button
                                            sx={{ flex: '1 1 auto' }}
                                            disabled={isBuildingReferenceId ? false : true}
                                            onClick={handleAddRow} color="primary" variant="solid"
                                            size='sm'
                                        >
                                            {<AddIcon fontSize="small" />}Add Floors
                                        </Button>
                                    </span>
                                </Tooltip>

                            )}
                            {(storeFloorList && storeFloorList.length !== 0) && (
                                <Button
                                    sx={{ flex: '1 1 auto' }}
                                    title="Edit"
                                    size="sm"
                                    onClick={isEditing ? handleOnUpdateClick : handleOnEditClick}
                                    startDecorator={isEditing ? <SaveIcon /> : <EditIcon />}
                                >
                                    {isEditing ? "Update" : "Edit"}
                                </Button>
                            )}
                        </Stack>
                    </Box>
                }>
                <Grid container>
                    <Grid md={12} xs={12} sm={12} flexDirection='column'>
                        <Sheet
                            sx={{
                                maxWidth: 'calc(100vw - 32px)',
                                overflow: 'auto',
                            }}
                        >
                            <Table
                                size="sm"
                                className="list_table"
                                stickyHeader
                                stripe={stripe}
                                sx={CSSTableHeader1}
                                borderAxis="both"

                            >
                                <thead>
                                    <tr>
                                        <th scope="col" style={{ width: 150 }} title={`Building Name`}>
                                            Building Name</th>
                                        <th scope="col" style={{ width: 150 }} title={`${columns?.lbl_floor_code?.column_tool_tip}`}>
                                            {columns?.lbl_floor_code?.column_display_name_1}</th>
                                        <th scope="col" style={{ width: 150 }} title={`${columns?.lbl_floor_name?.column_tool_tip}`}>
                                            {columns?.lbl_floor_name?.column_display_name_1}</th>
                                        <th scope="col" style={{ width: 150 }} title={`${columns?.lbl_floor_no?.column_tool_tip}`}>
                                            {columns?.lbl_floor_no?.column_display_name_1}</th>
                                        <th scope="col" style={{ width: 150 }} title={`${columns?.lbl_seq_no?.column_tool_tip}`}>
                                            {columns?.lbl_seq_no?.column_display_name_1}</th>
                                        <th scope="col" style={{ width: 250 }} title={`${columns?.lbl_facility_type?.column_tool_tip}`}>
                                            {columns?.lbl_facility_type?.column_display_name_1}</th>
                                        <th scope="col" style={{ width: 130 }} title={`${columns?.lbl_floor_list_action?.column_tool_tip}`}>
                                            {columns?.lbl_floor_list_action?.column_display_name_1}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {vvalue !== "All" ?
                                        storeFloorList?.map((row: IBuildingFloorDefault, index: number) => (
                                            <tr key={index} onClick={() => handleRowClick(index)} style={{
                                                cursor: 'pointer',
                                                backgroundColor: props?.floorIndex === index ? 'var(--Highlighter-Background)' : '',
                                            }}>
                                                <td data-label="Building Name">
                                                    {row?.txt_building_name}
                                                </td>
                                                <td data-label={columns?.lbl_floor_code?.column_display_name_1}>
                                                    {row?.txt_floor_code}
                                                </td>
                                                <td data-label={columns?.lbl_floor_name?.column_display_name_1}>
                                                    {row?.txt_floor_name}
                                                </td>
                                                <td data-label={columns?.lbl_floor_no?.column_display_name_1}>
                                                    {row?.txt_floor_number}
                                                </td>
                                                <td data-label={columns?.lbl_seq_no?.column_display_name_1}>
                                                    {row?.txt_sequence_no}
                                                </td>
                                                <td data-label={columns?.lbl_facility_type?.column_display_name_1}>
                                                    {row?.ddl_facility_type}
                                                </td>
                                                <td data-label={columns?.lbl_floor_list_action?.column_display_name_1}>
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
                                                                        disabled={isEditing ? false : true}
                                                                        size="sm" onClick={() => handleOnEdit(index)} color="primary" variant="solid">
                                                                        <EditIcon sx={{ ...iconSize_15px }} />
                                                                    </IconButton>
                                                                </span>
                                                            </Tooltip>
                                                            <Button
                                                                sx={{ height: "10px" }}
                                                                size="sm" onClick={() => handleOnView(index)} color="danger" variant="soft">
                                                                view
                                                            </Button>

                                                        </Box>
                                                    </Stack>
                                                </td>
                                            </tr>
                                        )) :
                                        allFloor?.map((row: IBuildingFloorDefault, index: number) => (
                                            <tr key={index} onClick={() => handleRowClick(index)} style={{
                                                cursor: 'pointer',
                                                backgroundColor: vvalue !== "All" && props?.floorIndex === index ? 'var(--Highlighter-Background)' : '',
                                            }}>
                                                <td data-label={columns?.lbl_floor_code?.column_display_name_1}>
                                                    {row?.txt_floor_code}
                                                </td>
                                                <td data-label={columns?.lbl_floor_code?.column_display_name_1}>
                                                    {row?.txt_floor_code}
                                                </td>
                                                <td data-label={columns?.lbl_floor_name?.column_display_name_1}>
                                                    {row?.txt_floor_name}
                                                </td>
                                                <td data-label={columns?.lbl_floor_no?.column_display_name_1}>
                                                    {row?.txt_floor_number}
                                                </td>
                                                <td data-label={columns?.lbl_seq_no?.column_display_name_1}>
                                                    {row?.txt_sequence_no}
                                                </td>
                                                <td data-label={columns?.lbl_facility_type?.column_display_name_1}>
                                                    {row?.ddl_facility_type}
                                                </td>
                                                <td data-label={columns?.lbl_floor_list_action?.column_display_name_1}>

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
                                                                        disabled={isEditing ? false : true}
                                                                        size="sm" onClick={() => handleOnEdit(index)} color="primary" variant="solid">
                                                                        <EditIcon sx={{ ...iconSize_15px }} />
                                                                    </IconButton>
                                                                </span>
                                                            </Tooltip>
                                                            <Button
                                                                sx={{ height: "10px" }}
                                                                size="sm" onClick={() => handleOnView(index)} color="danger" variant="soft">
                                                                view
                                                            </Button>

                                                        </Box>
                                                    </Stack>
                                                </td>
                                            </tr>
                                        ))
                                    }

                                </tbody>
                            </Table>
                        </Sheet>
                    </Grid>
                </Grid>
            </LayoutSet2 >

            {
                open && (
                    <Hcs_building_floor_master_popup_segment setOpen={setOpen} addRow={handleAddRow}
                        open={open} tab_floor_master={tab_floor_master}
                        vBuildingNameCode={vBuildingNameCode?.txt_building_name}
                        setEditIndex={setEditIndex}
                        buildingIndex={props?.buildingIndex}
                        editIndex={editIndex}></Hcs_building_floor_master_popup_segment>
                )
            }
            {
                viewOpen && (
                    <Hcs_building_floor_master_view_popup_segment viewOpen={viewOpen}
                        buildingIndex={props?.buildingIndex}
                        setViewOpen={setViewOpen} editIndex={editIndex}></Hcs_building_floor_master_view_popup_segment>
                )
            }
        </FormProvider >
    )
}
export default React.memo(Hcs_building_floor_list_segment);
Hcs_building_floor_list_segment.displayName = "Hcs_building_floor_list_segment"