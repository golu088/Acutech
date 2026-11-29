"use client";
import * as React from "react";
import * as XLSX from "xlsx";
import { AgGridReact } from "ag-grid-react";
import DMS_antibiotics_form_segment from "./dms_antibiotics_form_segment";
import { QueryObserverResult, useQuery } from "@tanstack/react-query";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import {
  IAntibioticRef,
  IAntibioticsFormTabs,
  IJsonExportArray,
  Isaving,
} from "./Idms_antibiotics_form_section";
import {
  Box,
  Button,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  SvgIcon,
  Typography,
  styled,
} from "@mui/joy";
import CommonSubheaderButton1 from "../../../../_Layouts/CommonSubheaderButton1";
import Dms_antibiotic_medicine_list_segment from "../dms_antibiotic_medicine_list/dms_antibiotic_medicine_list_segment";
import { KeyboardArrowRight } from "@mui/icons-material";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import {
  GetAntibioticMedicineDetailsEP,
  GetAntibioticMedicineListEP,
  InsertUpdateAntibioticMedicineListEP,
} from "@acutech_WEP_MASTER/DMS/dms_antibiotic_medicine_listWEB/dms_antibiotic_medicine_listWEB";
import Save from "@mui/icons-material/Save";
import {
  ISegmentColumnValue,
  ISegmentTabs,
} from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { ColDef } from "ag-grid-community";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { SxProps } from "@mui/joy/styles/types";
import Loader1 from "../../../../_Layouts/Loader1";
import { FormProvider, useForm } from "react-hook-form";
import ReplayIcon from "@mui/icons-material/Replay";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import NavigatorContainer from "../../../_Containers/NavigatorContainer";
import Dms_antibiotics_form_navigator_sgm from "./dms_antibiotics_form_navigator_sgm";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { format } from "date-fns";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
ModuleRegistry.registerModules([AllCommunityModule]);
export type INavigator = {
  getData: () => Promise<QueryObserverResult<Error>>;
};
interface IProps {
  anti_medicine_list_id?: number | null;
  userPermission: IPermissionData | undefined;
}
const DMS_antibiotics_form_section = (props: IProps) => {
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);
  const antibioticRef = React.useRef<IAntibioticRef>(null);
  // const NavigatorRef = React.useRef<INavigator>(null);
  const [vJsonExport, setvJsonExport] = React.useState<
    Record<string, string>[]
  >();
  const [open, setOpen] = React.useState<boolean>(false);
  const [rowData, setRowData] = React.useState([]);
  // console.log("RowData", rowData);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>();
  const [isValidate, setisValidate] = React.useState(false);
  const [MedicineId, setMedicineId] = React.useState(
    props?.anti_medicine_list_id,
  );

  const [sectionProperties, setSectionProperties] = React.useState<Isaving>({
    issaving: false,
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
    isNavigator: false,
  });
  const { SessionUser, isAuthLoading } = useCheckAuthentication();
  const formMethods = useForm({
    mode: "onBlur",
    // defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;
  // const defaultColDef = {
  //   flex: 1,
  // };
  const defaultColDef = React.useMemo(
    () => ({
      minWidth: 150,
      flex: 0.2,
      sortable: true,
      filter: true,
    }),
    [],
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
  const {
    isLoading: isDetailsLoading,
    error: DetailsErrors,
    data: AntibioticsData,
    refetch: Antibioticdataref,
  } = useQuery({
    queryKey: ["AntibioticDetails", MedicineId],
    enabled: Number(MedicineId) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetAntibioticMedicineDetailsEP(MedicineId, true);
    },
  });
  React.useEffect(() => {
    const myEffectFun2 = async () => {
      if (Number(props?.anti_medicine_list_id) > 0) {
        setMedicineId(props?.anti_medicine_list_id);
        Antibioticdataref();
      }
    };
    myEffectFun2();
  }, [props?.anti_medicine_list_id]);
  React.useEffect(() => {
    if (AntibioticsData) {
      setCheckSelected(false);
    }
  }, [AntibioticsData]);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["AntibioticFormDataQueryUQ"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let resForm = await GetUserFormRuleEP(
        "dms_antibiotics_form,dms_antibiotic_medicine_list",
      );
      const formTabs = resForm.data[0].tabs;
      const listTabs = resForm.data[1].tabs;
      const Tabs = { ...resForm.data[0], tabs: [...formTabs, ...listTabs] };
      return Tabs;
    },
  });
  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "AntibioticFormDataQuery",
      "dms__antibiotics_form_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }
  const segmentColValues:
    | IAntibioticsFormTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IAntibioticsFormTabs = {
        tab_antibiotic_list: undefined,
      };
      if (!isFormError && formData) {
        for (const [, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_antibiotic_form"
              ] = f_tabs;
              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_antibiotic_form"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }
        return {
          ...(segmentValues as IAntibioticsFormTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IAntibioticsFormTabs;
      }
    }, [formData]);
  // console.log("formData", formData);

  const {
    isLoading: islistLoading,
    error: medicineListError,
    data: medicineList,
    isFetching: islistFetching,
    isError: isListError,
    isRefetching: isListRefetching,
    refetch: refetchMedicineList,
  } = useQuery({
    queryKey: ["medicine_List"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetAntibioticMedicineListEP(
        "",
        "",
        vValues.txt_search_key,
        vValues.swt_status,
        5,
        1,
      );
    },
  });
  const clearAll = async (p0: boolean) => {
    await antibioticRef.current?.clearAll();
  };

  // React.useEffect(() => {
  //   debugger;
  //   let vJsonExportArray: IJsonExportArray = {};
  //   if (formData) {
  //     const vTab = formData.tabs.find((x: ISegmentTabs) => x.tab_name === 'tab_antibiotic_form');
  //     let vEntries: [string, ISegmentColumnValue][] = Object.entries<ISegmentColumnValue>(vTab.columns);

  //     vEntries = vEntries.sort(x => x[1].column_sequence_no);

  //     for (const [key, value] of vEntries) {
  //       const valueCtrl: ISegmentColumnValue = value as unknown as ISegmentColumnValue;

  //       if (
  //         Boolean(valueCtrl.column_visibility) === true
  //       )
  //         valueCtrl.column_display_name_1 = valueCtrl.column_display_name_1.replace(".#", " number");
  //       vJsonExportArray[valueCtrl?.column_display_name_1] = "";
  //     }
  //     setvJsonExport([vJsonExportArray])
  //   }
  // }, [formData]);

  React.useEffect(() => {
    debugger;
    let vJsonExportArray: IJsonExportArray = {};
    if (formData) {
      const vTab = formData.tabs.find(
        (x: ISegmentTabs) => x.tab_name === "tab_antibiotic_form",
      );
      let vEntries: [string, ISegmentColumnValue][] = Object.entries<
        ISegmentColumnValue
      >(vTab.columns);

      vEntries = vEntries.sort((x) => x[1].column_sequence_no);
      for (const [key, value] of vEntries) {
        debugger;
        const valueCtrl: ISegmentColumnValue = (value as unknown) as ISegmentColumnValue;

        if (Boolean(valueCtrl.column_visibility) === true) {
          valueCtrl.column_display_name_1 = valueCtrl.column_display_name_1.replace(
            ".#",
            " number",
          );
          vJsonExportArray[valueCtrl?.column_display_name_1] =
            valueCtrl?.column_internal_control_id;
        }
      }
      // vJsonExportArray["Valid Status"] = "";
      // vJsonExportArray["Valid Message"] = "";
      setvJsonExport([vJsonExportArray]);
    }
  }, [formData]);

  interface IEntries {
    internal_control_id: string;
    column: ISegmentColumnValue;
  }

  const handleOnSave = async () => {
    debugger;
    setSectionProperties({
      ...sectionProperties,
      issaving: true,
    });

    const vExcelColumnsList =
      rowData && rowData[0] ? Object.keys(rowData[0]) : [];
    const vTab = formData.tabs.find(
      (x: { tab_name: string }) => x.tab_name === "tab_antibiotic_form",
    );
    let vEntries = Object.entries<IEntries>(vTab.columns);

    const mappingList: { column: string; internal_control_id: string }[] = [];
    for (let vColumn of vExcelColumnsList) {
      for (let vEntry of vEntries) {
        const vEntryCtrl: ISegmentColumnValue = (vEntry[1] as unknown) as ISegmentColumnValue;

        if (vEntryCtrl.column_display_name_1 === vColumn) {
          mappingList.push({
            column: vEntryCtrl.column_display_name_1,
            internal_control_id: vEntryCtrl.column_internal_control_id,
          });
        }
      }
    }

    const vFinalList = rowData.map((item) => getmapObject(mappingList, item));

    let json_anti_medicine;

    if (open === false) {
      const data = await antibioticRef.current?.getData();

      if (data === undefined || data === null || data.isValidated === false) {
        setSectionProperties((prev) => ({
          ...prev,
          isSavingLoading: false,
        }));
        return;
      }

      json_anti_medicine = `[{ 
        "anti_medicine_list_id": ${MedicineId}, 
        "txt_anti_medicine_list_code": '${data?.params.txt_anti_medicine_list_code
        }',
        "txt_anti_medicine_list_name": '${data?.params.txt_anti_medicine_list_name
        }',
        "txt_Description": '${data?.params.txt_description}', 
        "swt_status": ${data?.params.swt_status}, 
        "txt_company": '',
        "ddl_company_id": '${data?.params.ddl_company}', 
        "txt_sequence_no": '${data?.params.txt_sequenceno}', 
        "dt_launchdate": '${format(
          data?.params.dt_launchdate as Date,
          "yyyy-MM-dd",
        )}',
        "txt_classification": '${data?.params.ddl_classification}',
        "reference_id": '${data?.params?.reference_id}'
      }]`;
    } else {
      json_anti_medicine = JSON.stringify({ ...vFinalList });
    }

    const jsonObj = {
      json_anti_medicine: json_anti_medicine,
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
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateAntibioticMedicineListEP(jsonObj);
      toast[res.action as "success"](res?.title);
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
        isNavigator: true,
      }));

      if (res.data?.anti_medicine_list_id) {
        if (MedicineId === res.data?.anti_medicine_list_id) {
          await Antibioticdataref();
        } else {
          setMedicineId(res.data?.anti_medicine_list_id);
        }
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
    // try {
    //   const res = await InsertUpdateAntibioticMedicineListEP(jsonObj);
    //   toast[res.action as 'success'](res?.title);

    //   if (res.data?.anti_medicine_list_id) {
    //     setMedicineId(res.data?.anti_medicine_list_id)
    //     // navigatorRefetch()
    //   }

    //   // const action = res.action;
    //   setSectionProperties({
    //     ...sectionProperties,
    //     issaving: false,
    //   })

    //   // if (action === "success") {

    //   //   if (res?.data && res?.data[0]) {
    //   //   }
    //   // }
    //   // toast[action as "success"](res.title);
    // } catch (error) {
    //   debugger;
    //   toast.error("Something went wrong.Please try Again.");
    //   setSectionProperties({
    //     ...sectionProperties,
    //     issaving: false,
    //   })
    // }
  };

  const getmapObject = (
    mappingList: { column: string; internal_control_id: string }[],
    item: never,
  ) => {
    // console.log("item", item);

    let vObj = { reference_id: uuidv4(), anti_medicine_list_id: null };
    for (const subItems of mappingList) {
      vObj[subItems.internal_control_id as "reference_id"] =
        item[subItems.column];
    }
    return vObj;
  };

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const EXPORTEXCEL = async () => {
    let vColName = [];
    // if (vJsonExport && vJsonExport[0]) {
    //   // vColName.push("☐ Checkbox");
    // for (const key in vJsonExport[0]) {

    //   vColName.push(key);
    // }

    //   debugger;
    //   const worksheet = XLSX.utils.json_to_sheet(vJsonExport);

    //   const workbook = XLSX.utils.book_new();
    //   if (!worksheet['!rows']) {
    //     worksheet['!rows'] = [];
    //   }
    //   //  worksheet['!rows'][1] = { hidden: true, };
    //   worksheet['!protect'] = {
    //     password: '123456', // Set your desired password
    //     selectLockedCells: true,
    //     selectUnlockedCells: false,

    //   };

    //   for (let col = 0; col < 3; col++) {
    //     const cell = worksheet[XLSX.utils.encode_cell({ r: 0, c: col })];
    //     if (cell) cell['!locked'] = false;
    //   }

    //   for (let cell in worksheet) {
    //     if (cell[0] === '!') continue; // Skip special properties
    //     const cellAddress = XLSX.utils.decode_cell(cell);
    //     if (cellAddress.r > 0) { // Skip the first row (row 0)
    //       if (!worksheet[cell].s) worksheet[cell].s = {};
    //       worksheet[cell].s.protection = { locked: false };
    //     }
    //   }

    //   XLSX.utils.book_append_sheet(workbook, worksheet, "Dates");
    //   XLSX.utils.sheet_add_aoa(worksheet, [vColName], { origin: "A1" });

    //   XLSX.writeFile(workbook, "FORM DETAILS.xlsx", { compression: true });
    // }
    if (vJsonExport && vJsonExport[0]) {
      const vColName = Object.keys(vJsonExport[0]);
      const worksheet = XLSX.utils.json_to_sheet(vJsonExport);
      const workbook = XLSX.utils.book_new();

      if (!worksheet["!rows"]) {
        worksheet["!rows"] = [];
      }

      worksheet["!protect"] = {
        password: "123456",
        selectLockedCells: true,
        selectUnlockedCells: false,
      };

      // Unlock the first row, first 3 columns.
      for (let col = 0; col < 3; col++) {
        const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
        const cell = worksheet[cellAddress];
        if (cell) {
          cell.s = cell.s || {}; // Concise style object creation
          cell.s.protection = { locked: false };
        }
      }

      // Unlock all rows except the first row.
      Object.keys(worksheet)
        .filter((key) => key[0] !== "!")
        .forEach((cell) => {
          const { r } = XLSX.utils.decode_cell(cell); // Destructure row from cell address
          if (r > 0) {
            worksheet[cell].s = worksheet[cell].s || {}; // Concise style object creation
            worksheet[cell].s.protection = { locked: false };
          }
        });

      XLSX.utils.book_append_sheet(workbook, worksheet, "Dates");
      XLSX.utils.sheet_add_aoa(worksheet, [vColName], { origin: "A1" });
      XLSX.writeFile(workbook, "FORM DETAILS.xlsx", { compression: true });
    }
  };

  // const navigatorRefetch = async () => {
  //   await NavigatorRef.current?.getData();
  // };
  const handleOnClick = async (flag: string) => {
    if (flag == "SAVE") {
      handleOnSave();
      // setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))

      // await antibioticRef.current?.submitData()

      // setSectionProperties((prev) => ({ ...prev, isSavingLoading: false, isNavigator: true }))
    }

    if (flag === "NEW") {
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: true,
        isNavigator: false,
      }));
      window.history.replaceState(null, "", window.location.pathname);
      clearAll(true);
      setCheckSelected(true);
      setSectionProperties((prev) => ({
        ...prev,
        isNewLoading: false,
        isNavigator: false,
      }));
    }

    // if (flag === 'EXPORT') {
    //   EXPORTEXCEL()
    // }

    // if (flag === 'IMPORT') {
    //   setOpen(true)
    // }
  };

  const handleFileAsync = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target && e.target.files && e.target.files[0]) {
      debugger;
      const file = e.target.files[0];
      const data = await file.arrayBuffer();
      const workbook = XLSX.read(data, {
        type: "binary",
        cellText: false,
        cellDates: true,
      });
      const sheetData: never[] = XLSX.utils.sheet_to_json(
        workbook.Sheets[workbook.SheetNames[0]],
        { header: 0, raw: false, dateNF: "yyyy-mm-dd" },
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
          { headerName: "Validate", field: "Validate Msg", filter: false },
        ];

        setColumnDefs(cFinalConDef);
      }
    }
  };

  // const handleValidation = () => {
  //   if (rowData.length > 0) {
  //     setisValidate(true);

  //   } else {
  //     setisValidate(false)
  //     toast.error("Something went wrong.Please try Again.");
  //   }
  // };

  const handleValidation = () => {
    if (rowData.length > 0) {
      let isValid = true;
      let errorMessage = "";
      for (let index = 0; index < rowData.length; index++) {
        const item = rowData[index];
        if (!item["Name"]) {
          isValid = false;
          errorMessage = `Row ${index + 1}: Name can't be blank.`;
          break;
        }
        if (!item["Code"]) {
          isValid = false;
          errorMessage = `Row ${index + 1}: Code can't be blank.`;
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

  const onHandleItemClick = React.useCallback(
    (panti_medicine_list_id: number) => {
      // setMedicineId(panti_medicine_list_id);
    },
    [],
  );
  if (
    isAuthLoading === true ||
    (isFormLoading === true && isFormError === false)
  ) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}
      ></Loader1>
    );
  }
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack sx={{ flexDirection: "column", gap: "12px" }}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperties.isNewLoading,
                        isSaveVisible: getPermission?.add_allowed,
                        isSaveLoading: sectionProperties.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={handleOnClick}
                    >
                      <Grid
                        container
                        spacing={1}
                        justifyContent={"center"}
                        alignItems={"center"}
                      >
                        <Grid
                          display={"flex"}
                          justifyContent={"center"}
                          alignItems={"center"}
                          columnGap={1}
                        >
                          <Button
                            size="sm"
                            onClick={() => setOpen(true)}
                            variant="solid"
                            color="success"
                          >
                            {"IMPORT"}
                          </Button>

                          <Button
                            size="sm"
                            onClick={() => EXPORTEXCEL()}
                            variant="solid"
                            color="primary"
                          >
                            {"EXPORT"}
                          </Button>
                        </Grid>
                      </Grid>
                    </ButtonContainer>
                  </Stack>
                </ActionContainer>
                <Grid
                  key={sectionProperties.sectionKey}
                  container
                  sx={{ ...containerSpacing1CSS }}
                >
                  <Modal
                    aria-labelledby="modal-title"
                    aria-describedby="modal-desc"
                    open={open}
                    onClose={() => {
                      setOpen(false);
                      setRowData([]);
                      setColumnDefs([]);
                    }}
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <ModalDialog
                      // size="lg"   
                      sx={{
                        maxWidth: 1200, width: '100%', ":root": {
                          "--Card-padding": "0px",
                        }
                      }}>
                      {/* <ModalClose variant="plain" sx={{ m: 1 }} />
                      <Typography component="h2" id="modal-title" level="h4" textColor="inherit" fontWeight="lg" mb={1}>
                        IMPORT DATA
                      </Typography>
                      <Divider /> */}
                      {/* <DialogTitle sx={{ color: "#20a6bb" }}>
                        {"IMPORT DATA"}
                      </DialogTitle>
                      <ModalClose variant="plain" sx={{ m: 1 }} />
                      <Divider></Divider> */}
                      <LayoutSet1
                        title="IMPORT DATA"

                        sx={{
                          borderRadius: "16px",
                          margin: 0,
                          boxShadow: "none",
                          borderColor: "divider",
                        }}
                      >
                        <Typography id="modal-desc" textColor="text.tertiary">
                          Import the data in the browser
                        </Typography>
                        <Grid container>
                          <Grid sm={8}>
                            <Typography
                              sx={{ display: "flex", gap: 65, flexWrap: "wrap" }}
                            >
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
                        <Box
                          sx={{
                            minWidth: "1000px",
                            height: "calc(100vh - 305px )",
                          }}
                        >
                          <AgGridReact
                            rowSelection="multiple"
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
                      </LayoutSet1>
                    </ModalDialog>

                  </Modal>

                  {segmentColValues?.tab_antibiotic_form?.tab_visibility && (
                    <Grid xs={12}>
                      <DMS_antibiotics_form_segment
                        AntibioticsData={AntibioticsData?.data}
                        anti_medicine_list_id={MedicineId}
                        tab_antibiotic_form={
                          segmentColValues?.tab_antibiotic_form
                        }
                        ref={antibioticRef}
                      // navigatorRefetch={navigatorRefetch}
                      ></DMS_antibiotics_form_segment>
                    </Grid>
                  )}
                  {segmentColValues?.tab_antibiotic_list?.tab_visibility && (
                    <Grid sm={12} xs={12} md={12}>
                      <Dms_antibiotic_medicine_list_segment
                        tab_antibiotic_list={
                          segmentColValues?.tab_antibiotic_list
                        }
                        isLoading={islistLoading}
                        medicineList={medicineList}
                      ></Dms_antibiotic_medicine_list_segment>
                    </Grid>
                  )}
                </Grid>
              </Stack>
            </ErrorBoundary>
            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Dms_antibiotics_form_navigator_sgm
                  onHandleItemClick={onHandleItemClick}
                  //  ref={NavigatorRef}
                  sectionProperty={sectionProperties.isNavigator}
                  checkSelected={checkSelected}
                  sec_anti_medicine_list_id={MedicineId}
                ></Dms_antibiotics_form_navigator_sgm>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(DMS_antibiotics_form_section);
DMS_antibiotics_form_section.displayName = "DMS_antibiotics_form_section";
