'use client'
import * as React from "react";
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Button, Grid, IconButton, Sheet, Stack, Table, Tooltip, Typography } from '@mui/joy';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { IBuildingBedDefault } from '../hcs_building_room_bed_setup_form/hcs_building_bed_master_segment';
import { IBedProps } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import Hcs_building_bed_master_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_bed_master_popup_segment';
import Hcs_building_bed_master_view_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_bed_master_view_popup_segment';
import { useQuery } from "@tanstack/react-query";
import { GetBedListEP } from "@acutech_WEP_MASTER/HCS/hcs_bedsWEB/hcs_bedsWEB";
import { useBuildingSection } from "../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store";
import SingleBedIcon from '@mui/icons-material/SingleBed';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
const initValues = {

}

const Hcs_building_bed_list_segment = (
    {
        ref,
        ...props
    }: IBedProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const [stripe, setStripe] = React.useState("odd");
    const tab_bed_list = props?.tab_bed_list
    const columns = tab_bed_list?.columns
    const bedStore = useBuildingSection();
    const vBuilding = bedStore.getBuildingDetails()[props?.buildingIndex]
    const fIndex = bedStore.getFloorDetails().filter(x => x.building_reference_id === vBuilding?.building_reference_id)
    const selectedFloorIndex = fIndex[props?.floorIndex]
    const sData = bedStore.getSectionDetails().filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
    const selectedSectionIndex = sData[Number(props?.sectionIndex)]

    const rData = bedStore.getRoomDetails().filter(x => x.floor_section_reference_id === selectedSectionIndex?.floor_section_reference_id)
    const selectedRoomIndex = rData[Number(props?.roomIndex)]
    console.log("selectedRoomIndex", selectedRoomIndex);

    const bedStoreList = React.useMemo(() =>
        bedStore.getBedDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex), Number(props.sectionIndex), Number(props.roomIndex)),
        [bedStore.getBedDetailsByIndex]);
    console.log("vBuilding", vBuilding);
    const saveVisible = bedStoreList?.filter(x => x.bed_id === 0)


    const tab_bed_master = props?.tab_bed_master
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const [bedIndex, setBedIndex] = React.useState<number | null>(null)
    const [open, setOpen] = React.useState<boolean>(false)
    const [viewOpen, setViewOpen] = React.useState<boolean>(false);
    const [viewIndex, setViewIndex] = React.useState<number | null>(null)
    const { data: bedList, refetch: bedListRefetch } = useQuery({
        queryKey: ['bedListKey', selectedRoomIndex?.room_id],
        enabled: selectedRoomIndex?.room_id > 0,
        queryFn: async () => {
            return await GetBedListEP(Number(selectedRoomIndex?.room_id), true)
        },
    })
    console.log("bedStoreList", bedStoreList);




    const handleAddRow = () => {
        setEditIndex(null)
        setOpen(true)
        setIsEditing(true)
    };
    const handleOnEdit = (index: number | null) => {
        setOpen(true)
        setEditIndex(index)

    }
    React.useEffect(() => {
        if (Number(props.roomIndex) >= 0) {
            bedStore.setBulkBedDetails(Number(props.buildingIndex), Number(props.floorIndex), Number(props?.sectionIndex), Number(props.roomIndex), bedList?.data)
        }
    }, [bedList?.data, props.roomIndex]);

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

        formState: { isValid: fromIsValid },
    } = formMethods;


    const handleOnView = (index: number | null) => {
        setViewOpen(true)
        setViewIndex(index)
    }
    const [isEditing, setIsEditing] = React.useState(false);

    const handleOnEditClick = () => {
        setIsEditing(!isEditing);
    };
    const handleOnUpdateClick = async () => {
        const refetchWrapper = async () => {
            await bedListRefetch();
        };
        await props?.handleOnBedSave(refetchWrapper)
        setIsEditing(!isEditing);
    };
    const handleOnCancelClick = () => {
        setIsEditing(!isEditing);
    }
    const handleRowClick = (index: number) => {
        setBedIndex(index)
    };
    return (
        <FormProvider {...formMethods}>
            {selectedRoomIndex?.ddl_room_facility_id && (
                <LayoutSet2 title={tab_bed_list?.tab_display_name_1} expanded={true}
                    widgetIcon={<SingleBedIcon sx={{ color: '#007475' }}></SingleBedIcon>}
                    subtitle={`${selectedRoomIndex && typeof selectedRoomIndex === 'object' ?
                        `${selectedRoomIndex.txt_room_name ? selectedRoomIndex.txt_room_name : ""}
                          ${selectedRoomIndex.txt_room_name ? `|` : ""}
                          ${selectedRoomIndex.txt_room_code ? selectedRoomIndex.txt_room_code : ""}` : ""}
                          | Count : ${bedStoreList && bedStoreList.length > 0 ? bedStoreList.length : 0}`}
                    toolbar={
                        <Box about="accordionToolbarContainer">
                            <Stack about="accordionToolbarContainer" spacing={1} direction="row"
                                sx={{
                                    display: "flex", alignItems: "center",
                                    height: "100%"
                                }}>
                                {/* {(saveVisible && saveVisible.length > 0) && (
                 <Button
                     title="Save"
                     size="sm"
                     onClick={handleOnClick}
                     startDecorator={<SaveIcon />}
                 >
                     Save
                 </Button>
             )} */}


                                {(isEditing && bedStoreList && bedStoreList.length > 0) && (
                                    <Button color="danger" variant="soft" startDecorator={<CloseIcon />}
                                        onClick={handleOnCancelClick}>Cancel</Button>
                                )}
                                {(isEditing || !bedStoreList) && (
                                    <Tooltip title={typeof selectedRoomIndex === 'object' &&
                                        selectedRoomIndex?.room_reference_id ? "Add Beds" : "First Select Room"}>
                                        <span>
                                            <Button
                                                disabled={typeof selectedRoomIndex === 'object'
                                                    && selectedRoomIndex.room_reference_id ?
                                                    false : true
                                                }
                                                startDecorator={<AddIcon fontSize="small" />}
                                                about="accordionToolbarContainer"
                                                onClick={handleAddRow} color="primary" variant="solid"
                                                size='sm'>Add Beds</Button>
                                        </span>
                                    </Tooltip>
                                )}
                                {(bedStoreList && bedStoreList.length !== 0) && (
                                    <Button
                                        title="Copy"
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
                                    // height: 500,
                                    maxWidth: 'calc(100vw - 32px)',
                                    overflow: 'auto',
                                }}
                            >
                                <Table
                                    size="sm"
                                    className="list_table"
                                    stickyHeader
                                    stripe={stripe}

                                    sx={{
                                        borderCollapse: 'collapse',
                                        '& th': {
                                            backgroundColor: 'var(--Main-Header-Background)',
                                            color: 'white',
                                            minHeight: 0,
                                            // height: "0.4rem",
                                            fontSize: '11px',
                                            padding: '3px'
                                        },
                                    }}
                                    borderAxis="both"

                                >
                                    <thead>
                                        <tr>
                                            <th rowSpan={2} scope="col" style={{ width: 70 }} title={`${columns?.lbl_bed_code?.column_tool_tip}`}>{columns?.lbl_bed_code?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 110 }} title={`${columns?.lbl_bed_name?.column_tool_tip}`}>{columns?.lbl_bed_name?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 110 }}>Display Name</th>
                                            <th rowSpan={2} scope="col" style={{ width: 55 }} title={`${columns?.lbl_bed_no?.column_tool_tip}`}>{columns?.lbl_bed_no?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 65 }} title={`${columns?.lbl_bed_available_for?.column_tool_tip}`}>{columns?.lbl_bed_available_for?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 125 }} >Status</th>
                                            <th colSpan={4} style={{ width: 500, textAlign: "center" }}>Default Charges</th>
                                            <th rowSpan={2} scope="col" style={{ width: 33 }} title={`${columns?.lbl_location_row?.column_tool_tip}`}>{columns?.lbl_location_row?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 30 }} title={`${columns?.lbl_location_column?.column_tool_tip}`}>{columns?.lbl_location_column?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 65 }} title={`${columns?.lbl_crib_bed?.column_tool_tip}`}>{columns?.lbl_crib_bed?.column_display_name_1}</th>
                                            <th rowSpan={2} scope="col" style={{ width: 100 }} title={`${columns?.lbl_bed_action?.column_tool_tip}`}>{columns?.lbl_bed_action?.column_display_name_1}</th>
                                        </tr>
                                        <tr>
                                            <th style={{ width: 40 }} title={`${columns?.lbl_default_admission_charge?.column_tool_tip}`}>{columns?.lbl_default_admission_charge?.column_display_name_1}</th>
                                            <th style={{ width: 20 }} title={`${columns?.lbl_default_bed_charge?.column_tool_tip}`}>{columns?.lbl_default_bed_charge?.column_display_name_1}</th>
                                            <th style={{ width: 40 }} title={`${columns?.lbl_default_consultation_charge?.column_tool_tip}`}>{columns?.lbl_default_consultation_charge?.column_display_name_1}</th>
                                            <th style={{ width: 40 }} title={`${columns?.lbl_default_nursing_charge?.column_tool_tip}`}>{columns?.lbl_default_nursing_charge?.column_display_name_1}</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bedStoreList?.map((row: IBuildingBedDefault, index: number) => (
                                            <tr key={index} onClick={() => handleRowClick(index)}
                                                style={{
                                                    cursor: 'pointer',
                                                    backgroundColor: bedIndex === index ? 'var(--Highlighter-Background)' : '',
                                                }}>
                                                <td data-label={columns?.lbl_bed_code?.column_display_name_1}>
                                                    {row.txt_bed_code}
                                                </td>
                                                <td data-label={columns?.lbl_bed_name?.column_display_name_1}>
                                                    {row.txt_bed_name}
                                                </td>
                                                <td data-label="Display Name">
                                                    {row.txt_display_name}
                                                </td>
                                                <td data-label={columns?.lbl_bed_no?.column_display_name_1}>
                                                    {row.txt_bed_no}
                                                </td>
                                                <td data-label={columns?.lbl_bed_available_for?.column_display_name_1}>
                                                    {row.ddl_bed_available_for}
                                                </td>
                                                <td data-label={columns?.lbl_bed_status?.column_display_name_1}>
                                                    {row.txt_status}
                                                </td>
                                                <td data-label={columns?.lbl_default_admission_charge?.column_display_name_1}>
                                                    {typeof row.atc_default_admission_charge_id === 'object' && row.atc_default_admission_charge_id !== null
                                                        ? row.atc_default_admission_charge_id?.item_name
                                                        : ""}
                                                </td>
                                                <td data-label={columns?.lbl_default_bed_charge?.column_display_name_1}>

                                                    {typeof row.atc_default_bed_charge_id === 'object' && row.atc_default_bed_charge_id !== null
                                                        ? row.atc_default_bed_charge_id?.item_name
                                                        : ""}
                                                </td>
                                                <td data-label={columns?.lbl_default_consultation_charge?.column_display_name_1}>
                                                    {typeof row.atc_default_consultation_charge_id === 'object' && row.atc_default_consultation_charge_id !== null
                                                        ? row.atc_default_consultation_charge_id?.item_name
                                                        : ""}
                                                </td>
                                                <td data-label={columns?.lbl_default_nursing_charge?.column_display_name_1}>
                                                    {typeof row.atc_default_nursing_charge_id === 'object' && row.atc_default_nursing_charge_id !== null
                                                        ? row.atc_default_nursing_charge_id?.item_name
                                                        : ""}
                                                </td>
                                                <td data-label={columns?.lbl_location_row?.column_display_name_1}>
                                                    {row.txt_location_row}
                                                </td>
                                                <td data-label={columns?.lbl_location_column?.column_display_name_1}>
                                                    {row.txt_location_column}
                                                </td>
                                                <td data-label={columns?.lbl_crib_bed?.column_display_name_1}>
                                                    {row.swt_has_attach_crib_bed === true ? 'Active' : 'Inactive'}
                                                </td>

                                                <td data-label={columns?.lbl_bed_action?.column_display_name_1}>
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
            )}


            {open && (
                <Hcs_building_bed_master_popup_segment open={open} setOpen={setOpen} addRow={handleAddRow} tab_bed_master={tab_bed_master}
                    roomIndex={props?.roomIndex}
                    buildingIndex={props?.buildingIndex}
                    floorIndex={props?.floorIndex}
                    sectionIndex={Number(props?.sectionIndex)}
                    selectedRoomIndex={selectedRoomIndex}
                    editIndex={editIndex}
                    vBuilding={vBuilding?.txt_building_name}
                    vFloor={selectedFloorIndex?.txt_floor_name}
                    vSection={selectedSectionIndex?.txt_section_name}
                    vRoom={selectedRoomIndex?.txt_room_name}></Hcs_building_bed_master_popup_segment>
            )}

            {viewOpen && (
                <Hcs_building_bed_master_view_popup_segment viewOpen={viewOpen} setViewOpen={setViewOpen}
                    buildingIndex={props?.buildingIndex}
                    floorIndex={props?.floorIndex}
                    sectionIndex={Number(props?.sectionIndex)}
                    editIndex={Number(viewIndex)} roomIndex={Number(props?.roomIndex)}></Hcs_building_bed_master_view_popup_segment>
            )}
        </FormProvider >
    )
}
export default React.memo(Hcs_building_bed_list_segment);
Hcs_building_bed_list_segment.displayName = "Hcs_building_bed_list_segment"