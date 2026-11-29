
"use Client"
import * as React from 'react';
import { mobileModelCSS } from '@acutech_appearance/customStyle';
import { Button, DialogActions, DialogContent, DialogTitle, Modal, ModalClose, ModalDialog, ModalOverflow, Stack } from '@mui/joy';
import Hcs_req_multi_item_entry_sgm from './hcs_req_multi_item_entry_sgm';
import { IPatientReqDetailsTabDetails, IRequisitionItemWithUom } from '../Ihcs_requisition_internal_section';

export interface Imultilist {
    select_data: IRequisitionItemWithUom[];
}
interface IProps {
    onHandleModalClose: () => void
    MultipleList: (data?: Imultilist) => Promise<void>
    tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
    multidata?: Imultilist
}

interface IItemsRef {
    getData(): Promise<Imultilist>,
    crearAll(): boolean;
}

const Hcs_req_multi_item_entry_popup_sgm = (
    {
        ref,
        onHandleModalClose,
        MultipleList,
        tab_multiple_details_popup_tab,
        multidata
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const regDetailsRef = React.useRef<IItemsRef>(null);
    const column = tab_multiple_details_popup_tab?.columns
    // const [selectedData, setSelectedData] = React.useState<IBillingItemWithUom[]>([]);
    // console.log("selectedData", selectedData);

    const onHandleSaveBnClick = React.useCallback(async () => {
        // onHandleModalClose()
        const data = await regDetailsRef?.current?.getData() as Imultilist
        if (data) {
            // setSelectedData(data.select_data); // Store selected data
            MultipleList(data);
            onHandleModalClose(); // Close the modal after saving
        }
        // MultipleList(data)
    }, []);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            const data = await regDetailsRef.current?.getData()
            return { data };
        },
    }),

    );
    return (
        <Modal
            onClose={onHandleModalClose}
            open>
            <ModalOverflow>
                <ModalDialog
                    size='sm'
                    sx={{ ...mobileModelCSS, padding: 1, margin: 0, }}>
                    <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>{tab_multiple_details_popup_tab?.tab_display_name_1}</DialogTitle>

                    <ModalClose size='md' />
                    {/* <Divider /> */}
                    <DialogContent sx={{
                        width: {
                            xs: '90vw', md: '90vw', lg: '93vw',
                            overflow: 'hidden'
                        }
                    }}>
                        <Hcs_req_multi_item_entry_sgm ref={regDetailsRef} columns={column} selectedData={multidata} />

                    </DialogContent>
                    <DialogActions>
                        <Stack direction={'row'} sx={{
                            flex: '1 1 auto',
                            columnGap: 1
                        }}>
                            {column?.btn_multi_close?.column_visibility && (
                                <Button
                                    color='danger'
                                    variant='soft'
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    onClick={onHandleModalClose}
                                >{column?.btn_multi_close?.column_display_name_1}</Button>)}
                            {column?.btn_multi_submit?.column_visibility && (
                                <Button
                                    color='primary'
                                    onClick={onHandleSaveBnClick}
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    variant='soft' >{column?.btn_multi_submit?.column_display_name_1}</Button>)}
                        </Stack>

                    </DialogActions>
                </ModalDialog >
            </ModalOverflow>
        </Modal >
    )
}

export default React.memo(Hcs_req_multi_item_entry_popup_sgm);
Hcs_req_multi_item_entry_popup_sgm.displayName = "Hcs_req_multi_item_entry_popup_sgm";

