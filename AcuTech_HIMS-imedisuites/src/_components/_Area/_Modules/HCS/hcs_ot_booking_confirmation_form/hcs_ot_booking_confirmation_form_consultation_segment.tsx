import React, { useEffect, useState } from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { v4 as uuidv4 } from "uuid";
import {
  AutocompleteOption,
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Table,
} from "@mui/joy";
import AddIcon from "@mui/icons-material/Add"; //import "@acutech_appearance/responsive_tabel.css";
import {
  Autocomplete,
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
  Option,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useQuery } from "@tanstack/react-query";
import { vGlobalAPIPath } from "../../../../../_webEndPoints/Base/baseEndPoints";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { error } from "console";
import { toast } from "react-toastify";
import {
  IDoctorDetails,
  IconsultationList,
  IconsultationLists,
  Ispecialization,
} from "./Ihcs_ot_booking_confirmation_form";
import { ISegmentTabs } from "./hcs_ot_booking_confirmation_form_section";
interface IProps {
  consultation: IDoctorDetails[];
  columnRules?: ISegmentTabs;
}

const Hcs_ot_booking_confirmation_form_consultation_segment = React.forwardRef(
  (props: IProps, ref) => {
    type Itop100Films = {
      Name: string;
      Id: number;
    };
    console.log("consultation", props?.consultation);
    const cArray: string[] = [];
    const column = props.columnRules?.columns;
    const {
      isLoading: isspecializationLoading,
      error: OtspecializationError,
      data: OtspecializationList,
      isFetching: isproceduredepFetching,
    } = useQuery({
      queryKey: ["consultation", props?.consultation],

      queryFn: async () => {
        return await GetOTspecializationsEP("SPECIALIZATION", "DOC");
      },
    });
    //  const {
    //     isLoading: isdoctoeLoading,
    //     error: OtdoctoeError,
    //     data: employeeList,
    //     isFetching: isdoctoeFetching,
    // } = useQuery({
    //     queryKey: ["GetDoctorsAgainstSpecialization", department_id],

    //     queryFn: async () => {

    //         const vAddValue = OtDepartmentList?.data.find(
    //             (x: any) => x.department_id === department_id
    //         );
    //         department_name = vAddValue?.department_name;
    //         return await GetDoctorsAgainstSpecializationEP("DOC", department_id);
    //     },
    // });

    const formMethods = useForm({
      defaultValues: {
        consultationList: [
          {
            // department: { provider_type_id: "0", specialization_id: "0" },
            ddl_department: { specialization_name: "", specialization_id: 0 },
            doctor: { Name: "", Id: 0 },
            primary: true,
            provider_type_id: 0,
            department_id: 0,
            ot_use_team_id: 0,
            avtar: "",
            doctorList:[]
          },
        ],
      },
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

    const {
      fields: consultationList,
      append: addConsultation,
      remove: removeConsultation,
      update: updateConsultation,
    } = useFieldArray({
      control,
      name: "consultationList",
    });

    //console.log("getValues", getValues());
    React.useEffect(() => {
      //}
      debugger;

      if (props.consultation?.length > 0) {
        setValue("consultationList", []);

        props?.consultation?.map((item: IDoctorDetails, index: number) => {
          // console.log("data11", index);

          updateConsultation(
            index,

            {
              //department: consultationListAll[index].department
              ddl_department: {
                specialization_name: item?.specialization_display_name,
                specialization_id: item?.specialization_id,
              },
              doctor: {
                Id: item.doctor_id,
                Name: item.doctor_name,
              },
              primary: item.is_primary,
              provider_type_id: item.provider_type_id,
              department_id: item.department_id,
              ot_use_team_id: item.ot_use_team_id,
              avtar: item.avtar,
               doctorList:[]
            }
            // { AddConsult }
          );
        });
      } else {
        reset();
      }
      //enabled: !props?.consultationList;
    }, [props.consultation?.length]);

    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          var param = null;
          const valid = validation();
          if (valid === false) {
            toast.warning(`${cArray}  has been duplicates`);
            return false;
          } else if (valid === undefined) {
            return false;
          }
          console.log("OtspecializationListd", param);
          await handleSubmit(
            (param1) => {
              console.log("consultationList", param1?.consultationList);
              param1.consultationList = param1.consultationList.map(
                (item: any) => {
                  const vAddValue = OtspecializationList?.data.find(
                    (x: Ispecialization) =>
                      x.specialization_id ===
                      item.ddl_department.specialization_id
                  );

                  if (vAddValue) {
                    return {
                      ...item,
                      provider_type_id: vAddValue.provider_type_id,
                      department_id: vAddValue.department_id,
                    };
                  } else {
                    item;
                  }
                }
              );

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
          //  }

          return param;
        },
      }),
      [OtspecializationList, handleSubmit, props.consultation]
    );

    //console.log(convertT consultationList.length);
    const consultationListAll = watch("consultationList");

    const validateConsultation = (lastConsultation: any) => {
      debugger;
      if (!lastConsultation.ddl_department.specialization_id) {
        return "Department is required.";
      }
      if (!lastConsultation.doctor.Name || !lastConsultation.doctor.Id) {
        return "Doctor information is required.";
      }

      return null;
    };

    const AddConsult = () => {
      if (consultationListAll?.length > 0) {
        debugger;
        const vdata = consultationListAll;
        const lastConsultation =
          consultationListAll[consultationListAll.length - 1];
        const errorMessage = validateConsultation(lastConsultation);

        if (errorMessage) {
          toast.error(errorMessage);
          return;
        }
      }

      addConsultation({
        ddl_department: { specialization_name: "", specialization_id: 0 },
        doctor: { Name: "", Id: 0 },
        primary: false,
        provider_type_id: 0,
        department_id: 0,
        ot_use_team_id: 0,
        avtar: "",
         doctorList:[]
      });
    };

    const index = 0;

    //console.log("data1111", data1);
    const alertToast = (msg: string, toastType: string = "info") => {
      toast[toastType as "success"](msg);
    };

    // const validation = () => {
    //   if (cArray.length > 0) {
    //     cArray.length = 0;
    //   }
    //   var vv = true;
    //   const List = getValues("consultationList");

    //   if (List.length > 0) {
    //     try {
    //       const ids = new Set<number>();
    //       const duplicates = List.map((item) => {
    //         if (ids.has(item.doctor.Id)) {

    //           vv = false;
    //           return true;

    //         }

    //         else {

    //           ids.add(item.doctor.Id);
    //         }
    //         cArray.push(item.doctor.Name);

    //         return false;
    //       });
    //       console.log("duplicates", duplicates);
    //       return vv;
    //     } catch (error) {
    //       vv = false;
    //       toast.warning(` Surgeon List   not blank`);

    //     }
    //   } else {
    //     alertToast("SurgeonList undefine");
    //     return false;
    //   }

    // };
    // const validation = () => {

    //   let isValid = true;
    //
    //   consultationListAll.map((item, index) => {
    //     consultationListAll.map((items, indexs) => {
    //         if(index != indexs){
    //
    //           if(item.doctor.Id ==items.doctor.Id){
    //             isValid = false;
    //             alertToast("Select doctor");
    //             console.log("map00000000000011",item.doctor,items.doctor)
    //             return
    //           }

    //           console.log("map0000000000001",item.doctor==items.doctor)

    //         }

    //        // indexs++

    //     })
    //     // console.log("map000000000000",item.doctor)
    //     // console.log("map000000000000",consultationListAll[index].doctor.Id)

    //     //index++;
    //   })
    //  return isValid;
    //  }

    const validation = () => {
      if (cArray.length > 0) {
        cArray.length = 0;
      }

      let isValid = true;
      const List = getValues("consultationList");

      if (List && List.length > 0) {
        try {
          const ids = new Set();
          List.forEach((item) => {
            if (ids.has(item.doctor.Id)) {
              isValid = false;
              cArray.push(item.doctor.Name);
            } else {
              ids.add(item.doctor.Id);
            }
          });

          console.log("Duplicates found:", cArray);
          return isValid;
        } catch (error) {
          isValid = false;
          toast.warning(`Surgeon List cannot be blank`);
        }
      } else {
        alertToast("Surgeon List is undefined");
        return false;
      }
    };
    const resetdata = () => {
      //}
      //  }
      reset();
    };

    const resetprimary = (current: number) => {
      consultationList.length !== 1
        ? consultationList.map(
            (item, index) => {
              current !== index
                ? updateConsultation(
                    index,
                    {
                      //department: consultationListAll[index].department
                      ddl_department: consultationListAll[index].ddl_department,
                      doctor: consultationListAll[index].doctor,
                      primary: false,
                      provider_type_id:
                        consultationListAll[index].provider_type_id,
                      department_id: consultationListAll[index].department_id,
                      ot_use_team_id: consultationListAll[index].ot_use_team_id,
                      avtar: consultationListAll[index].avtar,
                       doctorList:[]
                    }
                    // { AddConsult }
                  )
                : updateConsultation(index, {
                    //department: consultationListAll[index].department,
                    ddl_department: consultationListAll[index].ddl_department,
                    doctor: consultationListAll[index].doctor,
                    primary: true,
                    provider_type_id:
                      consultationListAll[index].provider_type_id,
                    department_id: consultationListAll[index].department_id,
                    ot_use_team_id: consultationListAll[index].ot_use_team_id,
                    avtar: consultationListAll[index].avtar,
                     doctorList:[]
                  });
            }
            //console.log("output", item.primary)
          )
        : "";
    };
    console.log("OtspecializationList", OtspecializationList);
    const handleOnDepartmentSelect = (vdata: any, index: number) => {
      debugger;
      console.log("handleOnDepartmentSelect", vdata, index);
    };

    return (
      <LayoutSet1 title={props.columnRules?.tab_display_name_1} subtitle={""}>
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
                <th
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    height: "33px",
                  }}
                >
                  <Box style={{ flex: 1, textAlign: "center" }}>
                    {column?.lib_doctor_details?.column_display_name_1}
                  </Box>

                  <Button
                    size="sm"
                    variant="soft"
                    color="primary"
                    endDecorator={<AddIcon sx={{ ...iconSize_13px }} />}
                    onClick={AddConsult}
                    // sx={{
                    //   minHeight: "1vh",
                    // }}
                  >
                    {column?.lib_doctor_details?.column_display_name_2}
                  </Button>
                </th>
              </tr>
            </thead>
            <tbody>
              {consultationList.map((item, index) => (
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
                              {consultationListAll[index]?.avtar == "" ? (
                                <Avatar
                                  sx={{ bgcolor: "green", color: "white" }}
                                ></Avatar>
                              ) : (
                                <Avatar
                                  sx={{ bgcolor: "green", color: "white" }}
                                >
                                  {consultationListAll[index]?.avtar}
                                </Avatar>
                              )}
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
                                    name={`consultationList.${index}.ddl_department`}
                                    placeholder="-Select-"
                                    label=""
                                  >
                                    {!isspecializationLoading &&
                                      (OtspecializationList != undefined ||
                                        OtspecializationList != null)
                                      ? OtspecializationList?.data?.map(
                                        (data: Ispecialization) => (
                                          <Option key={data.specialization_id} value={data.specialization_id} >{data.specialization_name} </Option>
                                        )
                                      )
                                      : null}
                                  </SelectRF> */}
                                  <AutoCompleteRF<Ispecialization>
                                    name={`consultationList.${index}.ddl_department`}
                                    label={
                                      column?.lib_procedure_name
                                        ?.column_display_name_1
                                    }
                                    onChange={(
                                      event: any,
                                      newValue: number
                                    ) => {
                                      handleOnDepartmentSelect &&
                                        handleOnDepartmentSelect(
                                          newValue,
                                          index
                                        );
                                    }}
                                    //rules={fieldValidations("PROCEDURE NAME")}
                                    isRequired={
                                      column?.lib_procedure_name
                                        ?.column_not_null
                                    }
                                    optionList={
                                      !isspecializationLoading &&
                                      OtspecializationList
                                        ? OtspecializationList?.data
                                        : []
                                    }
                                    // apiFn={() => `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetOTProcedureName?status=true&org_id=5&installation_id=1`}
                                    getOptionLabel={(option: Ispecialization) =>
                                      `${option.specialization_name}`
                                    }
                                    isOptionEqualToValue={(
                                      option: Ispecialization,
                                      value: Ispecialization
                                    ) =>
                                      option.specialization_name ===
                                      value.specialization_name
                                    }
                                    renderOption={(
                                      propss: any,
                                      option: Ispecialization
                                    ) => (
                                      <AutocompleteOption
                                        {...propss}
                                        key={option.specialization_id}
                                      >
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
                                      {!consultationListAll[index]?.primary && (
                                        <MenuItem
                                          onClick={() => resetprimary(index)}
                                        >
                                          {`Make it Primary`}
                                        </MenuItem>
                                      )}
                                      <MenuItem
                                        onClick={() =>
                                          removeConsultation(index)
                                        }
                                      >
                                        Remove
                                      </MenuItem>
                                    </Menu>
                                  </Dropdown>
                                </Grid>
                              </Grid>

                              <AutoCompleteRF<Itop100Films>
                                name={`consultationList.${index}.doctor`}
                                label=""
                                dependency={{
                                  mode:"AUTO",
                                  keys:[["consultationList[]","ddl_department","specialization_id"]],
                                  index:index

                                }}
                                optionList={[]}
                                apiFn={() => {
                                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_doctors/GetDoctorsAgainstSpecialization?specialization_type_code=${"DOC"}&specialization_id=${
                                    consultationListAll[index]?.ddl_department
                                      .specialization_id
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
  }
);
export default React.memo(
  Hcs_ot_booking_confirmation_form_consultation_segment
);
Hcs_ot_booking_confirmation_form_consultation_segment.displayName =
  "Hcs_ot_booking_confirmation_form_consultation_segment";
