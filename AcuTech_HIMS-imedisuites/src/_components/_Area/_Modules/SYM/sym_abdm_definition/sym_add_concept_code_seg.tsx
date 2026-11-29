import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Box, Button, Grid, Stack } from "@mui/joy";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef } from "ag-grid-community";
import FileUploader from "@acutech_lib/FileUploader";
import { Readex_Pro } from "next/font/google";
import {
  GetAbdmDefinitionEP,
  InsertUpdateAbdmDefinitionEP,
} from "@acutech_WEP_GLOBAL/SYM/sym_abdmWEB/sym_abdmWEB";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
interface IDefault {
  ddl_id: string;
  txt_search_key: string;
}
const Sym_add_concept_code_seg = () => {
  const defaultValue: IDefault = {
    ddl_id: "",
    txt_search_key: "",
  };
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const [sectionProperty, setSectionProperties] = React.useState<{
    isSavingLoading: boolean;
  }>({
    isSavingLoading: false,
  });
  const gridRef = React.useRef(null);
  const [rowData, setRowData] = React.useState<any[]>([]);
  const columnDefs: ColDef[] = [
    { headerName: "Sl.No", width: 55, valueGetter: "node.rowIndex + 1" },
    { headerName: "id", field: "id", flex: 1 },
    { headerName: "name", field: "Name", flex: 1 },
    { headerName: "title", field: "title", flex: 1 },
    { headerName: "Definition", field: "definition", flex: 1 },
    { headerName: "Code", field: "code", flex: 1 },
    { headerName: "Display", field: "display", flex: 1 },
    { headerName: "Resource Type", field: "resource_type", flex: 1 },
    { headerName: "URL", field: "url", flex: 1 },
    { headerName: "Status", field: "status", flex: 1 },
    { headerName: "Date", field: "date", flex: 1 },
    { headerName: "Version", field: "version", flex: 1 },
  ];
  const [file, setFile] = React.useState<File | null>(null);
  const normalizeJsonToRows = (json: any) => {
    const dataArray = Array.isArray(json) ? json : [json];

    const rows: any[] = [];

    dataArray.forEach((item) => {
      const concepts = item.concept || [];

      concepts.forEach((c: any) => {
        rows.push({
          id: item.id ?? "",
          name: item.name ?? "",
          title: item.title ?? "",
          code: c.code ?? "",
          display: c.display ?? "",
          resource_type: item.resourceType ?? "",
          url: item.url ?? "",
          status: item.status ?? "",
          definition: item?.definition ?? "",
          date: item.date ?? "",
          version: item?.version ?? "",
        });
      });
    });

    return rows;
  };
  const {
    data: GetAbdmDefinition,
    refetch: refechAbdmDef,
    isLoading: isAbdmLoading,
  } = useQuery({
    queryKey: ["AbdmDefinition"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetAbdmDefinitionEP("", vValues?.txt_search_key, true);
    },
  });
  const [isSearching, setSearching] = React.useState({
    isSearching: false,
    isClearing: false,
  });
  const handleOnSearch = () => {
    setSearching((prev) => ({
      ...prev,
      isSearching: true,
    }));
    refechAbdmDef();
    setSearching((prev) => ({
      ...prev,
      isSearching: false,
    }));
  };

  const handleOnClear = () => {
    setSearching((prev) => ({
      ...prev,
      isClearing: true,
    }));
    reset(defaultValue);
    refechAbdmDef();
    setSearching((prev) => ({
      ...prev,
      isClearing: false,
    }));
  };

  React.useEffect(() => {
    if (GetAbdmDefinition?.data) {
      setRowData(GetAbdmDefinition?.data);
    }
  }, [GetAbdmDefinition?.data]);
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a JSON file");
      return;
    }

    try {
      const fileText = await file.text();
      const jsonData = JSON.parse(fileText);

      const rows = normalizeJsonToRows(jsonData);
      setRowData(rows);
    } catch (err) {
      console.error("Invalid JSON file", err);
      alert("Invalid JSON file");
    }
  };

  const handleOnSave = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));
    const request = {
      flag: "",
      json_abdm_definitions: JSON.stringify(rowData),
      web_page_url: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 0,
      org_id: 0,
      json_filter: "",
    };
    try {
      let res = await InsertUpdateAbdmDefinitionEP(request);
      toast[res.action as "success"](res?.title);
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title="Add / Update Concept Code"
        toolbar={
          <Button
            about="accordionToolbarContainer"
            loading={sectionProperty?.isSavingLoading}
            onClick={() => handleOnSave()}
          >
            Save
          </Button>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid md={4}>
            <SelectRF name="ddl_id" label="ID"></SelectRF>
          </Grid>
          <Grid md={4}>
            <InputRF name="txt_search_key" label="Search"></InputRF>
          </Grid>
          <Grid md={4}>
            <Stack
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 1,
                marginTop: "12px",
              }}
            >
              <Button
                onClick={() => handleOnSearch()}
                loading={isSearching.isSearching || isAbdmLoading}
              >
                Search
              </Button>
              <Button
                onClick={() => handleOnClear()}
                loading={isSearching.isClearing}
              >
                Clear
              </Button>
            </Stack>
          </Grid>
          <Grid md={4}>
            <Button onClick={handleUpload}>Upload</Button>
          </Grid>

          <Grid md={8}>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
            />
          </Grid>
          <Grid md={12}>
            <Box sx={{ height: "80vh" }}>
              <AgGridReact
                rowData={rowData}
                ref={gridRef}
                singleClickEdit
                columnDefs={columnDefs}
                gridOptions={{
                  theme: agGridThemeAT,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};
export default React.memo(Sym_add_concept_code_seg);
Sym_add_concept_code_seg.displayName = "Sym_add_concept_code_seg";
