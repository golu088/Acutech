"use client";
import * as React from "react";
import { Modal, ModalDialog, DialogTitle, DialogContent, DialogActions, Button, Divider, Stack, ModalClose, Box } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IGetUserWebPageSegmentsEP, ISegmentFunction } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/Isym_job_profiles_masterWEB";

interface IProps {
    open: boolean;
    onClose: () => void;
    segment: IGetUserWebPageSegmentsEP | null;
    onSubmit: (updatedFunctions: ISegmentFunction[]) => void;
    isLoading: boolean
}

const Sym_user_segment_function_popup = ({
    open,
    onClose,
    segment,
    onSubmit,
    isLoading
}: IProps) => {

    const gridRef = React.useRef<AgGridReact>(null);

    const columnDefs = React.useMemo<ColDef[]>(() => [

        {
            headerName: "Sl#",
            width: 60,
            valueGetter: (params) => params.node!.rowIndex! + 1
        },
        {
            headerName: "Function Name",
            field: "function_name",
            flex: 1
        },
        {
            headerName: "Exclude",
            field: "is_exclude",
            width: 100,
            editable: true,
            cellRenderer: "agCheckboxCellRenderer"
        }

    ], []);

    return (
        <Modal open={open} onClose={onClose}>
            <ModalDialog sx={{ width: 520 }}>

                <Stack
                    sx={{
                        justifyContent: { xs: 'center', md: 'start' },
                        '& .MuiDialogTitle-root': {
                            alignSelf: { xs: 'center', md: 'start' },

                        }
                    }}
                >
                    <DialogTitle sx={{ color: "#20a6bb", fontSize: "0.9rem" }}>
                        Segment Exclude Functions | <span style={{color:"black"}}>{segment?.segment_title}</span>
                    </DialogTitle>
                    <ModalClose />
                    <Divider sx={{ mt: "10px" }} />
                </Stack>

                <DialogContent>
                    <Box className="ag-theme-balham" style={{ height: 300 }}>
                        <AgGridReact
                            ref={gridRef}
                            rowData={segment?.segment_functions ?? []}
                            columnDefs={columnDefs}
                            stopEditingWhenCellsLoseFocus
                            gridOptions={{
                                theme: agGridThemeAT,
                            }}
                            rowSelection="single"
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
                    <Button onClick={onClose}>Close</Button>
                    <Button
                    loading={isLoading}
                        onClick={() => {
                            const updated: any[] = [];
                            gridRef.current?.api.forEachNode((node) => {
                                updated.push(node.data);
                            });
                            onSubmit(updated);
                        }}
                    >
                        Submit
                    </Button>
                </DialogActions>
            </ModalDialog>
        </Modal>
    );
};

export default React.memo(Sym_user_segment_function_popup);
