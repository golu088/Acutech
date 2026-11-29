import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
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
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import {
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import { vsCheckSelect } from "@acutech_utils/validationSchema";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { useEMPSection } from "./ems_employee_master_form_section_store";
interface IDefaultValue {
  ddl_report_to_id: number;
  txt_report_tier: string;
  swt_report_to_status: boolean;
  report_id: string;
  reference_id: string;
  employee_report_to_id: number;
}

interface Iprops {
  tab_report_to: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: any[];
  employee_id: number;
  emp_dependent_ref_id: string;
  updateProperties: IsegmentDisable;
}

const Ems_employee_master_reporting_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_report_to?.columns;
  const employeeSectionStore = useEMPSection();
  const pIndex = props.pindex;
  const defaultValue: IDefaultValue = {
    ddl_report_to_id: 0,
    txt_report_tier: "",
    swt_report_to_status: true,
    report_id: "",
    reference_id: "",
    employee_report_to_id: 0,
  };
  interface Iemployee {
    btnUpdate: boolean;
    index: number;
  }
  const [report, setreport] = React.useState<any[]>([]);
  const [btnvisible, setbtnvisible] = React.useState<Iemployee>({
    btnUpdate: false,
    index: 0,
  });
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

  const handelonaddclick = () => {
    let Vaddress = getValues();
    const vemp = employeeList?.data.find(
      (x: any) => x.employee_id === Number(Vaddress.ddl_report_to_id)
    );
    // const vstate = stateList?.data.find(
    //     (x: any) => x.state_id === Number(Vaddress.ddl_state));
    // console.log("vstate", vstate, Vaddress.ddl_state)
    // const vdistrict = districtList?.data.find(
    //     (x: any) => x.district_id === Number(Vaddress.ddl_district));
    // console.log("vstate", vstate, Vaddress.ddl_state)
    report.push({
      report_id: +new Date(),
      reference_id: uuidv4(),
      ddl_report_to_id: Vaddress.ddl_report_to_id,
      txt_report_to_name: vemp.employee_Name,
      txt_report_tier: Vaddress.txt_report_tier,
      swt_report_to_status: Vaddress.swt_report_to_status,
      txt_status: Vaddress.swt_report_to_status ? "Active" : "Inactive",
      employee_report_to_id: Vaddress.employee_report_to_id ?? 0,
    });
    setreport((prev) => [...report]);
    employeeSectionStore.setPersonalInfo(pIndex, report, "employee_report_to");

    reset();
    //  console.log("addresses", addresses)
  };

  const handleOnCard = (index: number) => {
    const reportList = report[index];

    reset({
      reference_id: reportList.reference_id,
      report_id: reportList.report_id,
      ddl_report_to_id: reportList.ddl_report_to_id,
      txt_report_tier: reportList.txt_report_tier,
      swt_report_to_status: reportList.swt_report_to_status,
      employee_report_to_id: reportList.employee_report_to_id,
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };

  const handleOnEdit = () => {
    let Vemplist = getValues();
    const vemp = employeeList?.data?.find(
      (x: any) => x.employee_id === Number(Vemplist.ddl_report_to_id)
    );

    // console.log("vstate", vstate, Vaddress.ddl_state)

    const vSelectedreportInd = report.findIndex(
      (x) => x.reference_id === Vemplist.reference_id
    );

    const vSelectedreport = report[vSelectedreportInd];
    (vSelectedreport.txt_report_to_name = vemp.employee_Name),
      (vSelectedreport.reference_id = Vemplist.reference_id);
    vSelectedreport.report_id = Vemplist.report_id;
    vSelectedreport.ddl_report_to_id = Vemplist.ddl_report_to_id;
    vSelectedreport.txt_report_tier = Vemplist.txt_report_tier;
    vSelectedreport.swt_report_to_status = Vemplist.swt_report_to_status;
    vSelectedreport.txt_status = Vemplist.swt_report_to_status
      ? "Active"
      : "Inactive";
    vSelectedreport.employee_report_to_id = Vemplist.employee_report_to_id;

    setreport((prev) => [...report]);
    employeeSectionStore.setPersonalInfo(pIndex, report, "employee_report_to");
    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
    });
  };

  const {
    isLoading: isemployeeLoading,
    error: employeeError,
    data: employeeList,
    isFetching: isMaritalFetching,
  } = useQuery({
    queryKey: ["Employee"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetEmployeesEP(true, "EXCEPT_EMPLOYEE", props?.employee_id ?? null),
  });

  React.useEffect(() => {
    report.length = 0;

    console.log("employee_report_to", props?.vEmployeeData);
    //let vemp:any={}

    {
      props?.vEmployeeData?.map((Vreport: any, index) => {
        // const  vemp = employeeList?.data.find(
        //             (x: any) => x.employee_id ===Number( Vreport.ddl_report_to_id))

        // return(

        report.push({
          report_id: Vreport?.report_id ?? +new Date(),
          reference_id: Vreport?.reference_id ?? uuidv4(),
          ddl_report_to_id: Vreport.ddl_report_to_id,
          txt_report_to_name: Vreport?.fullname ?? Vreport?.txt_report_to_name,
          txt_report_tier: Vreport.txt_report_tier,
          swt_report_to_status: Vreport.swt_report_to_status,
          txt_status: Vreport.swt_report_to_status ? "Active" : "Inactive",
          employee_report_to_id: Vreport?.employee_report_to_id,
        }),
          setreport((prev) => [...report]);

        //  employeeSectionStore.setPersonalInfo(pIndex,report,'employee_report_to')
        //)
      });
    }
  }, [props?.emp_dependent_ref_id, props?.updateProperties?.isCancel]);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: any = defaultValue;
      await handleSubmit(
        (param: any) => {
          params = { employee_report_to: report };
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
      report.length = 0;
    },
  }));
  return (
    <FormProvider {...formMethods}>
      <Grid container spacing={1}>
        {columns?.ddl_report_to?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_report_to?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.ddl_report_to?.column_display_name_1}
              name="ddl_report_to_id"
              // rules={{ ...vsCheckSelect("Report To") }}
              disabled={props?.updateProperties?.isDisable}
            >
              {!isemployeeLoading && employeeList.data
                ? employeeList?.data.map((data: any) => (
                    <Option key={data.employee_id} value={data.employee_id}>
                      {data.employee_Name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_report_tier?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4.5}
            sx={{ order: columns?.txt_report_tier?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_report_tier?.column_display_name_1}
              name="txt_report_tier"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.swt_status?.column_visibility && (
          <Grid
            xs={10}
            sm={3.5}
            md={3}
            sx={{
              paddingTop: "25px",
              order: columns?.swt_status?.column_sequence_no,
            }}
          >
            <Stack direction={"row"} spacing={0.5}>
              <FormLabelAT sx={{ fontSize: "0.85rem" }}>
                {"Status:"}
              </FormLabelAT>
              <SwitchRF
                size="sm"
                name="swt_report_to_status"
                startDecorator={"Inactive"}
                endDecorator={"Active"}
                disabled={props?.updateProperties?.isDisable}
              ></SwitchRF>
            </Stack>
          </Grid>
        )}

        {btnvisible.btnUpdate ? (
          <Grid
            xs={0.5}
            sm={0.5}
            md={0.5}
            sx={{
              paddingTop: "25px",
              order: columns?.btn_report_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_report_button.column_display_name_2}>
              <IconButton
                onClick={handleOnEdit}
                size="sm"
                variant="soft"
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
              order: columns?.btn_report_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_report_button.column_tool_tip}>
              <IconButton
                onClick={handelonaddclick}
                disabled={props?.updateProperties?.isDisable}
                size="sm"
                variant="soft"
                color="primary"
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
        {report?.map((item, index) => (
          <Card
            key={item?.sponsor_location_contact_id}
            sx={{ flex: "1 1 auto", maxWidth: "350px", minWidth: "350px" }}
          >
            <CardContent>
              <Typography
                startDecorator={
                  <FormLabelAT
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.ddl_report_to.column_display_name_1}:-`}</FormLabelAT>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_report_to_name}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_report_tier.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_report_tier}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.swt_status.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_status}
                  </Typography>
                }
              ></Typography>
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
export default React.memo(Ems_employee_master_reporting_segment);
Ems_employee_master_reporting_segment.displayName =
  "Ems_employee_master_reporting_segment";
