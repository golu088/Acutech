import * as React from "react";
import { Modal, ModalDialog } from '@mui/joy';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import Hcs_building_floor_master_segment, { IBuildingFloorDefault } from './hcs_building_floor_master_segment';
interface IProps {
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    editIndex: number | null;
    buildingIndex?: number;
    tab_floor_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingFloorDefault) => void;
    open: boolean
    rows?: IBuildingFloorDefault;
    vBuildingNameCode: string | undefined
}

const Hcs_building_floor_master_popup_segment = (props: IProps) => {

    return (
        <Modal open={props?.open} onClose={() => props?.setOpen(false)} disableRestoreFocus>
            <ModalDialog sx={{ margin: '0', padding: '0', width: '50%', overflow: 'auto' }}>
                <Hcs_building_floor_master_segment setOpen={props?.setOpen}
                    vBuildingNameCode={props?.vBuildingNameCode}
                    setEditIndex={props?.setEditIndex}
                    buildingIndex={props?.buildingIndex}
                    editIndex={props?.editIndex}
                    rows={props?.rows}
                    addRow={props?.addRow} tab_floor_master={props?.tab_floor_master} ></Hcs_building_floor_master_segment>
            </ModalDialog>
        </Modal>
    )
}

export default React.memo(Hcs_building_floor_master_popup_segment);
Hcs_building_floor_master_popup_segment.displayName = "Hcs_building_floor_master_popup_segment"
