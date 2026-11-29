//@ts-ignore
'use client';

import React, { forwardRef, useImperativeHandle, useState } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Select,
  MenuItem,
  Typography,
  Box,
  Modal,
  Option,
  ModalDialog,
  Divider,
  Grid,
} from '@mui/joy';
import { AgGridReact } from 'ag-grid-react';
import ExcelJS from 'exceljs';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { mobileModelCSS } from '@acutech_appearance/customStyle';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';

const ExcelPreviewModal = forwardRef((_, ref) => {
  const [open, setOpen] = useState(false);
  const [sheets, setSheets] = useState<Record<string, any[]>>({});
  const [selectedSheet, setSelectedSheet] = useState('');
  const [columnDefs, setColumnDefs] = useState<any[]>([]);
  const [rowData, setRowData] = useState<any[]>([]);
  const [isValidated, setIsValidated] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({
    async uploadFile(file: File) {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.load(await file.arrayBuffer());

      const newSheets: Record<string, any[]> = {};

      workbook.worksheets.forEach((sheet) => {
        // Type cast the method to ensure it's callable
        const rows = (sheet.getSheetValues as unknown as () => any[][])();
        const headers = rows[1]?.slice(1) || [];
        if (!headers.length) return;

        const data: any[] = [];

        for (let i = 2; i < rows.length; i++) {
          const rawRow = rows[i];
          if (!rawRow || !Array.isArray(rawRow)) continue;

          const row = rawRow.slice(1); // skip first column (index 0)
          const obj: any = {};
          headers.forEach((header: any, index: number) => {
            obj[header] = row?.[index] ?? "";
          });
          data.push(obj);
        }

        newSheets[sheet.name] = data;
      });

      const firstSheet = Object.keys(newSheets)[0];
      setSheets(newSheets);
      setSelectedSheet(firstSheet);
      setIsValidated(false);
      setValidationError(null);
      updateGrid(newSheets[firstSheet]);
      setOpen(true);
    },
  }));

  const updateGrid = (data: any[]) => {
    if (!data?.length) return;

    const colDefs = Object.keys(data[0] || {}).map((key) => ({
      headerName: key,
      field: key,
      flex: 1,
    }));

    setColumnDefs(colDefs);
    setRowData(data.filter((x) => typeof x === 'object'));
  };

  const handleSheetChange = (e: any) => {
    const name = e.target.value;
    setSelectedSheet(name);
    updateGrid(sheets[name]);
    setIsValidated(false);
    setValidationError(null);
  };

  const handleValidate = () => {
    const rows = sheets[selectedSheet] || [];
    const allValid = rows.every(
      (row) => row.schedule_check_in && row.schedule_check_out
    );
    if (allValid) {
      setIsValidated(true);
      setValidationError(null);
    } else {
      setValidationError('Some rows have missing schedule check in/out.');
      setIsValidated(false);
    }
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <ModalDialog sx={{ ...mobileModelCSS, padding: "12px" }}>
        <DialogTitle>Excel Preview</DialogTitle>

        <Divider></Divider>

        <DialogContent sx={{ padding: 0, margin: 0 }}>
          <Box
            sx={{
              width: {
                xs: "100vw",
                md: "45vw",
                lg: "65vw",
              },
              height: "80vh",
            }}
          >
            <Grid container spacing={2}>
              <Grid xs={12}>
                <Box mb={2}>
                  <FormLabelAT>Select Sheet</FormLabelAT>
                  <Select value={selectedSheet} onChange={handleSheetChange}>
                    {Object.keys(sheets).map((name) => (
                      <Option key={name} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Box>
              </Grid>

              <Grid xs={12}>
                <Box
                  className="ag-theme-balham"
                  id="medicineGrid"
                  sx={{
                    width: "100%",
                    height: "calc(100vh - 320px)",
                  }}
                >
                  <AgGridReact
                    rowData={rowData}
                    columnDefs={columnDefs}
                    gridOptions={{
                      theme: agGridThemeAT,
                      suppressColumnVirtualisation: false,
                      suppressRowTransform: true,
                      animateRows: false,
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>

        {validationError && (
          <Typography color="danger" mt={1}>
            {validationError}
          </Typography>
        )}

        <DialogActions>
          <Button onClick={handleValidate} color="warning">
            Validate
          </Button>
          {isValidated && (
            <Button
              onClick={() => alert("Submitted successfully")}
              color="primary"
            >
              Submit
            </Button>
          )}
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </ModalDialog>
    </Modal>
  );
});

export default ExcelPreviewModal;

ExcelPreviewModal.displayName = "ExcelPreviewModal"

