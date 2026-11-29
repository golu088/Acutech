import * as React from "react";
import {
  ICommonPlayground,
  IcomponentsDetails,
} from "./Idms_components_master";
import {
  Box,
  Chip,
  Grid,
  Option,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { useComponentMasterSection } from "./dms_component_master_store";
import WarningIcon from "@mui/icons-material/Warning";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import Dms_component_numeric_vertical_playground from "./dms_component_numeric_vertical_playground";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import {
  CSSLayoutBorder,
  CSSLayoutHover,
  LayoutBGColor,
} from "@acutech_appearance/customStyle";
import { ChipTestStatus } from "@acutech_lib/ChipTestStatus";
import { IDetailsPlagroundFormsColumnsDetails } from "./IDms_components_details";
import { CircularProgress, useMediaQuery } from "@mui/material";
import { IColumnData, IHorizontalData, Iplayground } from "./INumeric_text";
import { SxProps } from "@mui/joy/styles/types";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { useQuery } from "@tanstack/react-query";
import { intervalToDuration } from "date-fns";

interface IProps {
  filterGender: ICommonPlayground | undefined;
  tabIndex: number;
  headerData: IcomponentsDetails | undefined;
  columns?: IDetailsPlagroundFormsColumnsDetails;
  isPending: boolean;
}
interface IDefault {
  filter_data: Iplayground[];
  chk_checkbox: boolean;
}
interface IcolumnCell {
  column: IColumnData;
  celldata: IHorizontalData;
  hindex: number;
  rowIndex: number;
}

const ColumnCell = ({ column, celldata, hindex, rowIndex }: IcolumnCell) => {
  const swtName = column?.swt_name;
  const inputName = `filter_data.${hindex}.horizontal_data.${rowIndex}.${swtName}`;
  if (!swtName) {
    return <td style={{ width: column?.width || 150 }}></td>;
  }
  if (swtName === "swt_status") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <SwitchRF
          size="sm"
          name={inputName}
          disabled
          startDecorator={"Inactive"}
          endDecorator={"Active"}
        />
      </td>
    );
  }

  if (swtName === "swt_is_numeric") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <SwitchRF size="sm" name={inputName} disabled />
      </td>
    );
  }

  if (swtName === "swt_header") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <SwitchRF size="sm" name={inputName} disabled />
      </td>
    );
  }
  if (swtName === "swt_investigation") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_investigation}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_methodology") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_methodology}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_postfix") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_postfix}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_ref_range") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_ref_range}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_result") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_result}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_sl") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <InputRF
              type="number"
              name={inputName}
              label={null}
              value={celldata?.swt_sl ?? 0}
              inputSx={{ minHeight: "80px", height: "80px" }}
              disabled
            ></InputRF>
          </Grid>
        </Grid>
      </td>
    );
  }

  if (swtName === "swt_uom") {
    return (
      <td style={{ width: column?.width || 150 }}>
        <Grid container>
          <Grid xs={12}>
            <CKEditorClientRF
              name={inputName}
              value={celldata?.swt_uom}
              disabled
            />
          </Grid>
        </Grid>
      </td>
    );
  }

  return null;
};

