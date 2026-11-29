import * as React from "react";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import {
  AutocompleteOption,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  ChipDelete,
  DialogTitle,
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Option,
  Stack,
  Tab,
  tabClasses,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/joy";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";

import AddIcon from "@mui/icons-material/Add";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetRequestServiceOrgWiseEP } from "@acutech_WEP_GLOBAL/MSM/msm_servicesWEB/msm_servicesWEB";
import {
  IProviderType,
  IRegistrationFormTabDetails,
} from "./Iems_employee_master_form_rule";
import { toast } from "react-toastify";
import { GetInclusionExclusionsEP } from "@acutech_WEP_GLOBAL/SYM/sym_service_inclusion_exclusionsWEB/sym_service_inclusion_exclusionsWEB";
import { v4 as uuidv4 } from "uuid";
import { useEMPSection } from "./ems_employee_master_form_section_store";

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Popper,
} from "@mui/material";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { unset } from "lodash";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";

interface IDefaultValue {
  atc_specializations: Idegrees[];
  ddl_request_service_id: number;
  employee_service_list: Iservicelist[];
}
interface Iservicelist {
  service_name: string;
  ddl_request_service_id: number;
  reference_id: string;
  atc_inclusions: any;
  atc_exclusion: any;
  employee_reference_id: string;
  employee_id: number;
  employee_service_id: number;
}
interface EmployeeSpecialization {
  emp_specialization_id: number;
  employee_id: number;
  specialization_id: number;
  sequence_number: number;
  default_specialization: null | boolean;
  code: string;
  specialization_type_id: number;
  specialization_name: string;
  specialization_display_name: string;
  descriptions: string;
  status: number;
}
type Idegrees = {
  specialization_id: number;
  specialization_name: string;
  emp_specialization_id: number;
  // reference_id: string
  // emp_degree_id: number
};
type Iexclusion = {
  service_inclusion_id: number;
  exclusion_service_name: string;
  //reference_id: string
  // emp_degree_id: number
};

type Iinclusio = {
  service_inclusion_id: number;
  inclusion_service_name: string;
  //reference_id: string
  // emp_degree_id: number
};
interface EmployeeService {
  employee_service_id: number;
  txt_sequence_no: null | string;
  ddl_request_service_id: number;
  employee_id: number;
  service_name: string;
  atc_inclusions: any;
  atc_exclusions: any;
}

interface ServiceInclusion {
  service_inclusion_id: number;
  inclusion_service_name: string;
}

