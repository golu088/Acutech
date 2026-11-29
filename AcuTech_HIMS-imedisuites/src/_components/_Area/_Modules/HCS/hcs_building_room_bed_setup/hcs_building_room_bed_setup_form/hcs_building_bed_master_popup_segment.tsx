import * as React from "react";
import { Modal, ModalClose, ModalDialog, ModalOverflow } from '@mui/joy';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import Hcs_building_bed_master_segment, { IBuildingBedDefault } from './hcs_building_bed_master_segment';
import { ImmutableObject } from "@hookstate/core";
import { IBuildingRoomDefault } from "./hcs_building_room_master_segment";
interface IProps {
    vRoom: string | undefined;
    vSection: string | undefined;
    vFloor: string | undefined;
    vBuilding: string | undefined;
    selectedRoomIndex: ImmutableObject<IBuildingRoomDefault>
    sectionIndex: number;
    floorIndex: number;
    buildingIndex: number;
    editIndex: number | null;
    roomIndex?: number | null;
    tab_bed_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingBedDefault) => void;
    open: boolean
    // Add other props if needed
}

const Hcs_building_bed_master_popup_segment = (props: IProps) => {

    return (
        <Modal open={props?.open} onClose={() => props?.setOpen(false)} disableRestoreFocus>
            <ModalOverflow>
                <ModalDialog sx={{ margin: '0', padding: '0', width: '70%' }}>
                    <ModalClose />
                    <Hcs_building_bed_master_segment setOpen={props?.setOpen} addRow={props?.addRow} tab_bed_master={props?.tab_bed_master}
                        buildingIndex={props?.buildingIndex}
                        floorIndex={props?.floorIndex}
                        sectionIndex={props?.sectionIndex}
                        selectedRoomIndex={props?.selectedRoomIndex}
                        roomIndex={props?.roomIndex} editIndex={props?.editIndex}
                        vBuilding={props?.vBuilding}
                        vFloor={props?.vFloor}
                        vSection={props?.vSection}
                        vRoom={props?.vRoom}></Hcs_building_bed_master_segment>
                </ModalDialog>
            </ModalOverflow>

        </Modal>


    )
}

export default React.memo(Hcs_building_bed_master_popup_segment);
Hcs_building_bed_master_popup_segment.displayName = "Hcs_building_bed_master_popup_segment"
