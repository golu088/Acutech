'use client'
import * as React from "react";
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Button, Grid, IconButton, Sheet, Stack, Table, Tooltip, Typography, Option } from '@mui/joy';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { IBuildingSectionDefault } from '../hcs_building_room_bed_setup_form/hcs_building_section_master_segment';
import { ISectionProps } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import Hcs_building_section_master_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_section_master_popup_segment';
import Hcs_building_section_master_view_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_section_master_view_popup_segment';
import { useBuildingSection } from "../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store";
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import SelectRF from "@acutech_lib/SelectRF";

export interface ISectionListDefault {
    ddl_select_floor: string | number | null | undefined
}
const initValues: ISectionListDefault = {
    ddl_select_floor: 0
}

const Hcs_building_section_list_segment = (
    {
        ref,
        ...props
    }: ISectionProps & {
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
    const sectionStore = useBuildingSection();
    const ddl_floor_name = React.useMemo(() => sectionStore.getFloorDetails(),
        [sectionStore.getFloorDetails]);
    const storeFloorList = React.useMemo(() => sectionStore.getFloorDetailsByIndex(Number(props?.buildingIndex)),
        [sectionStore.getFloorDetailsByIndex]);
    const storeAllSectionList = React.useMemo(() => sectionStore.getSectionDetails(),
        [sectionStore.getSectionDetails]);
    const storeSectionList = React.useMemo(() => sectionStore.getSectionDetailsByIndex(Number(props?.buildingIndex), Number(props?.floorIndex)),
        [sectionStore.getSectionDetailsByIndex]);
    const ddl_building_name = React.useMemo(() => sectionStore.getBuildingDetails(),
        [sectionStore.getBuildingDetails]);

    const vvalue = watch("ddl_select_floor")
    const vBuilding = ddl_building_name[Number(props?.buildingIndex)]
    const vFloorNameCode = storeFloorList ? storeFloorList[Number(props?.floorIndex)] : ""
    const tab_section_list = props?.tab_section_list
    const saveVisible = storeSectionList?.filter(x => x.floor_section_id === 0)
    const columns = tab_section_list?.columns
    const tab_section_master = props?.tab_section_master
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const [open, setOpen] = React.useState<boolean>(false);
    const [viewOpen, setViewOpen] = React.useState<boolean>(false);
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
    const handleRowClick = (index: number) => {
        setEditIndex(index)
        props?.handleOnSelectSection(index)
    };
    const handleOnView = (index: number | null) => {
        setViewOpen(true)
    }
    const handleOnEditClick = () => {
        setIsEditing(!isEditing);
    };
    const handleOnUpdateClick = async () => {
        await props?.handleOnFloorSectionSave()
        setIsEditing(!isEditing);
    };
    const handleOnCancelClick = () => {
        setIsEditing(!isEditing);
    }


    React.useEffect(() => {
        props?.handleOnSelectFloor(Number(vvalue))
    }, [vvalue])

    React.useEffect(() => {
        if (Number(props?.floorIndex) >= 0) {
            setValue("ddl_select_floor", Number(props?.floorIndex))
        }
    }, [Number(props?.floorIndex)])

    return (
        <FormProvider {...formMethods}>
            <LayoutSet2 title={tab_section_list?.tab_display_name_1} expanded={true}
                widgetIcon={<FormatListBulletedIcon sx={{ color: '#007475' }}></FormatListBulletedIcon>}
                subtitle={`
                    ${vFloorNameCode ? vFloorNameCode.txt_floor_name : ""} 
                    ${vFloorNameCode ? `| ${vFloorNameCode.txt_floor_code} |` : ""}
                     Count : ${vvalue === "All" ? storeAllSectionList.length : storeSectionList.length}
                  `}

                toolbar={
                    <Box about="accordionToolbarContainer">
                        <Stack about="accordionToolbarContainer" direction="row" spacing={0.5}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 1,
                                height: "100%"
                            }}>
                            <Tooltip title={`${"Select Floor"}`}
                                placement="top"  >
                                <SelectRF name='ddl_select_floor' label=""
                                    placeholder="Select Floor"
                                    slotProps={{
                                        listbox: {
                                            about: "accordionToolbarContainer",
                                        }
                                    }}
                                    value={vvalue === null ? setValue("ddl_select_floor", 0) : vvalue}>
                                    <Option value="All">All Floors</Option>

                                    {
                                        storeFloorList?.map((data: { txt_floor_name: string | undefined }, index: number) =>
                                            <Option key={index} value={index} >{data.txt_floor_name}</Option>
                                        )
                                    }
                                </SelectRF>
                            </Tooltip>

                            {(isEditing && vvalue !== "All" && storeSectionList.length !== 0) && (
                                <Button size="sm" sx={{ flex: '1 1 auto' }}
                                    color="danger" variant="soft" startDecorator={<CloseIcon />}
                                    onClick={handleOnCancelClick}>Cancel</Button>
                            )}
                            {(isEditing || storeSectionList.length === 0) && (
                                <Tooltip title={typeof vFloorNameCode === 'object' &&
                                    vFloorNameCode?.floor_reference_id ? "Add Floor Sections" : "First Select Floor "}>
                                    <span>
                                        <Button startDecorator={<AddIcon fontSize="small" />}
                                            sx={{ flex: '1 1 auto' }}
                                            disabled={typeof vFloorNameCode === 'object' && vFloorNameCode?.floor_reference_id ? false : true}
                                            onClick={handleAddRow} color="primary" variant="solid"
                                            size='sm'>Add Sections</Button>
                                    </span>
                                </Tooltip>

                            )}
                            {(storeSectionList && storeSectionList.length !== 0) && (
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
                                        <th scope="col" style={{ width: 200 }} title={"Building Name"}>
                                            Building Name
                                        </th>
                                        <th scope="col" style={{ width: 200 }} title={`Floor Name`}>
                                            Floor Name
                                        </th>
                                        <th scope="col" style={{ width: 200 }} title={`${columns?.lbl_section_name?.column_tool_tip}`}>
                                            {columns?.lbl_section_name?.column_display_name_1}
                                        </th>
                                        <th scope="col" style={{ width: 200 }} title={`${columns?.lbl_section_number?.column_tool_tip}`}>
                                            {columns?.lbl_section_number?.column_display_name_1}
                                        </th>
                                        <th scope="col" style={{ width: 200 }} title={`${columns?.lbl_section_facility_type?.column_tool_tip}`}>
                                            {columns?.lbl_section_facility_type?.column_display_name_1}
                                        </th>
                                        <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_section_action?.column_tool_tip}`}>
                                            {columns?.lbl_section_action?.column_display_name_1}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {vvalue !== "All" ?
                                        storeSectionList?.map((row: IBuildingSectionDefault, index: number) => (
                                            <tr key={index} onClick={() => handleRowClick(index)}
                                                style={{
                                                    cursor: 'pointer',
                                                    backgroundColor: props?.sectionIndex === index ? 'var(--Highlighter-Background)' : '',
                                                }}>
                                                <td data-label="Building Name">
                                                    {row.txt_building_name}
                                                </td>
                                                <td data-label="Floor Name">
                                                    {row.txt_floor_name}
                                                </td>
                                                <td data-label={columns?.lbl_section_name?.column_display_name_1}>
                                                    {row.txt_section_name}
                                                </td>
                                                <td data-label={columns?.lbl_section_number?.column_display_name_1}>
                                                    {row.txt_section_number}
                                                </td>
                                                <td data-label={columns?.lbl_section_facility_type?.column_display_name_1}>
                                                    {row.ddl_section_facility_type}
                                                </td>
                                                <td data-label={columns?.lbl_section_action?.column_display_name_1}>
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
                                        storeAllSectionList?.map((row: IBuildingSectionDefault, index: number) => (
                                            <tr key={index} onClick={() => handleRowClick(index)}
                                                style={{
                                                    cursor: 'pointer',
                                                    backgroundColor: vvalue !== "All" && props?.sectionIndex === index ? 'var(--Highlighter-Background)' : '',
                                                }}>
                                                <td data-label={"Building Name"}>
                                                    {row.txt_building_name}
                                                </td>
                                                <td data-label="Floor Name">
                                                    {row.txt_floor_name}
                                                </td>
                                                <td data-label={columns?.lbl_section_name?.column_display_name_1}>
                                                    {row.txt_section_name}
                                                </td>
                                                <td data-label={columns?.lbl_section_number?.column_display_name_1}>
                                                    {row.txt_section_number}
                                                </td>
                                                <td data-label={columns?.lbl_section_facility_type?.column_display_name_1}>
                                                    {row.ddl_section_facility_type}
                                                </td>
                                                <td data-label={columns?.lbl_section_action?.column_display_name_1}>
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
                                        ))}
                                </tbody>
                            </Table>
                        </Sheet>
                    </Grid>
                </Grid>
            </LayoutSet2>

            {
                open && (
                    <Hcs_building_section_master_popup_segment open={open} setOpen={setOpen}
                        addRow={handleAddRow}
                        setEditIndex={setEditIndex}
                        buildingIndex={props?.buildingIndex}
                        floorIndex={props?.floorIndex}
                        editIndex={editIndex}
                        vBuilding={vBuilding && vBuilding?.txt_building_name}
                        vFloor={vFloorNameCode && vFloorNameCode?.txt_floor_name}
                        tab_section_master={tab_section_master}></Hcs_building_section_master_popup_segment>
                )
            }
            {
                viewOpen && (
                    <Hcs_building_section_master_view_popup_segment viewOpen={viewOpen} setViewOpen={setViewOpen}
                        floorIndex={props?.floorIndex} buildingIndex={props?.buildingIndex}
                        editIndex={editIndex}
                    ></Hcs_building_section_master_view_popup_segment>
                )
            }
        </FormProvider >
    )
}

export default React.memo(Hcs_building_section_list_segment);
Hcs_building_section_list_segment.displayName = "Hcs_building_section_list_segment"