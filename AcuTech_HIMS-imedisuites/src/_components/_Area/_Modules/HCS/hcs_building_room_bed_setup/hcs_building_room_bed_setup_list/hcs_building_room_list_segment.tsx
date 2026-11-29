'use client'
import * as React from "react";
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import { Box, Button, Grid, IconButton, Sheet, Stack, Table, Tooltip, Typography } from '@mui/joy';
import AddIcon from '@mui/icons-material/Add';
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IBuildingRoomDefault } from '../hcs_building_room_bed_setup_form/hcs_building_room_master_segment';
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import { IRoomProps } from '../hcs_building_room_bed_setup_form/Ihcs_building_room_bed_setup_section';
import Hcs_building_room_master_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_room_master_popup_segment';
import Hcs_building_room_master_view_popup_segment from '../hcs_building_room_bed_setup_form/hcs_building_room_master_view_popup_segment';
import { useBuildingSection } from "../hcs_building_room_bed_setup_form/hcs_building_room_bed_setup_section_store";
import { useQuery } from "@tanstack/react-query";
import { GetRoomListEP } from "@acutech_WEP_MASTER/HCS/hcs_roomsWEB/hcs_roomsWEB";
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import SaveIcon from '@mui/icons-material/Save';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import { CSSEditIconBtn1, CSSListTextStyleTitle1, CSSTableHeader1 } from "@acutech_appearance/customStyle";
const initValues = {

}
const Hcs_building_room_list_segment = (
    {
        ref,
        ...props
    }: IRoomProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues,
    });
    const {
        getValues, reset, handleSubmit, watch, setValue, control, register, formState: { isValid: fromIsValid },
    } = formMethods;
    const [stripe, setStripe] = React.useState("odd");
    const roomStore = useBuildingSection();
    const sectionDetails = roomStore.getSectionDetailsByIndex(Number(props?.buildingIndex), Number(props?.floorIndex));
    const storeRoomList = React.useMemo(() =>
        roomStore.getRoomDetailsByIndex(Number(props?.buildingIndex), Number(props?.floorIndex), Number(props?.sectionIndex)),
        [roomStore.getRoomDetailsByIndex]);
    const vSelectedSection = props?.sectionIndex !== null && props?.sectionIndex !== undefined ?
        roomStore.getSectionDetailsByIndex(Number(props?.buildingIndex), Number(props?.floorIndex))[props?.sectionIndex] : ""
    const vBuilding = roomStore.getBuildingDetails()[props?.buildingIndex]
    const fIndex = roomStore.getFloorDetails().filter(x => x.building_reference_id === vBuilding?.building_reference_id)
    const selectedFloorIndex = fIndex[Number(props?.floorIndex)]
    const sData = roomStore.getSectionDetails().filter(x => x.floor_reference_id === selectedFloorIndex?.floor_reference_id)
    const selectedSectionIndex = sData[Number(props?.sectionIndex)]
    const saveVisible = storeRoomList?.filter(x => x.room_id === 0)
    const tab_room_master = props?.tab_room_master
    const tab_room_list = props?.tab_room_list
    const columns = tab_room_list?.columns
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    const [viewOpen, setViewOpen] = React.useState<boolean>(false);
    const [viewIndex, setViewIndex] = React.useState<number | null>(null)
    const [open, setOpen] = React.useState<boolean>(false);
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
        setViewIndex(index)
    }
    const handleRowClick = (index: number) => {
        setEditIndex(index)
        props?.handleOnSelectRoom(index)
    };
    const handleOnEditClick = () => {
        setIsEditing(!isEditing);
    };
    const handleOnUpdateClick = async () => {
        const refetchWrapper = async () => {
            await roomListRefetch();
        };
        await props?.handleOnRoomSave(refetchWrapper)
        setIsEditing(!isEditing);
    };
    const handleOnCancelClick = () => {
        setIsEditing(!isEditing);
    }


    const { data: roomList, refetch: roomListRefetch } = useQuery({
        queryKey: ['roomListKey', selectedSectionIndex?.floor_section_id, true],
        enabled: selectedSectionIndex?.floor_section_id > 0,
        queryFn: async () => {
            return await GetRoomListEP(selectedSectionIndex?.floor_section_id, true)
        },
    })
    console.log("roomLists", roomList?.data)
    React.useEffect(() => {
        if (roomList?.data) {
            roomStore.setBulkRoomDetails(Number(props?.buildingIndex), Number(props?.floorIndex), Number(props.sectionIndex), roomList?.data)
        }

    }, [roomList?.data])

    return (
        <FormProvider {...formMethods}>
            <LayoutSet2 title='Room List' expanded={true}
                widgetIcon={<MeetingRoomIcon sx={{ color: '#007475' }}></MeetingRoomIcon>}
                subtitle={`${vSelectedSection && typeof vSelectedSection === 'object' ?
                    `${vSelectedSection.txt_section_name ? vSelectedSection.txt_section_name : ""}
                    ${vSelectedSection.txt_section_name ? `|` : ""}` : ""}
                  Count : ${storeRoomList && storeRoomList.length > 0 ? storeRoomList.length : 0}`}

                toolbar={
                    <Box about="accordionToolbarContainer">
                        <Stack about="accordionToolbarContainer" spacing={1} direction="row"
                            sx={{
                                display: "flex", alignItems: "center",
                                height: "100%"
                            }}>

                            {(isEditing && storeRoomList && storeRoomList.length > 0) && (
                                <Button color="danger" variant="soft" startDecorator={<CloseIcon />}
                                    onClick={handleOnCancelClick}>Cancel</Button>
                            )}
                            {(isEditing || !storeRoomList) && (
                                <Tooltip title={typeof vSelectedSection === 'object' &&
                                    vSelectedSection?.floor_section_reference_id ? "Add Rooms" : "First Select Section "}>
                                    <span>
                                        <Button startDecorator={<AddIcon fontSize="small" />}
                                            disabled={typeof vSelectedSection === 'object'
                                                && vSelectedSection.floor_section_reference_id ?
                                                false : true
                                            }
                                            onClick={handleAddRow} color="primary" variant="solid"
                                            size='sm'>Add Rooms</Button>
                                    </span>
                                </Tooltip>
                            )}
                            {(storeRoomList && storeRoomList.length !== 0) && (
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
                                        <th scope="col" style={{ width: 140 }} title={`${columns?.lbl_room_building_name?.column_tool_tip}`}>Building Name</th>
                                        <th scope="col" style={{ width: 160 }} title={`Floor Name / Section Name`}>Floor/Section Name</th>
                                        <th scope="col" style={{ width: 70 }} title={`${columns?.lbl_category?.column_tool_tip}`}>
                                            {columns?.lbl_category?.column_display_name_1}
                                        </th>
                                        <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_room_facility?.column_tool_tip}`}>
                                            {columns?.lbl_room_facility?.column_display_name_1}
                                        </th>
                                        <th scope="col" style={{ width: 70 }} title={`${columns?.lbl_Room_number?.column_tool_tip}`}>Room No</th>
                                        <th scope="col" style={{ width: 80 }} title={`${columns?.lbl_room_code?.column_tool_tip}`}>Room Code</th>
                                        <th scope="col" style={{ width: 140 }} title={`${columns?.lbl_room_name?.column_tool_tip}`}>Room Name</th>
                                        <th scope="col" style={{ width: 140 }} title={`${columns?.lbl_room_display_name?.column_tool_tip}`}>Room Display Name</th>
                                        <th scope="col" style={{ width: 70 }} title={`${columns?.lbl_no_of_bed?.column_tool_tip}`}>No Of Bed</th>
                                        <th scope="col" style={{ width: 60 }} title={`${columns?.lbl_status?.column_tool_tip}`}>Status</th>
                                        <th scope="col" style={{ width: 100 }} title={`${columns?.lbl_room_action?.column_tool_tip}`}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {storeRoomList?.map((row: IBuildingRoomDefault, index: number) => (
                                        <tr key={index} onClick={() => handleRowClick(index)} style={{
                                            cursor: 'pointer',
                                            backgroundColor: props?.roomIndex === index ? 'var(--Highlighter-Background)' : '',
                                        }}>
                                            <td data-label={columns?.lbl_room_building_name?.column_display_name_1}>
                                                {row.txt_room_building_name}
                                            </td>
                                            <td data-label={"Floor Name / Section Name"}>
                                                <Stack
                                                    direction={"row"}
                                                    sx={{

                                                        alignItems: "center",
                                                        justifyContent: {
                                                            xs: "flex-end",
                                                            sm: "flex-start",
                                                        },

                                                    }} gap={1}>
                                                    <Box
                                                        sx={{
                                                            display: "inline-flex",
                                                            justifyContent: "start",
                                                            marginTop: "-4px",
                                                            marginBottom: "2px",
                                                        }}
                                                        px={1}
                                                    >

                                                        <Stack
                                                            display="flex"
                                                            pl={0}
                                                            alignItems="flex-start"
                                                            spacing={0.2}
                                                        >
                                                            <Typography
                                                                color="danger"
                                                                sx={{
                                                                    fontSize: {
                                                                        xs: "0.715rem",
                                                                        sm: "0.615rem",
                                                                    },
                                                                    fontWeight: "bold",
                                                                }}
                                                                lineHeight={1.3}
                                                            >
                                                                {row.floor_name}
                                                            </Typography>

                                                            <Box lineHeight={0.5} sx={{ display: "flex", flexDirection: "row" }}>
                                                                <Typography
                                                                    color="neutral"
                                                                    lineHeight={0.8}
                                                                    level="title-md"
                                                                    sx={{
                                                                        whiteSpace: "nowrap",
                                                                        fontSize: {
                                                                            xs: "0.585rem",
                                                                            sm: "0.585rem",
                                                                        },
                                                                    }}
                                                                >
                                                                    {row.section_name}
                                                                </Typography>

                                                            </Box>
                                                        </Stack>
                                                    </Box>
                                                </Stack>
                                            </td>
                                            <td data-label={columns?.lbl_category?.column_display_name_1}>
                                                {row.txt_category}
                                            </td>
                                            <td data-label={columns?.lbl_room_facility?.column_display_name_1}>
                                                {row.txt_facility}
                                            </td>
                                            <td data-label={columns?.lbl_Room_number?.column_display_name_1}>

                                                {row.txt_room_number}
                                            </td>
                                            <td data-label={columns?.lbl_room_code?.column_display_name_1}>
                                                {row.txt_room_code}
                                            </td>
                                            <td data-label={columns?.lbl_room_name?.column_display_name_1}>
                                                {row.txt_room_name}
                                            </td>
                                            <td data-label={columns?.lbl_room_display_name?.column_display_name_1}>
                                                {row.txt_room_display_name}
                                            </td>

                                            <td data-label={columns?.lbl_no_of_bed?.column_display_name_1}>
                                                {row.txt_no_of_bed}
                                            </td>
                                            <td data-label={columns?.lbl_status?.column_display_name_1}>
                                                {row.swt_status === true ? 'Active' : 'Inactive'}
                                            </td>
                                            <td data-label={columns?.lbl_room_action?.column_display_name_1}>

                                                <Stack
                                                    direction={"row"}
                                                    sx={{

                                                        alignItems: "center",
                                                        justifyContent: {
                                                            xs: "flex-end",
                                                            sm: "flex-start",
                                                        },

                                                    }} gap={1}>
                                                    <Typography
                                                        sx={CSSListTextStyleTitle1}>
                                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                                            <Tooltip title={isEditing ? "Edit" : 'First Click On Edit'}>
                                                                <span>
                                                                    <IconButton
                                                                        sx={CSSEditIconBtn1}
                                                                        disabled={isEditing ? false : true}
                                                                        size="sm" onClick={() => handleOnEdit(index)} variant="solid" color="primary">
                                                                        <EditIcon sx={{ ...iconSize_15px }} />
                                                                    </IconButton>
                                                                </span>
                                                            </Tooltip>
                                                            <Button
                                                                sx={{ height: "10px" }}
                                                                size="sm" onClick={() => handleOnView(index)} color="danger" variant="soft" >
                                                                view
                                                            </Button>

                                                        </Box>
                                                    </Typography>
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

            {open && (
                <Hcs_building_room_master_popup_segment tab_room_master={tab_room_master}
                    setOpen={setOpen} addRow={handleAddRow} open={open}
                    sectionIndex={props?.sectionIndex} editIndex={editIndex}
                    floorIndex={Number(props?.floorIndex)}
                    buildingIndex={props?.buildingIndex}
                    mBuildingName={props?.mBuildingName}
                    vBuilding={vBuilding?.txt_building_name}
                    vFloor={selectedFloorIndex?.txt_floor_name}
                    vSection={selectedSectionIndex?.txt_section_name}
                >
                </Hcs_building_room_master_popup_segment>
            )}
            {viewOpen && (
                <Hcs_building_room_master_view_popup_segment viewOpen={viewOpen} setViewOpen={setViewOpen}
                    floorIndex={Number(props?.floorIndex)}
                    buildingIndex={props?.buildingIndex}
                    sectionIndex={Number(props?.sectionIndex)} editIndex={Number(editIndex)}

                ></Hcs_building_room_master_view_popup_segment>
            )}
        </FormProvider >
    )
}
export default React.memo(Hcs_building_room_list_segment);
Hcs_building_room_list_segment.displayName = "Hcs_building_room_list_segment"