const Dms_numeric_txt_playground_sgm = (props: IProps) => {
  const componentMasterStore = useComponentMasterSection();
  const vSpecial = componentMasterStore?.getSpecialInstructionDta();
  const columns = props?.columns;
  const numerictext = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList(),
    [componentMasterStore?.getNumericTextDataList()]
  );
  const NumerictextData = numerictext.map((x, index) => {
    return { ...x, ...vSpecial[index] };
  });
  const filter = props?.filterGender;
  const initValues = {};
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    clearErrors,
    setValue,
    control,
  } = formMethods;

  const filteredData = React.useMemo(() => {
    let defToDays = 0;
    let defFromDays = 0;

    if (!NumerictextData || !filter) return [];

    return NumerictextData.filter((item) => {
      const genderMatch = (item?.ddl_gender_codes ?? "")
        .split(",")
        .some((gender: string) => filter.ddl_gender_codes === gender);

      const itemAgeFrom = parseInt(item?.txt_age_from ?? "");
      const itemAgeTo = parseInt(item?.txt_age_to ?? "");
      function getAge(dateString: string | number | Date) {
        const age = intervalToDuration({
          start: new Date(),
          end: new Date(dateString),
        });
        return age;
      }
      const curAge =
        Number(getAge(filter?.dt_date_of_birth ?? "")?.years) * 365 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.months) *
          30.416666666666668 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.days);
      if (item?.ddl_age_from_stream === "Year(s)") {
        defFromDays = 365;
      } else if (item?.ddl_age_from_stream === "Month(s)") {
        defFromDays = 30.416666666666668;
      } else if (item?.ddl_age_from_stream === "Day(s)") {
        defFromDays = 1;
      }
      if (item?.ddl_age_to_stream === "Year(s)") {
        defToDays = 365;
      } else if (item?.ddl_age_to_stream === "Month(s)") {
        defToDays = 30.416666666666668;
      } else if (item?.ddl_age_to_stream === "Day(s)") {
        defToDays = 1;
      }

      const checkData =
        itemAgeFrom * defFromDays <= curAge &&
        curAge <= (itemAgeTo + 1) * defToDays - 1;
      return genderMatch && checkData;
    });
  }, [NumerictextData, filter]);
  const { fields: filterData, update: updateProgress } = useFieldArray({
    control,
    name: "filter_data",
  });

  React.useEffect(() => {
    if (filteredData) {
      setValue("filter_data", filteredData as Iplayground[]);
    } else {
      reset();
    }
  }, []);
  const { data: pathologist } = useQuery({
    queryKey: ["pathokey", "PATHO"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "PATHO",
        0,
        "",
        "",
        true,
        5,
        1
      ),
  });

  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded]
  );
  const chkWatchValue = watch(`chk_checkbox`);
  const achkWatchValue = chkWatchValue || expanded;
  const isXs = useMediaQuery("(max-width:740px)");
  if (props?.isPending) {
    return (
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          m: "auto",
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <FormProvider {...formMethods}>
      <Grid container>
        {filterData.length === 1 ? (
          filterData.map((item: Iplayground, index: number) => {
            return (
              <Grid xs={12} sm={12} md={12} key={index}>
                <LayoutSet2
                  sx={
                    {
                      ...CSSLayoutBorder,
                      ...(achkWatchValue ? CSSLayoutHover : {}),
                    } as SxProps
                  }
                  title={
                    <Stack about={"accordionToolbarContainer"}>
                      {isXs && (
                        <Stack
                          sx={{
                            flexDirection: "row",
                            justifyContent: "space-around",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                paddingLeft: "12px",
                                paddingBottom: "5px",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {"21221"}
                            </Typography>
                          </Tooltip>
                          <Chip {...ChipTestStatus("Pending")}>
                            {" "}
                            {"Pending"}{" "}
                          </Chip>
                        </Stack>
                      )}
                      <CheckboxRF
                        name={"chk_checkbox"}
                        label={
                          <Typography
                            level="title-sm"
                            className="id_test_component_display_name"
                            sx={{
                              color:
                                achkWatchValue === true ? "white" : "unset",
                            }}
                          >
                            {" "}
                            {
                              props?.headerData?.txt_test_component_display_name
                            }{" "}
                          </Typography>
                        }
                      ></CheckboxRF>
                      <SelectRF
                        name={"ddl_radiologist"}
                        startDecorator={
                          <Typography
                            className="id_test_component_display_name"
                            level="body-sm"
                          >
                            {" "}
                            {
                              columns?.ddl_pathologist?.column_display_name_1
                            }{" "}
                          </Typography>
                        }
                        placeholder={
                          columns?.ddl_pathologist?.column_place_holder ??
                          "Pathologist"
                        }
                        title={columns?.ddl_pathologist?.column_tool_tip ?? ""}
                        size="sm"
                        slotProps={{
                          listbox: { about: "accordionToolbarContainer" },
                        }}
                      >
                        {pathologist?.data?.map(
                          (data: {
                            employee_id: number;
                            employee_code: string;
                            employee_name: string;
                          }) => (
                            <Option
                              key={data.employee_id}
                              value={data?.employee_name}
                            >
                              {data?.employee_name}
                            </Option>
                          )
                        )}
                      </SelectRF>
                    </Stack>
                  }
                  handleOnExpendChange={handleOnExpendChange}
                  toolbarSx={{ flexGrow: 1 }}
                  headerSx={achkWatchValue === true ? LayoutBGColor : {}}
                  toolbar={
                    <Stack
                      direction="row"
                      sx={{
                        width: "100%",
                        justifyContent: "space-around",
                        alignItems: "center",
                        flexGrow: 1,
                        flexWrap: "wrap",
                        gap: 0.5,
                      }}
                      about={"accordionToolbarContainer"}
                    >
                      <Stack
                        direction="row"
                        sx={
                          isXs
                            ? {
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                              }
                            : {
                                justifyContent: "space-around",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                              }
                        }
                        about={"accordionToolbarContainer"}
                      >
                        <Stack
                          display={"block"}
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "50%" }}
                        >
                          <Tooltip
                            variant="outlined"
                            arrow
                            title={
                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <Typography level="title-sm">
                                  {" "}
                                  {`${columns?.lbl_collected?.column_display_name_1}: 5 hours ago`}{" "}
                                </Typography>
                                <Typography level="title-sm">
                                  {" "}
                                  {`${columns?.lbl_collected_by?.column_display_name_1}: Mr. Aman Kumar`}{" "}
                                </Typography>
                              </Box>
                            }
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.2}
                            >
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  color:
                                    achkWatchValue === true ? "white" : "unset",
                                }}
                              >
                                {" "}
                                {
                                  columns?.lbl_sample_date
                                    ?.column_display_name_1
                                }{" "}
                              </Typography>

                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                  color:
                                    achkWatchValue === true ? "white" : "unset",
                                }}
                              >
                                {" : "}{" "}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "90px",
                                  fontWeight: "bold",
                                  color:
                                    achkWatchValue === true ? "white" : "unset",
                                }}
                              >
                                {new Date().toLocaleDateString()}{" "}
                              </Typography>
                            </Stack>
                          </Tooltip>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                            height={"24px"}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {columns?.lbl_sample_type?.column_display_name_1}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" : "}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "90px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {props?.headerData?.ddl_sample_type}{" "}
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "49%" }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {columns?.lbl_report_date?.column_display_name_1}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {" : "}{" "}
                            </Typography>
                            <DatePickerRF
                              name={"dt_report_date"}
                              sx={{ width: "130px" }}
                            />
                          </Stack>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {
                                columns?.lbl_report_time?.column_display_name_1
                              }{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color: "white",
                              }}
                            >
                              {" "}
                              {" : "}
                            </Typography>
                            <TimePickerRF
                              name={"dt_report_time"}
                              sx={{ width: "130px" }}
                            />
                          </Stack>
                        </Stack>
                      </Stack>

                      {!isXs && (
                        <Stack
                          sx={{
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                paddingLeft: "12px",
                                paddingBottom: "5px",
                                color:
                                  achkWatchValue === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {"092632"}
                            </Typography>
                          </Tooltip>
                          <Chip {...ChipTestStatus("Pending")}>
                            {"Pending"}
                          </Chip>
                        </Stack>
                      )}
                    </Stack>
                  }
                >
                  {item?.tgl_button_numeric_text === "horizontal" && (
                    <Grid xs={12}>
                      <Sheet sx={{ overflowX: "auto" }}>
                        <Table
                          borderAxis="both"
                          size="sm"
                          sx={{
                            minWidth: "1800px",
                          }}
                        >
                          <thead>
                            <tr>
                              {item?.columnsData?.map((column: IColumnData) => {
                                if (column.swt_value === true) {
                                  return (
                                    <th
                                      key={column?.id}
                                      style={{
                                        width: column.width ? column.width : 80,
                                        fontWeight: "bold",
                                      }}
                                    >
                                      {column?.label}
                                    </th>
                                  );
                                }
                                return null;
                              })}
                            </tr>
                          </thead>
                          <tbody>
                            {item?.horizontal_data?.map(
                              (row: IHorizontalData, rowIndex: number) => (
                                <tr key={row?.id}>
                                  {item?.columnsData?.map(
                                    (column: IColumnData, colIndex: number) => {
                                      if (column.swt_value === true) {
                                        return (
                                          <ColumnCell
                                            celldata={row}
                                            key={column.id}
                                            column={column}
                                            rowIndex={rowIndex}
                                            hindex={index}
                                          />
                                        );
                                      }
                                      return null;
                                    }
                                  )}
                                </tr>
                              )
                            )}
                          </tbody>
                        </Table>
                      </Sheet>
                    </Grid>
                  )}
                  {item?.tgl_button_numeric_text === "vertical" && (
                    <Sheet sx={{ overflowX: "auto", height: "350px" }}>
                      <Dms_component_numeric_vertical_playground
                        vertical={item}
                        index={index}
                      />
                    </Sheet>
                  )}
                  {item?.swt_instruction === true &&
                    item.tgl_btn_note_type === "textbox" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <InputRF
                          name={`filter_data.${index}.txt_description_normal`}
                          label={item?.txt_special_instruction_label_normal}
                          disabled
                        ></InputRF>
                      </Grid>
                    )}
                  {item.swt_instruction === true &&
                    item.tgl_btn_note_type === "textarea" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <TextAreaRF
                          name={`filter_data.${index}.txt_description_normal`}
                          minRows={4}
                          label={item?.txt_special_instruction_label_normal}
                          disabled
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {item.swt_instruction === true &&
                    item.tgl_btn_note_type === "editor" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <CKEditorClientRF
                          label={item?.txt_special_instruction_label_normal}
                          name={`filter_data.${index}.txt_description_normal`}
                          disabled
                          items={[
                            "fontFamily",
                            "|",
                            "fontSize",
                            "|",
                            "bold",
                            "|",
                            "italic",
                            "|",
                            "removeFormat",
                          ]}
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  {item.swt_show_remarks === true &&
                    item.tgl_btn_note_type_remarks === "textbox" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <InputRF
                          name={`filter_data.${index}.txt_remark`}
                          label={item?.txt_remarks_label}
                          disabled
                        ></InputRF>
                      </Grid>
                    )}
                  {item.swt_show_remarks === true &&
                    item.tgl_btn_note_type_remarks === "textarea" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <TextAreaRF
                          name={`filter_data.${index}.txt_remark`}
                          minRows={4}
                          label={item?.txt_remarks_label ?? ""}
                          disabled
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {item.swt_show_remarks === true &&
                    item.tgl_btn_note_type_remarks === "editor" && (
                      <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                        <CKEditorClientRF
                          disabled
                          label={item?.txt_remarks_label}
                          name={`filter_data.${index}.txt_remark`}
                          title={"Remarks"}
                          placeholder={"Remarks"}
                          items={[
                            "fontFamily",
                            "|",
                            "fontSize",
                            "|",
                            "bold",
                            "|",
                            "italic",
                            "|",
                            "removeFormat",
                          ]}
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                </LayoutSet2>
              </Grid>
            );
          })
        ) : (
          <>
            <Grid
              container
              xs={12}
              md={12}
              sm={12}
              sx={{
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Stack
                direction="column"
                spacing={0.5}
                sx={{ justifyContent: "center", alignItems: "center" }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    display: "flex",
                    alignItems: "center",
                    color: "#808080",
                  }}
                >
                  <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
                  Unable to generate preview.
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    color: "#8a8383",
                  }}
                >
                  Please check data for selected criteria.
                </Typography>
              </Stack>
            </Grid>
          </>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_numeric_txt_playground_sgm);
Dms_numeric_txt_playground_sgm.displayName = "Dms_numeric_txt_playground_sgm";
