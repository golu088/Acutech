import * as React from "react";
import { Modal, ModalDialog } from '@mui/joy'
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section'
import Hcs_building_section_master_segment, { IBuildingSectionDefault } from './hcs_building_section_master_segment'
interface IProps {
    vFloor: string | undefined;
    vBuilding: string | undefined;
    buildingIndex: number | undefined;
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
    floorIndex?: number;
    editIndex?: number | null;
    tab_section_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingSectionDefault) => void;
    open: boolean
}

const Hcs_building_section_master_popup_segment = (props: IProps) => {

    return (
        <Modal open={props?.open} onClose={() => props?.setOpen(false)} disableRestoreFocus>
            <ModalDialog sx={{ margin: '0', padding: '0', width: '50%', overflow: 'auto' }}>
                {props?.tab_section_master?.tab_visibility && (
                    <Hcs_building_section_master_segment setOpen={props?.setOpen} addRow={props?.addRow}
                        floorIndex={props?.floorIndex}
                        buildingIndex={props?.buildingIndex}
                        editIndex={props?.editIndex}
                        setEditIndex={props?.setEditIndex}
                        vBuilding={props?.vBuilding}
                        vFloor={props?.vFloor}
                        tab_section_master={props?.tab_section_master}></Hcs_building_section_master_segment>
                )}
            </ModalDialog>
        </Modal>
    )
}

export default React.memo(Hcs_building_section_master_popup_segment);
Hcs_building_section_master_popup_segment.displayName = "Hcs_building_section_master_popup_segment"
