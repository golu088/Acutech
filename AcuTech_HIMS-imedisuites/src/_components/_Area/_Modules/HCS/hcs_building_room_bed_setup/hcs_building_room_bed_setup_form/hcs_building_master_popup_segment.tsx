import * as React from "react";
import { Modal, ModalDialog } from '@mui/joy';
import { IBuildingFormTabDetails } from './Ihcs_building_room_bed_setup_section';
import Hcs_building_master_segment, { IBuildingPopupDefault } from './hcs_building_master_segment';
import { useForm } from "react-hook-form";
interface IProps {
    editIndex: number | null;
    tab_building_master: IBuildingFormTabDetails | undefined
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    addRow: (newRow: IBuildingPopupDefault) => void;
    open: boolean
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>
}
interface ib {
    txt_building_code: string | undefined
}
const initValues: ib = {
    txt_building_code: ""
}
const Hcs_building_master_popup_segment = (props: IProps) => {
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        setFocus,
        register,
        setValue,
        formState: { isValid: fromIsValid },
        trigger
    } = formMethods;
    return (
        <Modal open={props?.open} onClose={() => props?.setOpen(false)} disableRestoreFocus>
            <ModalDialog sx={{ margin: '0', padding: '0', width: '52%', overflow: 'auto' }}>
                {props?.tab_building_master?.tab_visibility && (
                    <Hcs_building_master_segment setOpen={props?.setOpen}
                        editIndex={props?.editIndex}
                        setEditIndex={props?.setEditIndex}
                        addRow={props?.addRow} tab_building_master={props?.tab_building_master}></Hcs_building_master_segment>
                )}
            </ModalDialog>
        </Modal>
    )
}

export default React.memo(Hcs_building_master_popup_segment);
Hcs_building_master_popup_segment.displayName = "Hcs_building_master_popup_segment"
