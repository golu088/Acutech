import * as React from 'react';
import { CSSDialogTitle, mobileModelCSS } from '@acutech_appearance/customStyle';
import { Box, Button, DialogActions, DialogContent, DialogTitle, Divider, Modal, ModalClose, 
    ModalDialog, ModalOverflow, Stack } from '@mui/joy';
import Bms_bill_multi_item_entry_sgm from './bms_bill_multi_item_entry_sgm';
import { IBillingItemWithUom } from '../Ibms_billing';
import { IBmsMultipleEntryTabDetails } from '../IBmsBillingColumnFormRules';

interface IProps {
    onHandleModalClose: () => void;
    onHandleSaveClick?:(data:IBillingItemWithUom[] | undefined)=>void;
    tab_multiple_entry?: IBmsMultipleEntryTabDetails | undefined
}


interface IItemsRef {
    getData(): Promise<IBillingItemWithUom[]>,
    crearAll(): boolean;
}

const Bms_bill_multi_item_entry_popup_sgm = ({
    ...props  }: IProps) => {


    const{onHandleModalClose,onHandleSaveClick,tab_multiple_entry} = props;

    const itemRef = React.useRef<IItemsRef>(null);

    const onHandleSaveBnClick = React.useCallback(async () => {
        const data = await itemRef.current?.getData();
        onHandleSaveClick && onHandleSaveClick(data);
    }, []);

    return (
        <Modal
           // onClose={onHandleModalClose}
            open>
            <ModalOverflow>
                <ModalDialog
                    size='sm'
                    sx={{ ...mobileModelCSS, padding: 1, margin: 0, overflow: 'hidden', }}>
                    <DialogTitle sx={CSSDialogTitle}>{tab_multiple_entry?.tab_display_name_1 ?? "Multiple Item Entry"}</DialogTitle>
                    
                    <ModalClose size='lg' onClick={onHandleModalClose} />

                    <DialogContent sx={{
                        width: {
                            xs: '90vw', md: '90vw', lg: '93vw',
                        },
                         overflow: 'hidden',
                    }}>

                        <Bms_bill_multi_item_entry_sgm ref={itemRef}  tab_multiple_entry={tab_multiple_entry}></Bms_bill_multi_item_entry_sgm>

                    </DialogContent>
                    <DialogActions>
                        <Stack direction={'row'} sx={{
                            flex: '1 1 auto',
                            columnGap: 1
                        }}>
                            <Button
                                color='danger'
                                variant='soft'
                                sx={{
                                    flexGrow: 1
                                }}
                                onClick={onHandleModalClose}
                            >CLOSE</Button>
                            <Button
                                color='primary'
                                onClick={onHandleSaveBnClick}
                                sx={{
                                    flexGrow: 1
                                }}
                                variant='soft' >SUBMIT</Button>
                        </Stack>

                    </DialogActions>
                </ModalDialog >
            </ModalOverflow>
        </Modal >
    )
}

export default React.memo(Bms_bill_multi_item_entry_popup_sgm);
Bms_bill_multi_item_entry_popup_sgm.displayName = "Bms_bill_multi_item_entry_popup_sgm";
