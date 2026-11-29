"use client";
import { Box, Button, DialogActions, DialogContent, DialogTitle, Grid, List, ListItem, Modal, ModalClose, ModalDialog, Stack, Typography } from "@mui/joy";
import * as React from "react";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { Close } from "@mui/icons-material";
import PrintIcon from '@mui/icons-material/Print';
import { useQuery } from "@tanstack/react-query";
import { GetCollectionTestCategoriesListEP } from "@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB";
import { ICollectionTestCategoriesList } from "@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/Idms_sample_collection_headersWEB";
import { containerSpacing1CSS, CSSTiltle1 } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface IProps {
    handleOnOpenPrintBarCode: (vOpen: boolean) => void
    openPrintBarCode: boolean
    BillingId?: number;
    RequisitionId?: number
}
const Dms_patient_sample_collection_print_bar_code_popup_sgm = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    // const [checkedIndex, setCheckedIndex] = React.useState<number | null>(null);

    // const handleCheckboxChange = (index: number | null) => {
    //     setCheckedIndex(checkedIndex === index ? null : index);
    // };
    const handleOnClose = () => {
        props?.handleOnOpenPrintBarCode(false)
    }
    const { data: collectorList, } = useQuery({
        queryKey: ['collector', props?.BillingId ?? '', props?.RequisitionId ?? ''],
        enabled: Number(props?.BillingId || props?.RequisitionId) > 0,
        queryFn: async () =>
            await GetCollectionTestCategoriesListEP(props?.BillingId, props?.RequisitionId ?? '', '', true, 5, 1, '', '')

    });
    const [checkedIndexes, setCheckedIndexes] = React.useState<number[]>([]);

    // Check if all items are checked
    const isAllChecked = collectorList?.data?.length > 0 && checkedIndexes.length === collectorList.data.length;

    const handleCheckboxChange = (index: number) => {
        setCheckedIndexes(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const handleSelectAll = () => {
        if (isAllChecked) {
            setCheckedIndexes([]);
        } else {
            const allIndexes = collectorList?.data?.map((_: any, idx: any) => idx) || [];
            setCheckedIndexes(allIndexes);
        }
    };

    return (
        <React.Fragment>
            <Modal aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                open={props?.openPrintBarCode}
                onClose={() => props?.handleOnOpenPrintBarCode(false)}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ModalDialog
                    size='lg'
                    sx={{
                        maxWidth: 600, width: '100%', ":root": {
                            "--Card-padding": "0px",
                        }
                    }}>
                    <LayoutSet1
                        title="Print Bar Code"

                        sx={{
                            borderRadius: "16px",
                            margin: 0,
                            boxShadow: "none",
                            borderColor: "divider",
                        }}
                    >
                        <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>
                            <Grid xs={12} sm={12} md={12}>
                                {/* <DialogTitle>
                        <Typography textColor='#077263'>Print Bar Code</Typography>
                        <ModalClose variant="plain" sx={{ mt: -1 }} />
                    </DialogTitle>
                    <DialogContent> */}
                                <List>
                                    {/* Header with Select All Checkbox */}
                                    <ListItem>
                                        <Box sx={{ display: "flex", width: "100%", px: 2, alignItems: "center" }}>
                                            <CheckboxRF
                                                name="ckh_1"
                                                checked={isAllChecked}
                                                onChange={handleSelectAll}
                                                sx={{ transform: "scale(0.9)", mr: 1 }}
                                            />
                                            <Typography sx={{ flex: 1, fontWeight: "bold", color: "teal", whiteSpace: "nowrap" }}>
                                                Test Name
                                            </Typography>
                                            <Typography sx={{ width: "30%", fontWeight: "bold", textAlign: "center", whiteSpace: "nowrap" }}>
                                                Category
                                            </Typography>
                                        </Box>
                                    </ListItem>

                                    {/* List Items */}
                                    {collectorList?.data?.map((item: ICollectionTestCategoriesList, index: number) => (
                                        <ListItem
                                            key={index}
                                            sx={{
                                                backgroundColor: checkedIndexes.includes(index) ? "#FFFACD" : "transparent",
                                                alignItems: "flex-start",
                                            }}
                                        >
                                            <Box sx={{ display: "flex", width: "100%", px: 2 }}>
                                                {/* Checkbox */}
                                                <CheckboxRF
                                                    sx={{
                                                        transform: "scale(0.9)",
                                                        margin: 0,
                                                        padding: 0,
                                                    }}
                                                    name={`chk_${index}`}
                                                    checked={checkedIndexes.includes(index)}
                                                    onChange={() => handleCheckboxChange(index)}
                                                />

                                                {/* Test Name */}
                                                <Typography
                                                    sx={{
                                                        ...CSSTiltle1,
                                                        flex: 1,
                                                        whiteSpace: "nowrap",
                                                        overflow: "hidden",
                                                        textOverflow: "ellipsis",
                                                        ml: 1,
                                                    }}
                                                >
                                                    {item?.item_name}
                                                </Typography>

                                                {/* Category */}
                                                <Box
                                                    sx={{
                                                        width: "30%",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        pl: 2,
                                                    }}
                                                >
                                                    <Typography sx={{ ...CSSTiltle1 }} textAlign="center">
                                                        {item?.test_category_name}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </ListItem>
                                    ))}
                                </List>
                            </Grid>
                            {/* </DialogContent>
                    <DialogActions> */}

                            <Grid xs={12} sm={12} md={12}>
                                <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}><Button
                                    color='danger'
                                    variant='soft'
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    startDecorator={<Close />}
                                    onClick={handleOnClose}
                                >{"Close"}</Button>

                                    <Button
                                        color='primary'
                                        // onClick={onHandleSaveBnClick}
                                        sx={{
                                            flexGrow: 1
                                        }}
                                        startDecorator={<PrintIcon />}
                                        variant='soft'>{"Print"}</Button>
                                </Stack>
                            </Grid>
                        </Grid>
                        {/* </DialogActions> */}
                        {/* <Stack sx={{ display: "flex", flexDirection: "row", justifyContent: "center" }}>
                            <Button
                                onClick={handleOnClose}
                                size="sm" startDecorator={<Close sx={iconSize_15px} />} variant="soft" color="danger">Close</Button>
                            <Button startDecorator={<PrintIcon sx={iconSize_15px} />} sx={{ marginLeft: "10px" }}>Print</Button>
                        </Stack> */}
                    </LayoutSet1>
                </ModalDialog>
                {/* </ModalOverflow> */}
            </Modal>
        </React.Fragment >
    )
}
export default React.memo(Dms_patient_sample_collection_print_bar_code_popup_sgm)
Dms_patient_sample_collection_print_bar_code_popup_sgm.displayName = 'Dms_patient_sample_collection_print_bar_code_popup_sgm'