interface ServiceExclusion {
  service_inclusion_id: number;
  exclusion_service_name: string;
}
interface ATCSpecialization {
  atc_specializations: EmployeeSpecialization[];
  employee_service_list: Iservicelist[];
}
interface Iprops {
  providerTypes: IProviderType;
  tab_service_and_specialization: IRegistrationFormTabDetails | undefined;
  employeeId: number;
  atc_specializations: any;
  // employee_service_list:Iservicelist[]
  handleOnUpadte: () => Promise<string | undefined>;
  admissionloading?: boolean;
}
const EMS_employee_services_sgm = ({
  ref,
  handleOnUpadte,

  ...Props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const employeeSectionStore = useEMPSection();
  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const [serviceList, setserviceList] = React.useState<any[]>([]);
  const [removeService, setRemoveService] = React.useState({
    isPopper: false,
    removeIndex: 0,
  });

  const providerTypes = Props?.providerTypes;
  const column = Props?.tab_service_and_specialization?.columns;

  const defaultValue: IDefaultValue = {
    atc_specializations: [],
    ddl_request_service_id: 0,
    employee_service_list: [],
  };

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setFocus,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    fields: employee_service_list,
    prepend: preAddService,
    append: addService,

    remove: removeAddService,
    update: updateAddService,
  } = useFieldArray({
    control,
    name: "employee_service_list",
  });

  const {
    isLoading: isRequestServiceLoading,
    error: requestServiceError,
    data: requestServiceList,
    isFetching: requestServiceFetching,
  } = useQuery({
    queryKey: ["GetRequestServiceOrgWise", providerTypes?.provider_type_id],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetRequestServiceOrgWiseEP(
        providerTypes?.provider_type_id,
        true,
        3,
        5
      ),
  });

  const {
    isLoading: isInclusionLoading,
    error: inclusionError,
    data: inclusionList,
    refetch: sInclusionref,
    isFetching: inclusionFetching,
  } = useQuery({
    queryKey: ["EXCLUSION"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let vdata = getValues();
      return await GetInclusionExclusionsEP(
        "EXCLUSION",
        providerTypes?.provider_type_id,
        vdata?.ddl_request_service_id,
        true,
        8,
        13
      );
    },
  });

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;
      let vatc_specializations = watch("atc_specializations");
      let Vemployee_service_list = watch("employee_service_list");

      const Vemployee_reference_id = employeeSectionStore.getdependentInfoByIndex(
        0
      );
      if (vatc_specializations.length > 0) {
        let updatedAtcSpecializations = [];
        updatedAtcSpecializations = vatc_specializations.map(
          (specialization) => ({
            ...specialization,
            reference_id: uuidv4(),
            employee_reference_id: Vemployee_reference_id.reference_id,
            employee_id: Props?.employeeId ? Props?.employeeId : 0,

            emp_specialization_id: specialization?.emp_specialization_id ?? 0,
          })
        );

        setValue("atc_specializations", updatedAtcSpecializations);
      }

      if (Vemployee_service_list.length > 0) {
        const updatedAtcSpecializationslist = Vemployee_service_list.map(
          (specialization) => ({
            ...specialization,
            reference_id: uuidv4(),
            employee_reference_id: Vemployee_reference_id.reference_id,
            employee_id: Props?.employeeId ? Props?.employeeId : 0,

            ddl_request_service_id: specialization?.ddl_request_service_id ?? 0,
          })
        );

        setValue("employee_service_list", updatedAtcSpecializationslist);
      }

      let params: IDefaultValue = defaultValue;

      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          isValidated = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated, params };
    },

    clearAll: async () => {
      debugger;
      reset({ ...defaultValue });
         setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
        
      }));
    
    },
  }));

  React.useEffect(() => {
    if (requestServiceFetching) {
      reset({ ...defaultValue });
    }
  }, [providerTypes?.provider_type_id]);

  React.useEffect(() => {
    if (Props?.atc_specializations) {
      debugger;
      employee_service_list.length = 0;
      const jJson = Props?.atc_specializations;

      const vServicedata = JSON.parse(jJson);
      setValue("atc_specializations", vServicedata?.atc_specializations);
      // reset({
      //    "atc_specializations":vServicedata?.atc_specializations,
      //  "employee_service_list":vServicedata?.employee_service_list
      // })

      vServicedata?.employee_service_list.forEach((service: Iservicelist) => {
        //const  Vemployee_reference_id=employeeSectionStore.getdependentInfoByIndex(0)

        addService({
          reference_id: uuidv4(),
          employee_reference_id: employeeSectionStore.getdependentInfoByIndex(0)
            .reference_id,
          employee_id: Props?.employeeId ? Props?.employeeId : 0,
          employee_service_id: service?.employee_service_id ?? 0,
          ddl_request_service_id: service?.ddl_request_service_id,
          service_name: service?.service_name,
          atc_inclusions: service?.atc_inclusions ?? [],
          atc_exclusion: service?.atc_exclusion ?? [],
        });
      });
    }
  }, [Props?.atc_specializations]);
  const vatc_specializations = watch("atc_specializations");
  const handleonRemove = () => {
    debugger;

    removeAddService(removeService.removeIndex);
    setRemoveService({ ...removeService, isPopper: false, removeIndex: 0 });
  };

  const handleOnAddService = () => {
    setModelOpen(true);
  };
  const handleOnSubmitservice = () => {
    const vdata = getValues();
    sInclusionref();
    const VrequestService = requestServiceList?.data?.find(
      (x: any) => x.request_service_id === vdata.ddl_request_service_id
    );
    console.log("inclusionList1", inclusionList);
    //requestServiceList.
    const DefaultData: any = {
      ddl_service: vdata.ddl_request_service_id,
      service_name: VrequestService?.request_service_name,
    };
    const vatc_specializations = watch("atc_specializations");

    addService({
      //ddl_provider_type_id:providerTypes?.provider_type_id,
      reference_id: uuidv4(),
      employee_reference_id: employeeSectionStore.getdependentInfoByIndex(0)
        .reference_id,
      employee_id: Props?.employeeId ? Props?.employeeId : 0,
      employee_service_id: 0,
      ddl_request_service_id: vdata.ddl_request_service_id,
      service_name: VrequestService?.request_service_name,
      atc_inclusions: [],
      atc_exclusion: [],
    });
    setserviceList((old) => [...old, DefaultData]);

    setModelOpen(false);
    // reset({"ddl_request_service_id":0})
    setValue("ddl_request_service_id", 0);
  };
  //////////////
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
    isloading:false
  });
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const UpdateButtonRef = React.useRef(null);

  React.useEffect(() => {
    if (Number(Props?.employeeId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    setFocus("atc_specializations");
  }, [Number(Props?.employeeId)]);
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
      
    }
    if (flag === "CANCEL") {
      if (Props?.atc_specializations) {
        debugger;
        employee_service_list.length = 0;
        const jJson = Props?.atc_specializations;

        const vServicedata = JSON.parse(jJson);
        setValue("atc_specializations", vServicedata?.atc_specializations);
        // reset({
        //    "atc_specializations":vServicedata?.atc_specializations,
        //  "employee_service_list":vServicedata?.employee_service_list
        // })

        vServicedata?.employee_service_list.forEach((service: Iservicelist) => {
          //const  Vemployee_reference_id=employeeSectionStore.getdependentInfoByIndex(0)

          addService({
            reference_id: uuidv4(),
            employee_reference_id: employeeSectionStore.getdependentInfoByIndex(
              0
            ).reference_id,
            employee_id: Props?.employeeId ? Props?.employeeId : 0,
            employee_service_id: service?.employee_service_id ?? 0,
            ddl_request_service_id: service?.ddl_request_service_id,
            service_name: service?.service_name,
            atc_inclusions: service?.atc_inclusions ?? [],
            atc_exclusion: service?.atc_exclusion ?? [],
          });
        });
      }
    }
  };

  const handleOnUpdateClick = async () => {
      let valid = true;
       setupdateProperties((prev) => ({
        ...prev,
        
        isloading: true,
      }));
      await handleSubmit(
        (param1: IDefaultValue) => {
          valid = true;
        },
        (param: FieldErrors<IDefaultValue>) => {
          setShouldFocusError(true);
          valid = false;
          const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        },
      )();
      if (valid) {
        let action = await handleOnUpadte();
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));
        setValidProperties((x) => ({
          ...x,
          isValid: true,
          isAction: action === "success" ? "success" : "",
          // isAction: (action)?.toString() ?? ""
        }));
      } else {
        setValidProperties((x) => ({
          ...x,
          isValid: false,
          isAction: "",
        }));
      }
       setupdateProperties((prev) => ({
        ...prev,
        
        isloading: false,
      }));
    };

  const arrowRef = React.useRef(null);
  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: removeService.isPopper,
    //onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const ARROW_WIDTH = 15;
  const ARROW_HEIGHT = 10;
  const arrowX = middlewareData.arrow?.x ?? 0;
  const arrowY = middlewareData.arrow?.y ?? 0;
  const transformX = arrowX + ARROW_WIDTH / 2;
  const transformY = arrowY + ARROW_HEIGHT;
  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);
  const arrowEls = document.querySelectorAll("#floating-offset .arrow");
  const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={Props?.tab_service_and_specialization?.tab_display_name_1}
        toolbar={
          // <Tooltip title={Props?.tab_service_and_specialization?.tab_tool_tip}><IconButton
          //                            onClick={handleOnAddService}
          //                             size="sm"
          //                             variant="soft"
          //                             color="primary"
          //                             aria-label="Add"
          //                             // sx={{
          //                             //     height: "20px",
          //                             //     width: "20px",
          //                             //     minHeight: "1vh",
          //                             // }}
          //                         >
          //                             <AddIcon fontSize="small" />
          //                         </IconButton>
          //                         </Tooltip>

          <Stack direction={"row"} spacing={1}>
            <Button
              size="sm"
              variant="soft"
              color="primary"
              endDecorator={<AddIcon fontSize="small" />}
              onClick={handleOnAddService}
              disabled={updateProperties?.isDisable}
            >
              {Props?.tab_service_and_specialization?.tab_tool_tip}
            </Button>
            {Props?.employeeId > 0 && (
              <UpdateButtonContainer
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                id={Number(Props?.employeeId)}
                P_ButtonSet={{
                  isUpdateVisible: true,
                  isEditVisible: true,
                  isCancelVisible: true,

                   isUpdateLoading: updateProperties?.isloading,
                  // isEditLoading: false,
                  // isCancelLoading: false,
                }}
                is_Disable={segmentDisable}
                is_Valid={{
                    valid: validProperties?.isValid,
                    action: validProperties?.isAction
                }}
                  ref={UpdateButtonRef}
              ></UpdateButtonContainer>
            )}
          </Stack>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} md={12} sm={12}>
            <AutoCompleteRF<Idegrees>
              name={"atc_specializations"}
              label={column?.atc_specialization?.column_display_name_1}
              multiple
              // onBlur={handleOnBlur}
              //optionList={[]
              disabled={updateProperties?.isDisable}
              apiFn={() => {
                return `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_specializations/GetSpecializationProviderWise?provider_type_id=${providerTypes?.provider_type_id}&status=true`;
              }}
              getOptionLabel={(option: Idegrees) =>
                `${option.specialization_name}`
              }
              isOptionEqualToValue={(option: Idegrees, value: Idegrees) =>
                option.specialization_name === value.specialization_name
              }
              renderOption={(propss: any, option: Idegrees) => (
                <AutocompleteOption {...propss} key={option.specialization_id}>
                  {option.specialization_name}
                </AutocompleteOption>
              )}
              defaultValue={null}
            ></AutoCompleteRF>
          </Grid>
          {employee_service_list.length > 0 && (
            <Grid xs={12} md={12} sm={12}>
              <Tabs
                variant="outlined"
                aria-label="Pricing plan"
                // defaultValue={0}

                sx={{
                  // width: 343,

                  borderRadius: "lg",
                  boxShadow: "sm",
                  overflow: "auto",
                }}
                //onChange={(event, newValue) => setPlacement(newValue as typeof placement)}
                // onChange={(e: React.SyntheticEvent | null, val: number | string | null) => {
                //     if (typeof val === 'number') {
                //         handleOnchange(val);
                //     }
                // }}
              >
                <TabList
                  disableUnderline
                  tabFlex={1}
                  sx={{
                    [`& .${tabClasses.root}`]: {
                      fontSize: "sm",
                      fontWeight: "lg",
                      [`&[aria-selected="true"]`]: {
                        color: "primary.500",
                        bgcolor: "background.surface",
                      },
                      [`&.${tabClasses.focusVisible}`]: {
                        outlineOffset: "-4px",
                      },
                    },
                  }}
                >
                  {employee_service_list?.map((x, index: number) => (
                    <Tab
                      disableIndicator
                      variant="soft"
                      key={index}
                      sx={{ flex: "none", scrollSnapAlign: "start" }}
                    >
                      {
                        <Stack>
                          <Stack direction={"row"}>
                            {x.service_name}
                            {x.employee_service_id == 0 && (
                              <Chip
                                size="sm"
                                variant="plain"
                                // sx={{ backgroundColor: 'transparent', display:x.employee_id==0 ? "unset" : "none" }}
                                color="danger"
                                endDecorator={
                                  <ChipDelete
                                    onDelete={() =>
                                      setRemoveService({
                                        ...removeService,
                                        isPopper: true,
                                        removeIndex: index,
                                      })
                                    }
                                  />
                                }
                              />
                            )}
                          </Stack>
                          {removeService.isPopper &&
                            removeService.removeIndex === index && (
                              <FloatingFocusManager
                                context={context}
                                modal={false}
                              >
                                <Box
                                  ref={refs.setFloating}
                                  sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    position: "absolute",
                                    top: "40px",
                                    alignItems: "center",
                                  }}
                                  {...getFloatingProps()}
                                >
                                  <Card
                                    variant="soft"
                                    color="primary"
                                    invertedColors
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <FloatingArrow
                                      fill="#c7dff7"
                                      // color="primary"
                                      ref={arrowRef}
                                      context={context}
                                      width={ARROW_WIDTH}
                                      height={ARROW_HEIGHT}
                                      style={{
                                        //position: 'absolute',
                                        //top: '50%',
                                        left: "50%",
                                        //transform: 'translate(-50%, -50%)',
                                      }}
                                    />
                                    <CardContent orientation="vertical">
                                      <CardContent>
                                        <Typography level="body-sm">
                                          {
                                            "Are you sure to delete this Service?"
                                          }
                                        </Typography>
                                      </CardContent>
                                    </CardContent>
                                    <CardActions
                                      sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                      }}
                                    >
                                      <Button
                                        size="sm"
                                        onClick={() =>
                                          setRemoveService({
                                            ...removeService,
                                            isPopper: false,
                                            removeIndex: 0,
                                          })
                                        }
                                      >
                                        No
                                      </Button>
                                      <Button
                                        size="sm"
                                        onClick={handleonRemove}
                                      >
                                        Yes
                                      </Button>
                                    </CardActions>
                                  </Card>
                                </Box>
                              </FloatingFocusManager>
                            )}
                        </Stack>
                      }
                    </Tab>
                  ))}
                </TabList>
                {employee_service_list?.map((x: any, index: number) => (
                  <TabPanel keepMounted key={index} value={index}>
                    <Grid container sx={containerSpacing2CSS}>
                      <Grid
                        xs={12}
                        md={12}
                        sm={12}
                        order={column?.atc_Inclusions?.column_sequence_no}
                      >
                        <AutoCompleteRF<Iinclusio>
                          name={`employee_service_list.${index}.atc_inclusions`}
                          label={column?.atc_Inclusions?.column_display_name_1}
                          multiple
                          // onBlur={handleOnBlur}
                          // optionList={[]}
                          // optionList={!isInclusionLoading && (inclusionList?.data) ? inclusionList?.data : []}
                          apiFn={() => {
                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_service_inclusion_exclusions/GetInclusionExclusions?flag=INCLUSION&provider_type_id=${
                              providerTypes?.provider_type_id
                            }&request_service_id=${
                              x?.ddl_request_service_id
                            }&status=true&location_id=${8}&org_id=${13}`;
                          }}
                          getOptionLabel={(option: Iinclusio) =>
                            `${option.inclusion_service_name}`
                          }
                          isOptionEqualToValue={(
                            option: Iinclusio,
                            value: Iinclusio
                          ) =>
                            option.inclusion_service_name ===
                            value.inclusion_service_name
                          }
                          renderOption={(propss: any, option: Iinclusio) => (
                            <AutocompleteOption
                              {...propss}
                              key={option.service_inclusion_id}
                            >
                              {option.inclusion_service_name}
                            </AutocompleteOption>
                          )}
                          defaultValue={null}
                        ></AutoCompleteRF>

                        {/* <AutoCompleteRF<Iexclusion>
                                                        name={`employee_service_list.${index}.atc_inclusions`}
                                                        label={column?.atc_Inclusions?.column_display_name_1}
                                                        optionList={!isInclusionLoading && (inclusionList?.data) ? inclusionList?.data : []}
                                                        getOptionLabel={(option: Iexclusion) => `${option.exclusion_service_name}`}
                                                        isOptionEqualToValue={(option: Iexclusion, value: Iexclusion) => option.exclusion_service_name === value.exclusion_service_name}
                                                        renderOption={(propss: any, option: Iexclusion) => (
                                                            <AutocompleteOption {...propss} key={option.service_inclusion_id}>
                                                                {option.exclusion_service_name}
                                                            </AutocompleteOption>
                                                        )} defaultValue={undefined}   
                                                         ></AutoCompleteRF> */}
                      </Grid>
                      <Grid
                        xs={12}
                        md={12}
                        sm={12}
                        order={column?.atc_exclusion?.column_sequence_no}
                      >
                        <AutoCompleteRF<Iexclusion>
                          name={`employee_service_list.${index}.atc_exclusion`}
                          label={column?.atc_exclusion?.column_display_name_1}
                          multiple
                          // onBlur={handleOnBlur}
                          // optionList={[]}
                          apiFn={() => {
                            //     return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_doctors/GetDoctorsAgainstSpecialization?specialization_type_code=${"DOC"}&specialization_id= 3`;
                            // }}

                            return `${ApiBaseAddress}${vGlobalAPIPath}/v1/SYM/sym_service_inclusion_exclusions/GetInclusionExclusions?flag=EXCLUSION&provider_type_id=${
                              providerTypes?.provider_type_id
                            }&request_service_id=${
                              x?.ddl_request_service_id
                            }&status=true&location_id=${8}&org_id=${13}`;
                          }}
                          getOptionLabel={(option: Iexclusion) =>
                            `${option.exclusion_service_name}`
                          }
                          isOptionEqualToValue={(
                            option: Iexclusion,
                            value: Iexclusion
                          ) =>
                            option.exclusion_service_name ===
                            value.exclusion_service_name
                          }
                          renderOption={(propss: any, option: Iexclusion) => (
                            <AutocompleteOption
                              {...propss}
                              key={option.service_inclusion_id}
                            >
                              {option.exclusion_service_name}
                            </AutocompleteOption>
                          )}
                          defaultValue={null}
                        ></AutoCompleteRF>
                      </Grid>
                    </Grid>
                  </TabPanel>
                ))}
              </Tabs>
            </Grid>
          )}
        </Grid>

        <Modal open={isModelOpen} onClose={() => setModelOpen(false)}>
          <ModalDialog size="sm" layout="center">
            <DialogTitle>Service Detail</DialogTitle>
            {/* <FormProvider {...formMethods}> */}

            <Grid container sx={containerSpacing1CSS} direction={"column"}>
              <Grid sm={12} md={12} xs={12}>
                <SelectRF
                  name="ddl_request_service_id"
                  label={"Service Name"}
                  autoComplete="off"
                  rules={{}}
                >
                  {!isRequestServiceLoading &&
                  (requestServiceList != undefined ||
                    requestServiceList != null)
                    ? requestServiceList?.data?.map((data: any) => (
                        <Option
                          key={data.request_service_id}
                          value={data.request_service_id}
                        >
                          {data.request_service_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>

              <Grid sm={12} md={12} xs={12}>
                <Button onClick={handleOnSubmitservice} size="sm" fullWidth>
                  Submit
                </Button>
              </Grid>
            </Grid>
            {/* </FormProvider> */}
          </ModalDialog>
        </Modal>

        {/* <Dialog
                                                    open={isOpen}
                                                   // onClose={handleClose}
                                                    aria-labelledby="alert-dialog-title"
                                                    aria-describedby="alert-dialog-description"
                                                  >
                                                    <DialogTitle id="alert-dialog-title">Remove Service</DialogTitle>
                                                    <DialogContent>
                                                      <DialogContentText id="alert-dialog-description">
                                                        Are you sure you want to remove this service?
                                                      </DialogContentText>
                                                    </DialogContent>
                                                    <DialogActions>
                                                      <button 
                                                      >No</button>
                                                      <button  autoFocus>
                                                        Yes
                                                      </button>
                                                    </DialogActions>
                                                  </Dialog> */}
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(EMS_employee_services_sgm);

EMS_employee_services_sgm.displayName = "EMS_employee_services_sgm";
