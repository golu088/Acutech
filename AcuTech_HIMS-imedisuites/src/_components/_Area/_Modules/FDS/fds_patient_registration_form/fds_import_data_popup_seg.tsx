"use clients";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { KeyboardArrowRight, Save } from "@mui/icons-material";
import * as XLSX from "xlsx";
import {
  Box,
  Button,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  styled,
  SvgIcon,
  Typography,
} from "@mui/joy";
import { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import * as React from "react";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { InsertUpdateRegistrationEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
export interface Isaving {
  issaving: boolean;
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
  isNavigator: boolean;
}
interface IProps {
  openImport: boolean;
  handleImportClose: () => void;
}
const Fds_import_data_popup_seg = (props: IProps) => {
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>();

  const [isValidate, setisValidate] = React.useState(false);
  const [rowData, setRowData] = React.useState([]);
  const gridRef = React.useRef<AgGridReact>(null);
  const [sectionProperties, setSectionProperties] = React.useState<Isaving>({
    issaving: false,
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isNavigator: false,
  });
  const defaultColDef = React.useMemo(
    () => ({
      minWidth: 150,
      flex: 0.2,
      sortable: true,
      filter: true,
    }),
    []
  );

  const VisuallyHiddenInput = styled("input")`
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    bottom: 0;
    left: 0;
    white-space: nowrap;
    width: 1px;
  `;
  const handleValidation = () => {
    if (rowData.length > 0) {
      let isValid = true;
      let errorMessage = "";
      for (let index = 0; index < rowData.length; index++) {
        const item = rowData[index];
        if (!item["txt_first_name"]) {
          isValid = false;
          errorMessage = `Row ${index + 1}: First Name can't be blank.`;
          break;
        }
        if (!item["ddl_salutation_id"]) {
          isValid = false;
          errorMessage = `Row ${index + 1}: Salutation can't be blank.`;
          break;
        }
      }

      if (isValid) {
        setisValidate(true);
      } else {
        setisValidate(false);
        toast.error(errorMessage);
      }
    } else {
      setisValidate(false);
      toast.error("plz add row to validate.");
    }
  };

  const handleFileAsync = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target && e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, {
        type: "binary",
        cellText: false,
        cellDates: true,
      });
      const sheetData: never[] = XLSX.utils.sheet_to_json(
        workbook.Sheets[workbook.SheetNames[0]],
        { header: 0, raw: false, dateNF: "yyyy-mm-dd" }
      );
      setRowData(sheetData);
      if (sheetData.length > 0) {
        const firstRow = sheetData[0];
        const newColDefs: ColDef[] = (Object.keys(firstRow).map((key) => ({
          headerName: key,
          field: key,
          filter: false,
        })) as unknown) as ColDef[];

        const cFinalConDef = [
          {
            headerName: "Sel. All",
            field: "SelectAll",
            checkboxSelection: true,
            headerCheckboxSelection: true,
            filter: false,
          },
          ...newColDefs,
        ];

        setColumnDefs(cFinalConDef);
      }
    }
  };
  const handleOnSave = async () => {
    const selectedNodes = gridRef?.current?.api?.getSelectedNodes();
    const selectedData = selectedNodes?.map((node) => node.data);

    const rowData1 = selectedData?.map((data, index) => {
      return {
        reference_id: uuidv4(),
        patient_id: 0,
        swt_is_abha_verified:
          data?.swt_is_abha_verified == "true" ? true : false,
        ddl_gender_code: data?.ddl_gender_code ?? "",
        ddl_salutation_id: data?.ddl_salutation_id ?? 0,
        dt_date_of_birth: data?.dt_date_of_birth ?? null,
        txt_abha_num: data?.txt_abha_num ?? "",
        txt_abha_address: data?.txt_abha_address ?? "",

        txt_father_name: data?.txt_father_name ?? "",
        txt_first_name: data?.txt_first_name ?? "",
        txt_last_name: data?.txt_last_name ?? "",
        txt_middle_name: data?.txt_middle_name ?? "",
        txt_patient_email: data?.txt_patient_email ?? "",

        txt_spouse_name: data?.txt_spouse_name ?? "",
        img_profile_image: data?.img_profile_image ?? null,
        txt_phone_num: {
          type: "PHONE",
          value: data?.txt_phone_num ?? "",
          dialingCode: "+91",
        },
        ddl_father_salutation_id: data?.ddl_father_salutation_id ?? 0,
        ddl_spouse_salutation_id: data?.ddl_spouse_salutation_id ?? 0,
        txt_emergency_contact_name: data?.txt_emergency_contact_name ?? "",
        ddl_emergency_contact_name_salutation_id:
          data?.ddl_emergency_contact_name_salutation_id ?? 0,
        txt_emergency_contact_number: {
          type: "PHONE",
          value: data?.txt_emergency_contact_number ?? "",
          dialingCode: "+91",
        },
        dt_registration_date: new Date(data?.dt_registration_date ?? ""),
        is_new: data?.is_new == "true" ? true : false,
      };
    });
    const addressData = selectedData?.map((data, index) => {
      return {
        txt_address1: data?.txt_address1 ?? "",
        ddl_city: data?.ddl_city ?? 0,

        patient_address_id: 0,
        txt_location_name: data?.txt_location_name ?? "",

        txt_address2: data?.txt_address2 ?? "",
        txt_address3: data?.txt_address3 ?? "",
        txt_landmark: data?.txt_landmark ?? "",
        ddl_country_id: data?.ddl_country_id ?? 1,
        ddl_state_id: data?.txt_state_id ?? 0,
        ddl_district_id: data?.txt_district_id ?? 0,

        txt_zip_code: data?.txt_pin_code,
        txt_geo_longitude: data?.txt_geo_longitude ?? "",
        txt_geo_latitude: data?.txt_geo_latitude ?? "",
        ddl_address_type_id: data?.ddl_address_type_id ?? 1,
      };
    });
    let request = {
      flag: "",
      json_patientDetails: JSON.stringify(rowData1),
      json_addressDetails: JSON.stringify(addressData ?? []),
      json_additionalDetails: JSON.stringify([]),
      json_documentDetails: JSON.stringify([]),
      json_charge: "",
      web_page_url: window.location.pathname.substring(1),
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 1,
      installation_id: 0,
      org_id: 5,
      json_filter: "",
      patient_image: null,
    };
    try {
      await InsertUpdateRegistrationEP(request).then(async (res) => {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: true,
        }));
        if (res.action == "success") {
          let action = res.action;
          toast[action as "success"](res?.title);

          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
          }));
        } else if (res.action == "error") {
          toast[res.action as "error"](res?.title);

          setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: false,
          }));
        } else if (res.action == "warning") {
          toast.warning(res?.title);
        }
      });
    } catch (error) {
      toast.error("something went wrong");
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };
  return (
    <Modal
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      open={props?.openImport}
      onClose={() => {
        props?.handleImportClose();
        setRowData([]);
        setColumnDefs([]);
      }}
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <ModalDialog size="lg" sx={{ overflow: "auto" }}>
        <DialogTitle sx={{ color: "#20a6bb" }}>{"IMPORT DATA"}</DialogTitle>
        <ModalClose variant="plain" sx={{ m: 1 }} />
        <Divider></Divider>
        <Typography id="modal-desc" textColor="text.tertiary">
          Import the data in the browser
        </Typography>
        <Grid container>
          <Grid sm={8}>
            <Typography sx={{ display: "flex", gap: 65, flexWrap: "wrap" }}>
              <Button
                component="label"
                role={undefined}
                tabIndex={-1}
                variant="outlined"
                color="neutral"
                startDecorator={
                  <SvgIcon>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
                      />
                    </svg>
                  </SvgIcon>
                }
              >
                Upload a file
                <VisuallyHiddenInput
                  type="file"
                  onChange={handleFileAsync}
                  accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                />
              </Button>
            </Typography>
          </Grid>
          <Grid sm={4}>
            <Box sx={{ columnGap: 5, display: "flex" }}>
              <Button
                type="button"
                endDecorator={<KeyboardArrowRight />}
                color="success"
                onClick={handleValidation}
              >
                Validate
              </Button>
              {isValidate === true && (
                <Button
                  startDecorator={<Save />}
                  type="button"
                  loading={sectionProperties.issaving}
                  loadingIndicator="Saving..."
                  onClick={handleOnSave}
                >
                  Save
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
        <Box sx={{ minWidth: "1000px", height: "calc(100vh - 305px )" }}>
          <AgGridReact
            rowSelection="multiple"
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            gridOptions={{
              theme: agGridThemeAT,
            }}
            singleClickEdit
            // suppressLoadingOverlay={true}
          />
        </Box>
      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Fds_import_data_popup_seg);
Fds_import_data_popup_seg.displayname = "Fds_import_data_popup_seg";
