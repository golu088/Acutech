import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Option,
  Stack,
  Table,
} from "@mui/joy";
import {
  Badge,
  Card,
  Dropdown,
  List,
  ListItem,
  ListItemContent,
  ListItemDecorator,
  Menu,
  MenuButton,
  MenuItem,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { useQuery } from "@tanstack/react-query";
import {
  vGlobalAPIPath,
} from "../../../../../_webEndPoints/Base/baseEndPoints";
import AddIcon from "@mui/icons-material/Add";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { toast } from "react-toastify";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { IDoctorDetails, Ispecialization } from "./Ihcs_ot_booking_confirmation_form";
import { ISegmentTabs } from "./hcs_ot_booking_confirmation_form_section";
interface IProps {
  assistant: IDoctorDetails[];
  columnRules?: ISegmentTabs | undefined;
}
const Hcs_ot_booking_confirmation_form_assistant_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  type Itop100Films = {
    Name: string;
    Id: number;
  };

  const cArray: string[] = [];
  //modify

  const formMethods = useForm({
    defaultValues: {
      assistantList: [
        {
          ddl_department: { specialization_name: "", specialization_id: 0 },
          assistant: { Name: "", Id: 0 },
          primary: true,
          provider_type_id: 0,
          department_id: 1,
          ot_use_team_id: 0,
          avtar: ""
        },
      ],
    },
  });

  type IcheckList = {
    seq: number;
    id: string;
    name: string;
    department: string;
    //doctor_name: string;
  };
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
  const {
    fields: assistantList,
    append: addassistantList,
    remove: removeassistantList,
    update: updateassistantList,
  } = useFieldArray({
    control,
    name: "assistantList",
  });
  const {
    isLoading: isassistantListLoading,
    error: OtassistantListError,
    data: OtassistantList,
    isFetching: isassistantListFetching,
  } = useQuery({
    queryKey: ["assistant"],

    queryFn: async () => {
      return await GetOTspecializationsEP("SPECIALIZATION", "NUR");
    },
  });
  React.useEffect(() => {
    let vGetValue = getValues();
    /// cArray.push(props?.consultationList);

    //}

    if (props.assistant.length > 0) {

      props?.assistant?.map((item: IDoctorDetails, index: number) => {
        // console.log("data11", index);
        debugger
        updateassistantList(
          index,

          {
            //department: consultationListAll[index].department
            ddl_department: {
              specialization_name: item?.specialization_display_name
              , specialization_id: item?.specialization_id
            },
            assistant: {
              Id: item.doctor_id,
              Name: item.doctor_name,
            },
            primary: item.is_primary,
            provider_type_id: item.provider_type_id,
            department_id: item.department_id,
            ot_use_team_id: item.ot_use_team_id,
            avtar: item.avtar
          }
          // { AddConsult }
        );
      })
    } else {
      reset()
    }
    //enabled: !props?.consultationList;
  }, [props.assistant?.length]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = null;
        const valid = validation();
        if (valid === false) {
          toast.warning(`Dr ${cArray}  has been duplicates`);
          return false;
        } else if (valid === undefined) {
          return false;

        }
        await handleSubmit(
          (param1) => {
            //  const OtassistantLists = JSON.parse(OtassistantList);

            param1.assistantList = param1.assistantList.map((item: any) => {
              const vAddValue = OtassistantList?.data.find(
                (x: Ispecialization) => x.specialization_id === item.ddl_department?.specialization_id
              );
              if (vAddValue) {
                return {
                  ...item,
                  provider_type_id: vAddValue.provider_type_id,
                  department_id: vAddValue.department_id
                    ? vAddValue.department_id
                    : 1,
                };
              } else {
                item;
              }
            });
            param = {
              ...param1,
              ...{
                // values,
              },
            };
          },
          (param: any) => {
            toast.error(param[Object.keys(param)[0]].message);
          }
        )();

        return param;
      },
    }),
    [OtassistantList, handleSubmit]
  );
  const validateConsultation = (lastConsultation: any) => {
    debugger
    if (!lastConsultation.ddl_department.specialization_id) {
      return "Department is required.";
    }
    if (!lastConsultation?.assistant?.Name || !lastConsultation.assistant.Id) {
      return "Assistant information is required.";
    }

    return null;
  };

  const assistantListAll = watch("assistantList");
  const Addassistant = () => {


    if (assistantListAll.length > 0) {
      debugger
      const vdata = assistantListAll
      const lastConsultation = assistantListAll[assistantListAll.length - 1];
      const errorMessage = validateConsultation(lastConsultation);

      if (errorMessage) {
        toast.error(errorMessage);
        return;
      }
    }

    addassistantList({
      ddl_department: { specialization_name: "", specialization_id: 0 },
      assistant: { Name: "", Id: 0 },
      primary: false,
      /// details: "",
      provider_type_id: 0,
      department_id: 1,
      ot_use_team_id: 0,
      avtar: ""
    });
  };

  const restprimary = (current: number) => {
    assistantList.map(
      (item, index) => {
        current !== index
          ? updateassistantList(
            index,
            {
              ddl_department: assistantListAll[index].ddl_department,
              assistant: assistantListAll[index].assistant,
              primary: false,
              provider_type_id: assistantListAll[index].provider_type_id,
              department_id: assistantListAll[index].department_id,
              ot_use_team_id: assistantListAll[index].ot_use_team_id,
              avtar: assistantListAll[index].avtar
            }
            // { AddConsult }
          )
          : updateassistantList(index, {
            ddl_department: assistantListAll[index].ddl_department,
            assistant: assistantListAll[index].assistant,
            primary: true,
            provider_type_id: assistantListAll[index].provider_type_id,
            department_id: assistantListAll[index].department_id,
            ot_use_team_id: assistantListAll[index].ot_use_team_id,
            avtar: assistantListAll[index].avtar
          });
      }
      //console.log("output", item.primary)
    );
  };
  const column = props.columnRules?.columns;
  const validation = () => {
    if (cArray.length > 0) {
      cArray.length = 0;
    }

    let isValid = true;
    const List = getValues("assistantList");

    if (List && List.length > 0) {
      try {
        const ids = new Set();
        List.forEach((item) => {
          if (ids.has(item.assistant.Id)) {
            isValid = false;
            cArray.push(item.assistant.Name);
          } else {
            ids.add(item.assistant.Id);
          }
        });

        console.log("Duplicates found:", cArray);
        return isValid;
      } catch (error) {
        isValid = false;
        toast.warning(`Assistant List cannot be blank`);
      }
    } else {
      alertToast("Assistant List is undefined");
      return false;
    }
  };
  console.log("column", column)
  return (
    <LayoutSet1
      title={props.columnRules?.tab_display_name_1}
    //subtitle={props.columnRules?.tab_display_name_1}
    >
      <FormProvider {...formMethods}>
        <Table
          borderAxis="both"
          sx={{
            fontSize: "12px",
          }}
        >
          <thead>
            <tr>
              <th style={{ width: 40, textAlign: "center", height: "30px" }}>
                SL#
              </th>
              <th style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "33px" }}>
                <Box style={{ flex: 1, textAlign: "center" }}>
                  {column?.lib_assistant_details?.column_display_name_1}
                </Box>


                <Button
                  size="sm"
                  variant="soft"
                  color="primary"
                  endDecorator={<AddIcon sx={{ ...iconSize_13px }} />}
                  onClick={Addassistant}
                // sx={{
                //   minHeight: "1vh",
                // }}
                >
                  {column?.lib_assistant_details?.column_display_name_2}
                </Button>
              </th>
            </tr>
          </thead>
          <tbody>
            {assistantList.map((item, index) => (
              <tr key={item.id}>
                <td
                  style={{
                    textAlign: "center",
                    fontWeight: "bold",
                    fontSize: "13px",
                  }}
                >
                  {index + 1}
                </td>
                <td>
                  <Card
                    size="sm"
                    variant="outlined"
                    sx={{
                      padding: "0px",
                      overflow: "hidden",
                    }}
                  >
                    <List size="sm" sx={{ padding: "0.5px" }}>
                      <ListItem>
                        <ListItemDecorator>
                          <Stack>
                            <Badge
                              size="sm"
                              badgeContent={item.primary == true ? "P" : "S"}
                              sx={{
                                fontSize: "10px",
                              }}
                            ></Badge>
                            {assistantListAll[index]?.avtar == "" ? (

                              <Avatar sx={{ bgcolor: "green", color: "white" }}></Avatar>
                            ) : <Avatar sx={{ bgcolor: "green", color: "white" }}>{assistantListAll[index]?.avtar}</Avatar>}
                          </Stack>
                        </ListItemDecorator>

                        <ListItemContent>
                          <Stack
                            marginLeft={"10px"}
                            rowGap={0.5}
                            alignContent={"top"}
                          >
                            <Grid container rowGap={0.5}>
                              <Grid xs={11} sm={11}>
                                {/* <SelectRF
                                  name={`assistantList.${index}.ddl_department`}
                                  placeholder="-Select-"
                                  label=""
                                >
                                  {!isassistantListLoading &&
                                    (OtassistantList != undefined ||
                                      OtassistantList != null)
                                    ? OtassistantList?.data?.map(
                                      (data: Ispecialization) => (
                                        <Option
                                          key={data.specialization_id}
                                          value={data.specialization_id}
                                        >
                                          {data.specialization_name}
                                        </Option>
                                      )
                                    )
                                    : null}
                                </SelectRF> */}
                                <AutoCompleteRF<Ispecialization>
                                  name={`assistantList.${index}.ddl_department`}
                                  //label={column?.lib_procedure_name?.column_display_name_1}
                                  //rules={fieldValidations("PROCEDURE NAME")}
                                  isRequired={column?.lib_procedure_name?.column_not_null}

                                  optionList={
                                    !isassistantListLoading &&
                                      (OtassistantList) ? OtassistantList?.data
                                      : []
                                  }

                                  // apiFn={() => `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetOTProcedureName?status=true&org_id=5&installation_id=1`}
                                  getOptionLabel={(option: Ispecialization) => `${option.specialization_name}`}
                                  isOptionEqualToValue={(option: Ispecialization, value: Ispecialization) => option.specialization_name === value.specialization_name}
                                  renderOption={(propss: any, option: Ispecialization) => (
                                    <AutocompleteOption {...propss} key={option.specialization_id} >
                                      {option.specialization_name}
                                    </AutocompleteOption>
                                  )}
                                  defaultValue={null}
                                ></AutoCompleteRF>
                              </Grid>

                              <Grid xs={1} sm={1}>
                                <Dropdown>
                                  <MenuButton
                                    size="sm"
                                    slots={{
                                      root: IconButton,
                                    }}
                                    slotProps={{
                                      root: {
                                        variant: "plain",
                                        color: "neutral",
                                        sx: { "--IconButton-size": "1.5rem" },
                                      },
                                    }}
                                  >
                                    <MoreVertIcon sx={{ ...iconSize_15px }} />
                                  </MenuButton>
                                  <Menu
                                    size="sm"
                                    sx={{
                                      zIndex: "11111",
                                    }}
                                  >
                                    {!assistantListAll[index].primary && (
                                      <MenuItem
                                        onClick={() => restprimary(index)}
                                      >
                                        {`Make it Primary`}
                                      </MenuItem>
                                    )}
                                    <MenuItem
                                      onClick={() => removeassistantList(1)}
                                    >
                                      Remove
                                    </MenuItem>
                                  </Menu>
                                </Dropdown>
                              </Grid>
                            </Grid>

                            <AutoCompleteRF<Itop100Films>
                              name={`assistantList.${index}.assistant`}
                              label=""
                              optionList={[]}
                              apiFn={() => {

                                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_doctors/GetDoctorsAgainstSpecialization?specialization_type_code=${"NUR"}&specialization_id=${assistantListAll[index].ddl_department?.specialization_id
                                  }`;
                              }}
                              getOptionLabel={(option: Itop100Films) =>
                                `${option.Name}`
                              }
                              isOptionEqualToValue={(
                                option: Itop100Films,
                                value: Itop100Films
                              ) => option.Name === value.Name}
                              renderOption={(
                                propss: any,
                                option: Itop100Films
                              ) => (
                                <AutocompleteOption
                                  {...propss}
                                  key={option.Id}
                                >
                                  {option.Name}
                                </AutocompleteOption>
                              )}
                              defaultValue={null}
                            ></AutoCompleteRF>
                          </Stack>
                        </ListItemContent>
                      </ListItem>
                    </List>
                  </Card>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </FormProvider>
    </LayoutSet1>
  );
};
export default React.memo(Hcs_ot_booking_confirmation_form_assistant_segment);
Hcs_ot_booking_confirmation_form_assistant_segment.displayName =
  "Hcs_ot_booking_confirmation_form_assistant_segment";
function alertToast(arg0: string) {
  throw new Error("Function not implemented.");
}

