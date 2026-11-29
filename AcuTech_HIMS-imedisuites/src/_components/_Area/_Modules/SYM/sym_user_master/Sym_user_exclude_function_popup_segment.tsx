'use client';
import * as React from "react";
import { Box, Button, DialogTitle, DialogContent, DialogActions, Modal, ModalDialog, Stack, Divider, ModalClose } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IExcludedFunctions } from "./Isym_user_master";

interface IProps {
    open: boolean;
    onClose: () => void;
    rowData: IExcludedFunctions[];
    webPageName?: string;
    onSubmit: (data: IExcludedFunctions[]) => void;
    isLoading: boolean
}

const Sym_user_exclude_function_popup_segment = ({
    open,
    onClose,
    rowData,
    webPageName,
    onSubmit,
    isLoading
}: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);

    const columnDefs = React.useMemo<ColDef[]>(() => [
        {
            headerName: "Sl No.",
            width: 60,
            valueGetter: (params) => params.node!.rowIndex! + 1,
            cellStyle: {
                display: "flex",
                justifyContent: "center",
            },
            headerClass: "ag-center-header"
        }
        ,
        {
            headerName: "Function Name",
            field: "function_name",
            flex: 1,
            minWidth: 200
        },
        {
            headerName: "Exclude",
            field: "apply_exclude",
            width: 70,
            editable: true,
            cellRenderer: "agCheckboxCellRenderer",
            valueGetter: (params) => params.data.apply_exclude === 'Y',
            valueSetter: (params) => {
                params.data.apply_exclude = params.newValue ? 'Y' : 'N';
                return true;
            },
            cellStyle: { display: "flex", justifyContent: "center" }
        }
    ], []);

    return (
        <Modal open={open} onClose={onClose}>
            <ModalDialog
                sx={{
                    width: 520,
                    borderRadius: "md",
                    p: 2
                }}
            >

                <Stack
                    sx={{
                        justifyContent: { xs: 'center', md: 'start' },
                        '& .MuiDialogTitle-root': {
                            alignSelf: { xs: 'center', md: 'start' },

                        }
                    }}
                >
                    <DialogTitle sx={{ color: "#20a6bb", fontSize: "0.9rem" }}>
                        Exclude Functions | <span style={{color:"black"}}> {webPageName} </span>
                    </DialogTitle>
                    <ModalClose />
                    <Divider sx={{ mt: "10px" }} />
                </Stack>

                <DialogContent sx={{ mt: 1 }}>
                    <Box
                        className="ag-theme-balham"
                        sx={{
                            height: 300,
                            '& .ag-cell': {
                                borderRight: '1px solid #e0e0e0',
                                borderBottom: '1px solid #e0e0e0',
                            },
                            '& .ag-cell:first-of-type': {
                                borderLeft: '1px solid #e0e0e0',
                            },
                            '& .ag-root-wrapper': {
                                border: '1px solid #d0d7de',
                            }
                        }}
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={rowData}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT }}
                            rowHeight={28}
                            stopEditingWhenCellsLoseFocus
                        />
                    </Box>
                </DialogContent>

                <DialogActions
                    sx={{
                        justifyContent: "center",
                        gap: 1.5,
                        mt: 1,
                        flexDirection: 'row'
                    }}
                >
                    <Button variant="outlined" size="sm" onClick={onClose}>
                        Close
                    </Button>
                    <Button
                        variant="solid"
                        size="sm"
                        loading={isLoading}
                        onClick={() => {
                            const updatedData: IExcludedFunctions[] = [];
                            gridRef.current?.api.forEachNode((node) => {
                                updatedData.push(node.data);
                            });

                            onSubmit(updatedData);
                        }}
                    >
                        Submit
                    </Button>
                </DialogActions>
            </ModalDialog>
        </Modal>

    );
};

export default React.memo(Sym_user_exclude_function_popup_segment);
