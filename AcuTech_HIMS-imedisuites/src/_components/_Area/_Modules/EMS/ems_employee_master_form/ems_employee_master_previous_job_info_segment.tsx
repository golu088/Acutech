import DatePickerRF from "@acutech_lib/DatePickerRF";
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
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import Ems_employee_master_previous_job_info_list_segment from "./ems_employee_master_previous_job_info_list_segment";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { useQuery } from "@tanstack/react-query";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import {
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities";
import { useEMPSection } from "./ems_employee_master_form_section_store";
interface IDefaultValue {
  txt_p_job_company_name: string;
  txt_p_job_title: string;
  dt_p_job_joining_date: Date | null;
  dt_p_job_leaving_date: Date | null;
  txt_p_job_response: string;
  txt_p_job_reason_for_leaving: string;
  ddl_p_job_state_id: number;
  ddl_p_job_district_id: number;
  txt_p_job_pincode: string;
  ddl_p_job_city_id: string;
  txt_p_job_work_detail: string;
  txt_p_job_address_line1: string;
  txt_p_job_address_line2: string;
  previous_job_id: string;
  ddl_p_job_country_id: number;
  reference_id: string;
  employee_previous_job_id: number;
}
interface Iprops {
  // handleGetpatientDetail?: (vPatientData: any) => void;
  tab_previous_job_info: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: IDefaultValue[];
  emp_dependent_ref_id: string;
  updateProperties: IsegmentDisable;
}

const Ems_employee_master_previous_job_info_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_previous_job_info?.columns;
  const employeeSectionStore = useEMPSection();
  const pIndex = props?.pindex;

  interface Iemployee {
    btnUpdate: boolean;
    index: number;
  }
  const [billList, setbillList] = React.useState<any[]>([]);
  const [previous, setprevious] = React.useState<any[]>([]);
  const [btnvisible, setbtnvisible] = React.useState<Iemployee>({
    btnUpdate: false,
    index: 0,
  });
  const defaultValue: IDefaultValue = {
    previous_job_id: "",
    txt_p_job_company_name: "",
    txt_p_job_title: "",
    dt_p_job_joining_date: null,
    dt_p_job_leaving_date: null,
    txt_p_job_response: "",
    txt_p_job_reason_for_leaving: "",
    ddl_p_job_state_id: 0,
    ddl_p_job_district_id: 0,
    txt_p_job_pincode: "",
    ddl_p_job_city_id: "",
    txt_p_job_work_detail: "",
    txt_p_job_address_line1: "",
    txt_p_job_address_line2: "",
    ddl_p_job_country_id: 0,
    reference_id: "",
    employee_previous_job_id: 0,
  };

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    isLoading: iscountrLoading,
    error: countrError,
    data: countrList,
    isFetching: countrFetching,
  } = useQuery({
    queryKey: ["previous_country_name"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });
  const country_id = watch("ddl_p_job_country_id");
  const {
    isLoading: isstateLoading,
    error: stateError,
    data: stateList,
    isFetching: stateFetching,
  } = useQuery({
    queryKey: ["previous_state_name", country_id],
    refetchOnWindowFocus: false,
    enabled: country_id > 0,
    queryFn: async () => await GetStatesEP(country_id, true, 5, 1),
  });
  const state_id = watch("ddl_p_job_state_id");

  const {
    isLoading: isdistrictLoading,
    error: districtError,
    data: districtList,
    isFetching: districtFetching,
  } = useQuery({
    queryKey: ["previous_District_name", state_id],
    enabled: state_id > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => await GetDistrictsEP(state_id, true, 5, 1),
  });
  const District_id = watch("ddl_p_job_district_id");
  const {
    isLoading: iscityLoading,
    error: cityError,
    data: cityList,
    isFetching: cityFetching,
  } = useQuery({
    queryKey: ["city_p_job", District_id],
    enabled: state_id > 0,
    queryFn: async () => {
      return await GetCitiesEP(District_id, state_id, true, 5, 1);
    },
  });

  React.useEffect(() => {
    previous.length = 0;
    {
      props?.vEmployeeData?.map(
        (Vprevious: any, index: number) => (
          previous.push({
            previous_job_id: Vprevious?.previous_job_id ?? +new Date(),
            reference_id: Vprevious?.reference_id ?? uuidv4(),
            employee_previous_job_id: Vprevious?.employee_previous_job_id,
            txt_p_job_company_name: Vprevious?.txt_p_job_company_name,
            txt_p_job_title: Vprevious?.txt_p_job_title,
            dt_p_job_joining_date: Vprevious.dt_p_job_joining_date, //new Date(Date.parse( Vprevious.dt_p_job_joining_date ?? null )), //?.toLocaleDateString(),
            dt_p_job_leaving_date: Vprevious.dt_p_job_leaving_date, //?.toLocaleDateString(),
            ddl_p_job_country_id: Vprevious.ddl_p_job_country_id,
            txt_p_job_response: Vprevious.txt_p_job_response,

            txt_p_job_reason_for_leaving:
              Vprevious.txt_p_job_reason_for_leaving,
            ddl_p_job_state_id: Vprevious.ddl_p_job_state_id,
            ddl_p_job_district_id: Vprevious.ddl_p_job_district_id,
            txt_p_job_pincode: Vprevious.txt_p_job_pincode,
            ddl_p_job_city_id: Vprevious.ddl_p_job_city_id,
            txt_p_job_work_detail: Vprevious.txt_p_job_work_detail,
            txt_p_job_address_line1: Vprevious.txt_p_job_address_line1,
            txt_p_job_address_line2: Vprevious.txt_p_job_address_line2,
            txt_country: Vprevious.country_name ?? Vprevious?.txt_country,
            txt_state: Vprevious.state_name ?? Vprevious.txt_state,
            txt_district: Vprevious.district_name ?? Vprevious.txt_district,
            txt_city: Vprevious.city_name ?? Vprevious.txt_city,

            //     txt_state: Vprevious?.state_name,
            //     txt_district: Vprevious?.district_name,
            //     ddl_p_job_country_id:Vprevious.ddl_p_job_country_id,
            //  txt_country:Vprevious?.country_name,
            //  txt_city:Vprevious.city_name,
          }),
          setprevious((prev) => [...previous]),
          console.log("previous", previous)
          //  employeeSectionStore.setPersonalInfo(pIndex,previous,'employee_previous_job')
        )
      );
    }
  }, [props?.emp_dependent_ref_id, props?.updateProperties?.isCancel]);

  const handelOnaddclick = () => {
    debugger;
    let Vprevious = getValues();
    const vstate = stateList?.data.find(
      (x: any) => x.state_id === Number(Vprevious.ddl_p_job_state_id)
    );
    console.log("vstate", vstate, Vprevious.ddl_p_job_state_id);
    const vdistrict = districtList?.data.find(
      (x: any) => x.district_id === Number(Vprevious.ddl_p_job_district_id)
    );
    const Vcountry = countrList?.data.find(
      (x: any) => x.country_id === Number(Vprevious.ddl_p_job_country_id)
    );
    console.log("vstate", vstate, Vprevious.ddl_p_job_state_id);
    const Vcity = cityList?.data.find(
      (x: any) => x.city_id === Number(Vprevious.ddl_p_job_city_id)
    );

    previous.push({
      previous_job_id: +new Date(),
      reference_id: uuidv4(),
      employee_previous_job_id: 0,
      txt_p_job_company_name: Vprevious?.txt_p_job_company_name,
      txt_p_job_title: Vprevious?.txt_p_job_title,
      dt_p_job_joining_date: Vprevious.dt_p_job_joining_date?.toLocaleDateString(),
      dt_p_job_leaving_date: Vprevious.dt_p_job_leaving_date?.toLocaleDateString(),

      txt_p_job_response: Vprevious.txt_p_job_response,

      txt_p_job_reason_for_leaving: Vprevious.txt_p_job_reason_for_leaving,
      ddl_p_job_state_id: Vprevious.ddl_p_job_state_id,
      ddl_p_job_district_id: Vprevious.ddl_p_job_district_id,
      txt_p_job_pincode: Vprevious.txt_p_job_pincode,
      ddl_p_job_city_id: Vprevious.ddl_p_job_city_id,
      txt_p_job_work_detail: Vprevious.txt_p_job_work_detail,
      txt_p_job_address_line1: Vprevious.txt_p_job_address_line1,
      txt_p_job_address_line2: Vprevious.txt_p_job_address_line2,
      txt_state: vstate?.state_name,
      txt_district: vdistrict?.district_name,
      ddl_p_job_country_id: Vprevious.ddl_p_job_country_id,
      txt_country: Vcountry?.country_name,
      txt_city: Vcity.city_name,
    });
    setprevious((prev) => [...previous]);
    employeeSectionStore.setPersonalInfo(
      pIndex,
      previous,
      "employee_previous_job"
    );

    reset({ ...defaultValue });
    //  console.log("addresses", addresses)
  };
  const handleOnCard = (index: number) => {
    debugger;

    const Vprevious = previous[index];

    //console.log("vaddressList", vaddressList)
    reset({
      previous_job_id: Vprevious?.previous_job_id,
      reference_id: Vprevious.reference_id,
      employee_previous_job_id: Vprevious.employee_previous_job_id,
      txt_p_job_company_name: Vprevious?.txt_p_job_company_name,
      txt_p_job_title: Vprevious?.txt_p_job_title,
      dt_p_job_joining_date: new Date(Vprevious.dt_p_job_joining_date),
      dt_p_job_leaving_date: new Date(Vprevious.dt_p_job_leaving_date),
      txt_p_job_response: Vprevious.txt_p_job_response,
      ddl_p_job_country_id: Vprevious.ddl_p_job_country_id,
      txt_p_job_reason_for_leaving: Vprevious.txt_p_job_reason_for_leaving,
      ddl_p_job_state_id: Vprevious.ddl_p_job_state_id,
      ddl_p_job_district_id: Vprevious.ddl_p_job_district_id,
      txt_p_job_pincode: Vprevious.txt_p_job_pincode,
      ddl_p_job_city_id: Vprevious.ddl_p_job_city_id,
      txt_p_job_work_detail: Vprevious.txt_p_job_work_detail,
      txt_p_job_address_line1: Vprevious.txt_p_job_address_line1,
      txt_p_job_address_line2: Vprevious.txt_p_job_address_line2,
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };
  const handleOnEdit = () => {
    debugger;
    const Vprevious = getValues();
    const vstate = stateList?.data.find(
      (x: any) => x.state_id === Number(Vprevious.ddl_p_job_state_id)
    );
    console.log("vstate", vstate, Vprevious.ddl_p_job_state_id);
    const vdistrict = districtList?.data.find(
      (x: any) => x.district_id === Number(Vprevious.ddl_p_job_district_id)
    );
    const Vcountry = countrList?.data.find(
      (x: any) => x.country_id === Number(Vprevious.ddl_p_job_country_id)
    );
    console.log("vstate", vstate, Vprevious.ddl_p_job_state_id);
    const Vcity = cityList?.data.find(
      (x: any) => x.city_id === Number(Vprevious.ddl_p_job_city_id)
    );

    const vSelectedpreviouses = previous.findIndex(
      (x) => x.previous_job_id === Vprevious.previous_job_id
    );

    const vSelectedprevious = previous[vSelectedpreviouses];
    vSelectedprevious.previous_job_id = Vprevious?.previous_job_id;
    vSelectedprevious.txt_p_job_company_name =
      Vprevious?.txt_p_job_company_name;
    vSelectedprevious.txt_p_job_title = Vprevious?.txt_p_job_title;
    vSelectedprevious.dt_p_job_joining_date = Vprevious.dt_p_job_joining_date?.toLocaleDateString();
    (vSelectedprevious.dt_p_job_leaving_date = Vprevious.dt_p_job_leaving_date?.toLocaleDateString()),
      (vSelectedprevious.txt_p_job_response = Vprevious.txt_p_job_response);
    vSelectedprevious.txt_p_job_reason_for_leaving =
      Vprevious.txt_p_job_reason_for_leaving;
    (vSelectedprevious.ddl_p_job_state_id = Vprevious.ddl_p_job_state_id),
      (vSelectedprevious.ddl_p_job_district_id =
        Vprevious.ddl_p_job_district_id);
    vSelectedprevious.txt_p_job_pincode = Vprevious.txt_p_job_pincode;
    vSelectedprevious.ddl_p_job_city_id = Vprevious.ddl_p_job_city_id;
    vSelectedprevious.txt_p_job_work_detail = Vprevious.txt_p_job_work_detail;
    vSelectedprevious.txt_p_job_address_line1 =
      Vprevious.txt_p_job_address_line1;
    vSelectedprevious.txt_p_job_address_line2 =
      Vprevious.txt_p_job_address_line2;
    vSelectedprevious.txt_state = vstate?.state_name;
    vSelectedprevious.txt_distric = vdistrict?.district_name;
    (vSelectedprevious.ddl_p_job_country_id = Vprevious.ddl_p_job_country_id),
      (vSelectedprevious.txt_country = Vcountry?.country_name),
      (vSelectedprevious.reference_id = Vprevious.reference_id);
    (vSelectedprevious.employee_previous_job_id =
      Vprevious.employee_previous_job_id),
      (vSelectedprevious.txt_city = Vcity.city_name),
      // setaddresses(addresses.map((item, idx) =>
      //     idx === btnvisible.index ? [{
      //         ...item, ddl_add_type: Vaddress?.ddl_add_type,
      //         ddl_p_job_state_id: Vaddress.ddl_p_job_state_id,
      //         ddl_p_job_district_id: Vaddress.ddl_p_job_district_id,
      //         txt_p_job_pincode: Vaddress.txt_p_job_pincode,
      //         ddl_p_job_city_id: Vaddress.ddl_p_job_city_id,
      //         txt_p_job_address_line1: Vaddress.txt_p_job_address_line1,
      //         txt_state: vstate?.state_name,
      //         txt_district: vdistrict?.district_name }] :item
      // ));
      setprevious((prev) => [...previous]);
    employeeSectionStore.setPersonalInfo(
      pIndex,
      previous,
      "employee_previous_job"
    );
    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
    });
    reset({ ...defaultValue });
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: any = defaultValue;
      await handleSubmit(
        (param: any) => {
          params = { employee_previous_job: previous };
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
      previous.length = 0;
    },
  }));

  return (
    <FormProvider {...formMethods}>
      <Grid container spacing={1}>
        {columns?.txt_company_name?.column_visibility && (
          <Grid
            xs={12}
            sm={5}
            md={3.2}
            sx={{ order: columns?.txt_company_name?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_company_name?.column_display_name_1}
              name="txt_p_job_company_name"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_job_titles?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={2.4}
            sx={{ order: columns?.txt_job_titles?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_job_titles?.column_display_name_1}
              name="txt_p_job_title"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.dt_joining_dates?.column_visibility && (
          <Grid
            xs={12}
            sm={2}
            md={2}
            sx={{ order: columns?.dt_joining_dates?.column_sequence_no }}
          >
            <DatePickerRF
              label={columns?.dt_joining_dates?.column_display_name_1}
              name="dt_p_job_joining_date"
              formControlSx={{ width: "100%" }}
              disabled={props?.updateProperties?.isDisable}
            ></DatePickerRF>
          </Grid>
        )}
        {columns?.dt_leaving_date?.column_visibility && (
          <Grid
            xs={12}
            sm={2}
            md={2}
            sx={{ order: columns?.dt_leaving_date?.column_sequence_no }}
          >
            <DatePickerRF
              label={columns?.dt_leaving_date?.column_display_name_1}
              name="dt_p_job_leaving_date"
              formControlSx={{ width: "100%" }}
              disabled={props?.updateProperties?.isDisable}
            ></DatePickerRF>
          </Grid>
        )}
        {columns?.txt_job_response?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={2.4}
            sx={{ order: columns?.txt_job_response?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_job_response?.column_display_name_1}
              name="txt_p_job_response"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_reason_for_leaving?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={3}
            sx={{ order: columns?.txt_reason_for_leaving?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_reason_for_leaving?.column_display_name_1}
              name="txt_p_job_reason_for_leaving"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.ddl_p_job_country_id?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={2.4}
            sx={{ order: columns?.ddl_p_job_country_id?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_p_job_country_id?.column_display_name_1}
              name="ddl_p_job_country_id"
              disabled={props?.updateProperties?.isDisable}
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
        {columns?.ddl_state?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={2.4}
            sx={{ order: columns?.ddl_state?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_state?.column_display_name_1}
              name="ddl_p_job_state_id"
              disabled={props?.updateProperties?.isDisable}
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
        {columns?.ddl_districts?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={2.7}
            sx={{ order: columns?.ddl_districts?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_districts?.column_display_name_1}
              name="ddl_p_job_district_id"
              disabled={props?.updateProperties?.isDisable}
            >
              {!isdistrictLoading && districtList?.data
                ? districtList?.data.map((data: any) => (
                    <Option key={data?.district_id} value={data.district_id}>
                      {data.district_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_pin?.column_visibility && (
          <Grid
            xs={12}
            sm={2}
            md={1.5}
            sx={{ order: columns?.txt_pin?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_pin?.column_display_name_1}
              name="txt_p_job_pincode"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_citys?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={2.7}
            sx={{ order: columns?.txt_citys?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.txt_citys?.column_display_name_1}
              name="ddl_p_job_city_id"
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
        {columns?.txt_work_detail?.column_visibility && (
          <Grid
            xs={12}
            sm={5.4}
            md={4}
            sx={{ order: columns?.txt_work_detail?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_work_detail?.column_display_name_1}
              name="txt_p_job_work_detail"
              disabled={props?.updateProperties?.isDisable}
            ></TextAreaRF>
          </Grid>
        )}
        {columns?.txt_job_address_line1?.column_visibility && (
          <Grid
            xs={10}
            sm={6.6}
            md={5.3}
            sx={{ order: columns?.txt_job_address_line1?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_job_address_line1?.column_display_name_1}
              name="txt_p_job_address_line1"
              disabled={props?.updateProperties?.isDisable}
            ></TextAreaRF>
          </Grid>
        )}
        {columns?.txt_job_address_line2?.column_visibility && (
          <Grid
            xs={10}
            sm={11.3}
            md={11.5}
            sx={{ order: columns?.txt_job_address_line2?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_job_address_line2?.column_display_name_1}
              name="txt_p_job_address_line2"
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
              order: columns?.btn_job_button?.column_sequence_no,
            }}
          >
            <Tooltip title={"Update"}>
              <IconButton
                onClick={handleOnEdit}
                size="sm"
                aria-label="Add"
                variant="solid"
                color="primary"
                sx={{
                  // marginLeft: "2px",
                  // minHeight: "1vh",
                  /// marginTop: "20px",
                  backgroundColor: "#4338ca ",
                  color: "white",
                }}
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
              order: columns?.btn_job_button?.column_sequence_no,
            }}
          >
            <Tooltip title={"Add"}>
              <IconButton
                onClick={handelOnaddclick}
                size="sm"
                aria-label="Add"
                variant="soft"
                color="primary"
                disabled={props?.updateProperties?.isDisable}
              >
                <AddIcon sx={{ ...iconSize_16px }} />
              </IconButton>
            </Tooltip>
          </Grid>
        )}

        {/*                
                <Grid xs={12} sm={12} md={12}>
                    <Ems_employee_master_previous_job_info_list_segment billList={billList}></Ems_employee_master_previous_job_info_list_segment>
                </Grid> */}
      </Grid>

      <Stack
        about="Contact Card"
        sx={{ gap: 1, py: 1, flexWrap: "wrap", flexDirection: "row" }}
      >
        {previous?.map((item, index) => (
          <Card
            key={item?.sponsor_location_contact_id}
            sx={{ flex: "1 1 auto", maxWidth: "350px", minWidth: "350px" }}
          >
            <CardContent>
              <Typography
                startDecorator={
                  <FormLabelAT
                    sx={{ fontSize: "0.85rem" }}
                  >{`${columns?.txt_company_name?.column_display_name_1}:-`}</FormLabelAT>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_company_name}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_job_titles?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_title}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.dt_joining_dates?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.dt_p_job_joining_date}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.dt_leaving_date?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.dt_p_job_leaving_date}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_job_response?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_response}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_reason_for_leaving?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_reason_for_leaving}
                  </Typography>
                }
              ></Typography>

              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.ddl_p_job_country_id?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_country}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.ddl_state?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_state}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.ddl_districts?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_district}
                  </Typography>
                }
              ></Typography>

              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_citys?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_city}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_pin?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_pincode}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_work_detail?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_work_detail}
                  </Typography>
                }
              ></Typography>

              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_job_address_line1?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_address_line1}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_job_address_line2?.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_p_job_address_line2}
                  </Typography>
                }
              ></Typography>

              {/* <Typography startDecorator={<Typography level="title-sm" >{"State:-"}</Typography>} endDecorator={item?.txt_state} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"District:-"}</Typography>} endDecorator={item?.txt_district} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"Pin Code:-"}</Typography>} endDecorator={item?.txt_pin} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"City:-"}</Typography>} endDecorator={item?.ddl_p_job_city_id} ></Typography>
                                <Typography startDecorator={<Typography level="title-sm" >{"Address:-"}</Typography>} endDecorator={item?.txt_p_job_address_line1} ></Typography> */}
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
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_previous_job_info_segment);

Ems_employee_master_previous_job_info_segment.displayName =
  "Ems_employee_master_previous_job_info_segment";
