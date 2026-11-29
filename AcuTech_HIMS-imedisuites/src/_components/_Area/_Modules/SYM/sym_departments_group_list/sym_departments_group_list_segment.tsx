"use client";
import * as React from "react";
import {
  IconButton,
  Table,
  Stack,
  Grid,
  Box,
  CircularProgress,
  Link,
  Button,
  Sheet,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import EditIcon from "@mui/icons-material/Edit";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
  CSSEditIconBtn1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import ListIcon from "@mui/icons-material/List";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { ISymDepartmentGroupListTabs } from "./ISym_department_group_list_segment";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
interface IProps {
  onEdit?: (data: IDepartmentGroup) => void;
  handleOnClose: () => Promise<void>;
  DepartmentgroupId: (department_group_id: number) => void;
  currentgroupId?: number;
}
interface IDefaultValue {
  txt_search_key: string;
}

const defaultValue: IDefaultValue = {
  txt_search_key: "",
};
const Sym_departments_group_list_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [modelData, setModelData] = React.useState<IDepartmentGroup>();
  const [selectedDepartmentGroupId, setSelectedDepartmentGroupId] =
    React.useState<number | null>(null);
  const formMethods = useForm<IDefaultValue>({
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
    formState: { isValid: fromIsValid },
  } = formMethods;

  const [open, setOpen] = React.useState<boolean>(false);
  const [stripe, setStripe] = React.useState("odd");
  const [editIndex, setEditIndex] = React.useState<number | null>(null);

  const handleOnEdit = (data: IDepartmentGroup, index: number) => {
    setEditIndex(data.department_group_id);
    if (props?.onEdit) {
      props?.onEdit(data);
    } else {
      setModelData(data);
      setOpen(true);
    }
  };

  // const currentDepartment = React.useCallback((department_group_id: number) => {
  //     if (department_group_id > 0 && department_group_id !== null) {
  //         setEditIndex(department_group_id);
  //         islistReftch()
  //     }

  // }, [editIndex])

  React.useEffect(() => {
    if (props?.currentgroupId) {
      setEditIndex(props?.currentgroupId);
      islistReftch();
    }
  }, [props?.currentgroupId]);

  React.useEffect(() => {
    if (selectedDepartmentGroupId) {
      props?.DepartmentgroupId(selectedDepartmentGroupId);
    }
  }, [selectedDepartmentGroupId]);

  const {
    data: department,
    isLoading: islistLoading,
    refetch: islistReftch,
    isFetching: islistFetching,
  } = useQuery({
    queryKey: ["department_group_listkey"],
    queryFn: async () => {
      const vValues = getValues();
      const jsonFilter = {
        search_key: vValues.txt_search_key,
      };
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "",
        "",
        JSON.stringify(jsonFilter),
      );
    },
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["sym_departments_listKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("sym_departments_group_list");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: ISymDepartmentGroupListTabs | undefined =
    React.useMemo(() => {
      const segmentValues: ISymDepartmentGroupListTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                f_tabs.tab_internal_control_id as unknown as "tab_sym_department_group_list"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      f_tabs?.tab_internal_control_id as unknown as "tab_sym_department_group_list"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as ISymDepartmentGroupListTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as ISymDepartmentGroupListTabs;
      }
    }, [formData]);

  const columns = segmentColValues?.tab_sym_department_group_list?.columns;
  const handleOnSearchClick = async () => {
    await islistReftch();
  };

  const handleOnClear = async () => {
    reset({ ...defaultValue });
    await islistReftch();
    setEditIndex(null);
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        widgetIcon={<ListIcon sx={{ color: "#007475" }}></ListIcon>}
        title={
          segmentColValues?.tab_sym_department_group_list?.tab_display_name_1
        }
        toolbar={
          <Stack
            about="accordionToolbarContainer"
            direction={"row"}
            sx={{ columnGap: 0.1 }}
          >
            <Grid xs={12} sm={6}>
              <InputRF
                label={""}
                name="txt_search_key"
                autoComplete="off"
              ></InputRF>{" "}
            </Grid>
            <Grid xs={12} sm={6}>
              <Box
                sx={{
                  alignSelf: "self-end",
                  display: "flex",
                }}
                gap={0.5}
              >
                <Button
                  color="warning"
                  variant="soft"
                  loading={islistFetching}
                  startDecorator={<SearchIcon sx={iconSize_15px} />}
                  onClick={() => {
                    handleOnSearchClick();
                  }}
                >
                  {"Search"}
                </Button>
                <IconButton
                  sx={{ padding: "5px 10px", height: "28px" }}
                  variant="soft"
                  color="danger"
                  title="Clear"
                  loading={islistLoading}
                  onClick={() => {
                    handleOnClear();
                  }}
                  size="sm"
                >
                  <ClearAllIcon />
                </IconButton>
              </Box>
            </Grid>
          </Stack>
        }
      >
        <Box
          className="box"
          display="flex"
          flexDirection="column"
          borderRadius={"4px"}
          margin={"0 auto"}
        >
          {islistLoading ? (
            <center>
              <CircularProgress
                sx={{
                  "--CircularProgress-size": "20px",
                }}
                size="sm"
                variant="plain"
              />
            </center>
          ) : (
            department?.data &&
            department?.data.length > 0 && (
              <Sheet
                sx={{
                  minHeight: "300px",
                  maxHeight: "400px",
                  overflow: "auto",
                }}
              >
                {" "}
                <Table
                  className="list_table"
                  size="sm"
                  aria-label="striped table"
                  stripe={stripe}
                  borderAxis="both"
                  stickyHeader
                  sx={{ ...CSSTableHeader1 }}
                >
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        style={{ width: 20 }}
                        title={`${columns?.lbl_sl_no?.column_tool_tip}`}
                      >
                        {columns?.lbl_sl_no?.column_display_name_1}
                      </th>
                      <th
                        scope="col"
                        style={{ width: 60 }}
                        title={`${columns?.lbl_department_group_code?.column_tool_tip}`}
                      >
                        {
                          columns?.lbl_department_group_code
                            ?.column_display_name_1
                        }
                      </th>
                      <th
                        scope="col"
                        style={{ width: 70 }}
                        title={`${columns?.lbl_department_group_name?.column_tool_tip}`}
                      >
                        {
                          columns?.lbl_department_group_name
                            ?.column_display_name_1
                        }
                      </th>

                      <th
                        scope="col"
                        style={{ width: 50 }}
                        title={`${columns?.lbl_department_group_display_name?.column_tool_tip}`}
                      >
                        {
                          columns?.lbl_department_group_display_name
                            ?.column_display_name_1
                        }
                      </th>
                      {/* <th scope="col" style={{ width: 50 }} title={`${columns?.lbl_department_group_head?.column_tool_tip}`}>
                                {columns?.lbl_department_group_head?.column_display_name_1}
                            </th> */}
                      <th
                        scope="col"
                        style={{ width: 30 }}
                        title={`${columns?.lbl_status?.column_tool_tip}`}
                      >
                        {columns?.lbl_status?.column_display_name_1}
                      </th>
                      <th
                        scope="col"
                        style={{ width: 20 }}
                        title={`${columns?.lbl_action?.column_tool_tip}`}
                      >
                        {columns?.lbl_action?.column_display_name_1}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {department?.data?.map(
                      (data: IDepartmentGroup, index: number) => (
                        <tr
                          key={data.department_group_id}
                          style={{
                            cursor: "pointer",
                            backgroundColor:
                              editIndex === data.department_group_id
                                ? "var(--Highlighter-Background)"
                                : "",
                          }}
                        >
                          <ColumnAT1 data-label={"SL No"}>
                            {" "}
                            {index + 1}{" "}
                          </ColumnAT1>
                          <ColumnAT1 data-label={"Department Group Code"}>
                            <Link
                              onClick={() => {
                                setSelectedDepartmentGroupId(
                                  data.department_group_id,
                                );
                                // props?.handleOnClose(); // Close the popup
                              }}
                            >
                              {data == undefined
                                ? ""
                                : data.department_group_code}
                            </Link>{" "}
                          </ColumnAT1>
                          <ColumnAT1 data-label={"Department Group Name"}>
                            {data.department_group_name}{" "}
                          </ColumnAT1>
                          <ColumnAT1
                            data-label={"Department group Display Name"}
                          >
                            {data.department_group_display_name}{" "}
                          </ColumnAT1>
                          <ColumnAT1 data-label={"Status"}>
                            {data.status ? "Active" : "Inactive"}{" "}
                          </ColumnAT1>
                          <ColumnAT1 data-label={"Action"}>
                            <IconButton
                              title={"Edit"}
                              sx={CSSEditIconBtn1}
                              onClick={() => {
                                handleOnEdit(data, index);
                              }}
                              size="sm"
                              variant="solid"
                            >
                              <EditIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </ColumnAT1>
                        </tr>
                      ),
                    )}
                  </tbody>
                </Table>
              </Sheet>
            )
          )}
        </Box>

        {/* <Modal open={open} onClose={() => setOpen(false)}>
                    <ModalDialog
                        sx={{ height: '500px', padding: '0', margin: '0', paddingTop: '0px', marginTop: '0px', width: '80%' }}>
                        <Grid >
                            <Sym_departments_group_segment data={modelData} handleOnClose={props?.handleOnClose}
                                currentDepartment={currentDepartment}
                            // islistReftch={islistReftch}
                            ></Sym_departments_group_segment>
                        </Grid>
                    </ModalDialog>
                </Modal> */}
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Sym_departments_group_list_segment);

Sym_departments_group_list_segment.displayName =
  "Sym_departments_group_list_segment";
