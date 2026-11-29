import * as React from "react";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListSubheader,
  Option,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";

import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import * as allVs from "@acutech_utils/validationSchema";
import AddIcon from "@mui/icons-material/Add";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import { useQuery } from "@tanstack/react-query";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import {
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import {
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities";
import { useEMPSection } from "./ems_employee_master_form_section_store";
type AdditionalFieldType = "JOINING_DATE" | "Address Type";

interface IDefaultValue {
  reference_id: string;
  ddl_address_type_id: number;
  ddl_address_state_id: number;
  ddl_address_district_id: number;
  txt_pin_code: string;
  ddl_address_city_id: number;
  txt_address_line_1: string;
  txt_address_line_2: string;
  address_id: string;
  ddl_address_country_id: number;
  employee_dependent_address_id: number;
  emp_dependent_ref_id: string;
  employee_dependent_id: number;
}
interface Iprops {
  tab_addresses: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: IDefaultValue[];
  employee_dependent_id: number;
  emp_dependent_ref_id: string;
  updateProperties: IsegmentDisable;
}
const Ems_employee_master_addresses_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_addresses?.columns;
  const pIndex = props.pindex;
  const emp_dependent_ref_id = props?.emp_dependent_ref_id;
  const employeeSectionStore = useEMPSection();
  const defaultValue: IDefaultValue = {
    reference_id: "",
    ddl_address_type_id: 0,
    ddl_address_state_id: 0,
    ddl_address_district_id: 0,
    txt_pin_code: "",
    ddl_address_city_id: 0,
    txt_address_line_1: "",
    txt_address_line_2: "",
    address_id: "",
    ddl_address_country_id: 0,
    employee_dependent_address_id: 0,
    emp_dependent_ref_id: "",
    employee_dependent_id: 0,
  };
  interface Iemployee {
    btnUpdate: boolean;
    index: number;
  }

  const [addresses, setaddresses] = React.useState<any[]>([]);
  const [btnvisible, setbtnvisible] = React.useState<Iemployee>({
    btnUpdate: false,
    index: 0,
  });
  const [sectionProperty, setSectionProperties] = React.useState<any[]>([]);

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isaddressLoading,
    error: addressError,
    data: addressList,
    isFetching: addressFetching,
  } = useQuery({
    queryKey: ["ADDRESS_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValueEP("ADDRESS_TYPE", true),
  });
  const {
    isLoading: iscountrLoading,
    error: countrError,
    data: countrList,
    isFetching: countrFetching,
  } = useQuery({
    queryKey: ["address_country_name"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });
  const country_id = watch("ddl_address_country_id");
  const {
    isLoading: isstateLoading,
    error: stateError,
    data: stateList,
    isFetching: stateFetching,
  } = useQuery({
    queryKey: ["address_state_name", country_id],
    refetchOnWindowFocus: false,
    enabled: country_id > 0,
    queryFn: async () => await GetStatesEP(country_id, true, 5, 1),
  });
  const state_id = watch("ddl_address_state_id");

  const {
    isLoading: isdistrictLoading,
    error: districtError,
    data: districtList,
    isFetching: districtFetching,
  } = useQuery({
    queryKey: ["address_District_name", state_id],
    refetchOnWindowFocus: false,
    enabled: state_id > 0,
    queryFn: async () => await GetDistrictsEP(state_id, true, 5, 1),
  });
  const District_id = watch("ddl_address_district_id");

  const {
    isLoading: iscityLoading,
    error: cityError,
    data: cityList,
    isFetching: cityFetching,
  } = useQuery({
    queryKey: ["address_city_address", District_id],
    enabled: District_id > 0,
    queryFn: async () => {
      return await GetCitiesEP(District_id, state_id, true, 5, 1);
    },
  });

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "Address Type": {
          return columns?.dt_joining_date?.column_visibility &&
            columns?.dt_joining_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_joining_date
                    ?.column_validation_schema_name as "vsCheckDate"
                ](
                  columns?.dt_joining_date?.column_display_name_1,
                  columns?.dt_joining_date?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: any = defaultValue;
      await handleSubmit(
        (param: any) => {
          params = { employee_address_list: addresses };
        },
        (param: FieldErrors<IDefaultValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    clearAll: async () => {
      reset({ ...defaultValue });
      addresses.length = 0;
    },
  }));

  React.useEffect(() => {
    addresses.length = 0;

    const vemp_dependent_ref_id = employeeSectionStore.getPersonalInfo();
    {
      props.vEmployeeData?.map(
        (Vaddress: any, index) => (
          addresses.push({
            address_id: Vaddress?.address_id ?? +new Date(),
            reference_id: Vaddress?.reference_id ?? uuidv4(),
            employee_dependent_address_id:
              Vaddress?.employee_dependent_address_id,
            ddl_address_type_id: Vaddress?.ddl_address_type_id,
            ddl_address_state_id: Vaddress?.ddl_address_state_id,
            ddl_address_district_id: Vaddress?.ddl_address_district_id,
            ddl_address_country_id: Vaddress?.ddl_address_country_id,
            txt_pin_code: Vaddress?.txt_pin_code,
            ddl_address_city_id: Vaddress?.ddl_address_city_id,

            txt_address_line_1: Vaddress?.txt_address_line_1,
            txt_address_line_2: Vaddress?.txt_address_line_2,
            address_type_code: Vaddress?.address_type_code,

            state_name: Vaddress?.state_name,
            district_name: Vaddress?.district_name,
            country_name: Vaddress?.country_name,
            city_name: Vaddress?.city_name,
            emp_dependent_ref_id: emp_dependent_ref_id, //?? vemp_dependent_ref_id[pIndex]?.emp_dependent_ref_id,
            employee_dependent_id: props?.employee_dependent_id,
          }),
          setaddresses((prev) => [...addresses]),
          console.log("addressList", addresses)

          //  employeeSectionStore.setPersonalInfo(pIndex,addresses,'addressList')
          //console.log("storeData",employeeSectionStore.getPersonalInfo())
        )
      );
    }
  }, [props.emp_dependent_ref_id, props.vEmployeeData]);

  React.useEffect(() => {
    // if (props?.updateProperties?.isEditing) {
    //   const storeLocationTab = employeeSectionStore.getPersonalIdInfoByIndex(
    //     props?.pindex
    //   );
    sectionProperty.length = 0;
    debugger;
    if (props?.updateProperties?.isEditing) {
      props.vEmployeeData?.forEach((Vaddress: any, index) => {
        if (Vaddress?.employee_dependent_address_id > 0) {
          sectionProperty.push({
            address_id: Vaddress?.address_id ?? +new Date(),
            reference_id: Vaddress?.reference_id ?? uuidv4(),
            employee_dependent_address_id:
              Vaddress?.employee_dependent_address_id,
            ddl_address_type_id: Vaddress?.ddl_address_type_id,
            ddl_address_state_id: Vaddress?.ddl_address_state_id,
            ddl_address_district_id: Vaddress?.ddl_address_district_id,
            ddl_address_country_id: Vaddress?.ddl_address_country_id,
            txt_pin_code: Vaddress?.txt_pin_code,
            ddl_address_city_id: Vaddress?.ddl_address_city_id,

            txt_address_line_1: Vaddress?.txt_address_line_1,
            txt_address_line_2: Vaddress?.txt_address_line_2,
            address_type_code: Vaddress?.address_type_code,

            state_name: Vaddress?.state_name,
            district_name: Vaddress?.district_name,
            country_name: Vaddress?.country_name,
            city_name: Vaddress?.city_name,
            emp_dependent_ref_id: emp_dependent_ref_id,
            employee_dependent_id: props?.employee_dependent_id,
          });
        }
      });

      setSectionProperties([...addresses]);
    }
  }, [props?.updateProperties?.isEditing]);
  console.log(
    "sectionProperty",
    sectionProperty,
    props?.updateProperties?.isEditing
  );

  React.useEffect(() => {
    debugger;
    if (props?.updateProperties?.isCancel) {
      if (sectionProperty) {
        ///setaddresses((prev) => [...sectionProperty]);
        setaddresses(sectionProperty);
        // reset({ ...sectionProperty });
      }
    }
  }, [props?.updateProperties?.isCancel]);

  //console.log("employeeSectionStore",employeeSectionStore)

  const handleValidation = () => {
    fieldValidations("Address Type");

    return false;
  };
  const handelonaddclick = () => {
    // if(!handleValidation()){
    //     return

    // }

    let Vaddress = getValues();
    const Vcountry = countrList?.data?.find(
      (x: any) => x.country_id === Vaddress.ddl_address_country_id
    );
    const vstate = stateList?.data?.find(
      (x: any) => x.state_id === Vaddress?.ddl_address_state_id
    );

    const vdistrict = districtList?.data?.find(
      (x: any) => x.district_id === Vaddress.ddl_address_district_id
    );
    const Vadd = addressList?.data?.find(
      (x: any) => x.address_type_id === Vaddress.ddl_address_type_id
    );

    const Vcity = cityList?.data?.find(
      (x: any) => x.city_id === Vaddress.ddl_address_city_id
    );

    const vemp_dependent_ref_id = employeeSectionStore.getPersonalInfo();

    addresses.push({
      address_id: +new Date(),
      reference_id: uuidv4(),
      employee_dependent_address_id: 0,
      ddl_address_type_id: Vaddress?.ddl_address_type_id,
      ddl_address_state_id: Vaddress?.ddl_address_state_id,
      ddl_address_district_id: Vaddress.ddl_address_district_id,
      ddl_address_country_id: Vaddress.ddl_address_country_id,
      txt_pin_code: Vaddress.txt_pin_code,
      ddl_address_city_id: Vaddress.ddl_address_city_id,

      txt_address_line_1: Vaddress?.txt_address_line_1,
      txt_address_line_2: Vaddress?.txt_address_line_2,
      address_type_code: Vadd?.address_type_code,

      state_name: vstate?.state_name,
      district_name: vdistrict?.district_name,
      country_name: Vcountry?.country_name,
      city_name: Vcity?.city_name,
      emp_dependent_ref_id: emp_dependent_ref_id, //?? vemp_dependent_ref_id[pIndex]?.emp_dependent_ref_id,
    });
    setaddresses((prev) => [...addresses]);

    employeeSectionStore.setPersonalInfo(pIndex, addresses, "addressList");

    reset();

    //  console.log("addresses", addresses)
    // employeeSectionStore.setEmpAddressList(pIndex,addresses)
  };

  const handleOnCard = (index: number) => {
    // employeeSectionStore.setPersonalInfo(pIndex,addresses,'addressList')
    const vaddressList = addresses[index];

    //console.log("vaddressList", vaddressList)
    debugger;
    reset({
      reference_id: vaddressList?.reference_id,
      employee_dependent_address_id:
        vaddressList?.employee_dependent_address_id,
      address_id: vaddressList?.address_id,
      ddl_address_type_id: vaddressList?.ddl_address_type_id,
      ddl_address_state_id: vaddressList?.ddl_address_state_id,
      ddl_address_district_id: vaddressList?.ddl_address_district_id,
      txt_pin_code: vaddressList?.txt_pin_code,
      ddl_address_city_id: vaddressList?.ddl_address_city_id,
      txt_address_line_1: vaddressList?.txt_address_line_1,
      txt_address_line_2: vaddressList?.txt_address_line_2,
      ddl_address_country_id: vaddressList.ddl_address_country_id,
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };
  const handleOnEdit = () => {
    debugger;
    let Vaddress = getValues();
    const vstate = stateList?.data.find(
      (x: any) => x.state_id === Number(Vaddress.ddl_address_state_id)
    );

    const vdistrict = districtList?.data.find(
      (x: any) => x.district_id === Number(Vaddress.ddl_address_district_id)
    );

    const Vadd = addressList?.data.find(
      (x: any) => x.address_type_id === Number(Vaddress.ddl_address_type_id)
    );
    const Vcountry = countrList?.data.find(
      (x: any) => x.country_id === Number(Vaddress.ddl_address_country_id)
    );
    const Vcity = cityList?.data.find(
      (x: any) => x.city_id === Number(Vaddress.ddl_address_city_id)
    );
    const vSelectedAddressInd = addresses.findIndex(
      (x) => x.reference_id === Vaddress.reference_id
    );
    debugger;

    const vSelectedAddress = addresses[vSelectedAddressInd];
    vSelectedAddress.ddl_address_type_id = Vaddress?.ddl_address_type_id ?? 0;
    (vSelectedAddress.reference_id = Vaddress?.reference_id),
      (vSelectedAddress.employee_dependent_address_id =
        Vaddress?.employee_dependent_address_id),
      (vSelectedAddress.ddl_address_state_id = Vaddress?.ddl_address_state_id);
    vSelectedAddress.ddl_address_district_id =
      Vaddress?.ddl_address_district_id;
    vSelectedAddress.txt_pin_code = Vaddress.txt_pin_code;
    vSelectedAddress.ddl_address_city_id = Vaddress.ddl_address_city_id;
    vSelectedAddress.txt_address_line_1 = Vaddress.txt_address_line_1;
    vSelectedAddress.txt_address_line_2 = Vaddress.txt_address_line_2;
    vSelectedAddress.state_name = vstate?.state_name;
    vSelectedAddress.district_name = vdistrict?.district_name;
    vSelectedAddress.address_type_code = Vadd?.address_type_code;
    (vSelectedAddress.city_name = Vcity?.city_name),
      (vSelectedAddress.emp_dependent_ref_id = emp_dependent_ref_id),
      (vSelectedAddress.ddl_address_country_id =
        Vaddress.ddl_address_country_id);
    vSelectedAddress.country_name = Vcountry?.country_name;

    setaddresses((prev) => [...addresses]);

    reset();
    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
    });

    employeeSectionStore.setPersonalInfo(pIndex, addresses, "addressList");
  };
  const handleOnchangecountry = (e: React.SyntheticEvent | null) => {
    if (e) {
      const nameInput = e.target;
      console.log("setfocu", e);
    }
    setFocus("ddl_address_state_id");
    return;
  };
  let count = 0;
  console.log("addressesReRender", ++count);
  return (
    <FormProvider {...formMethods}>
      <Grid container spacing={1}>
        {columns?.ddl_address_type?.column_visibility && (
          <Grid
            xs={12}
            sm={2.4}
            md={2.4}
            sx={{ order: columns?.ddl_address_type?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_address_type?.column_display_name_1}
              name="ddl_address_type_id"
              rules={{ ...vsCheckSelect("Address Type") }}
              disabled={props?.updateProperties?.isDisable}
            >
              {!isaddressLoading && addressList.data
                ? addressList?.data.map((data: any) => (
                    <Option
                      key={data.address_type_id}
                      value={data.address_type_id}
                    >
                      {data.address_type_code}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_address_country_id?.column_visibility && (
          <Grid
            xs={12}
            sm={2.4}
            md={2.4}
            sx={{ order: columns?.ddl_address_country_id?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_address_country_id?.column_display_name_1}
              name="ddl_address_country_id"
              disabled={props?.updateProperties?.isDisable}
              onChange={(
                e: React.SyntheticEvent | null,
                val: number | string | null
              ) => {
                handleOnchangecountry(e);
              }}

              //  rules={{ ...vsCheckSelect("Country") }}\
            >
              {!iscountrLoading && countrList.data
                ? countrList?.data.map((data: any) => (
                    <Option key={data.country_id} value={data.country_id}>
                      {data.country_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_lbl_state?.column_visibility && (
          <Grid
            xs={12}
            sm={2.4}
            md={2.4}
            sx={{ order: columns?.ddl_lbl_state?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_lbl_state?.column_display_name_1}
              name="ddl_address_state_id"
              disabled={props?.updateProperties?.isDisable}
              //rules={{ ...vsCheckSelect("State") }}
            >
              {!isstateLoading && stateList?.data
                ? stateList?.data.map((data: any) => (
                    <Option key={data.state_id} value={data.state_id}>
                      {data.state_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_district?.column_visibility && (
          <Grid
            xs={12}
            sm={2.4}
            md={2.4}
            sx={{ order: columns?.ddl_district?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_district?.column_display_name_1}
              name="ddl_address_district_id"
              // rules={{ ...vsCheckSelect("District") }}
              disabled={props?.updateProperties?.isDisable}
            >
              {!isdistrictLoading && districtList?.data
                ? districtList?.data.map((data: any) => (
                    <Option key={data.district_id} value={data.district_id}>
                      {data.district_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_city?.column_visibility && (
          <Grid
            xs={12}
            sm={2.5}
            md={2.5}
            sx={{ order: columns?.txt_city?.column_sequence_no }}
          >
            <SelectRF
              label={columns?.txt_city?.column_display_name_1}
              name="ddl_address_city_id"
              placeholder="-Select-" //rules={{ ...vsCheckSelect("City") }}
              disabled={props?.updateProperties?.isDisable}
            >
              {!iscityLoading && cityList?.data
                ? cityList?.data.map((data: any) => (
                    <Option key={data.city_id} value={data.city_id}>
                      {data.city_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_pin_number?.column_visibility && (
          <Grid
            xs={12}
            sm={2.4}
            md={2.4}
            sx={{ order: columns?.txt_pin_number?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_pin_number?.column_display_name_1}
              name="txt_pin_code"
              disabled={props?.updateProperties?.isDisable}
              //rules={{ ...vsTextFielderequired("Pin") }}
            ></InputRF>
          </Grid>
        )}

        {columns?.txt_address_line1?.column_visibility && (
          <Grid
            xs={11}
            sm={9.5}
            md={9.5}
            sx={{ order: columns?.txt_address_line1?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_address_line1?.column_display_name_1}
              name="txt_address_line_1"
              disabled={props?.updateProperties?.isDisable}

              //rules={{ ...vsTextFielderequired("Address") }}
            ></TextAreaRF>
          </Grid>
        )}
        {columns?.txt_address_line2?.column_visibility && (
          <Grid
            xs={11}
            sm={11.5}
            md={11.5}
            sx={{ order: columns?.txt_address_line2?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_address_line2?.column_display_name_1}
              name="txt_address_line_2" //rules={{ ...vsTextFielderequired("Address") }}
              disabled={props?.updateProperties?.isDisable}
            ></TextAreaRF>
          </Grid>
        )}
        {btnvisible.btnUpdate ? (
          <Grid
            xs={0.5}
            sm={0.5}
            md={0.5}
            sx={{
              paddingTop: "25px",
              order: columns?.btn_address_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_address_button.column_display_name_2}>
              <IconButton
                onClick={handleOnEdit}
                size="sm"
                aria-label="Add"
                variant="solid"
                color="primary"
              >
                <SystemUpdateAltIcon sx={{ ...iconSize_16px }} />
              </IconButton>
            </Tooltip>
          </Grid>
        ) : (
          <Grid
            xs={0.5}
            sm={0.5}
            md={0.5}
            sx={{
              paddingTop: "25px",
              order: columns?.btn_address_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_address_button.column_tool_tip}>
              <IconButton
                onClick={handelonaddclick}
                disabled={props?.updateProperties?.isDisable}
                size="sm"
                aria-label="Add"
                variant="soft"
                color="primary"
                // sx={{
                //     // marginLeft: "2px",
                //     // minHeight: "1vh",
                //     /// marginTop: "20px",
                //     backgroundColor: "#4338ca ",
                //     color: "white",
                // }}
              >
                <AddIcon sx={{ ...iconSize_16px }} />
              </IconButton>
            </Tooltip>
          </Grid>
        )}
      </Grid>

      <Stack
        about="Contact Card"
        sx={{ gap: 1, py: 1, flexWrap: "wrap", flexDirection: "row" }}
      >
        {addresses?.map((item, index) => (
          <Card
            key={item?.sponsor_location_contact_id}
            sx={{ flex: "1 1 auto", maxWidth: "350px", minWidth: "350px" }}
          >
            <CardContent>
              {/* <Typography startDecorator={<FormLabelAT >Contact Name</FormLabelAT>}
                                    endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} >
                                        {item?.txt_contact_name}</Typography>} ></Typography> */}

              {/* <Typography startDecorator={<FormLabelAT sx={{ fontSize: "bold" }} >{`${columns?.ddl_address_type?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.address_type_code}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.ddl_address_country_id?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.country_name}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.ddl_lbl_state?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.state_name}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.ddl_district?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.district_name}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.txt_city?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.city_name}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.txt_pin_number?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.txt_pin_code}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.txt_address_line1?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.txt_address_line_1}</Typography>} ></Typography>
                                        <Typography startDecorator={<FormLabelAT  sx={{ fontSize: "bold" }} >{`${columns?.txt_address_line2?.column_display_name_1} :-`}</FormLabelAT>} endDecorator={<Typography level="title-sm" sx={{ fontSize: "bold" }} > {item?.txt_address_line_2}</Typography>} ></Typography> */}
              <Table variant="plain" borderAxis="none" size="sm">
                <tbody>
                  <tr>
                    <td>
                      {" "}
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.ddl_address_type?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "12px" }}>
                        {item?.address_type_code}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.ddl_address_country_id?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.country_name}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.ddl_lbl_state?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.state_name}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.ddl_district?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.district_name}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.txt_city?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.city_name}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.txt_pin_number?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.txt_pin_code}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.txt_address_line1?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.txt_address_line_1}
                      </Typography>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <FormLabelAT
                        sx={{
                          fontSize: "bold",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >{`${columns?.txt_address_line2?.column_display_name_1} :-`}</FormLabelAT>
                    </td>
                    <td>
                      <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                        {item?.txt_address_line_2}
                      </Typography>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </CardContent>

            <CardActions>
              <Button
                variant="soft"
                color="primary"
                onClick={() => handleOnCard(index)}
              >
                View
              </Button>
            </CardActions>
          </Card>
        ))}
      </Stack>
      {/* </LayoutSet1>
            </Grid> */}
    </FormProvider>
  );
};

export default React.memo(Ems_employee_master_addresses_segment);
Ems_employee_master_addresses_segment.displayName =
  "Ems_employee_master_addresses_segment";
