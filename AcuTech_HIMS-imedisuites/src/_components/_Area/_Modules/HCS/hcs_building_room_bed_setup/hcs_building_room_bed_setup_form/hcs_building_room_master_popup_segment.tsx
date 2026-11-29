import * as React from "react";
import { Modal, ModalClose, ModalDialog } from '@mui/joy';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import Hcs_building_room_master_segment, { IBuildingRoomDefault } from './hcs_building_room_master_segment';
interface IProps {
    vSection: string | undefined;
    vFloor: string | undefined;
    vBuilding: string | undefined;
    mBuildingName: [];
    floorIndex: number;
    buildingIndex: number;
    editIndex: number | null;
    sectionIndex?: number | null;
    tab_room_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingRoomDefault) => void;
    open: boolean
}

const Hcs_building_room_master_popup_segment = (props: IProps) => {

    return (
        <Modal open={props?.open} onClose={() => props?.setOpen(false)} disableRestoreFocus >
            <ModalDialog sx={{ margin: '0', padding: '0', width: '75%', overflow: 'auto' }}>
                <ModalClose />
                <Hcs_building_room_master_segment setOpen={props?.setOpen} addRow={props?.addRow}
                    tab_room_master={props?.tab_room_master} floorIndex={props?.floorIndex}
                    buildingIndex={props?.buildingIndex}
                    mBuildingName={props?.mBuildingName}
                    editIndex={props?.editIndex} sectionIndex={props?.sectionIndex}
                    vBuilding={props?.vBuilding}
                    vFloor={props?.vFloor}
                    vSection={props?.vSection}></Hcs_building_room_master_segment>
            </ModalDialog>
        </Modal>
    )
}

export default React.memo(Hcs_building_room_master_popup_segment);
Hcs_building_room_master_popup_segment.displayName = "Hcs_building_room_master_popup_segment"
