import InputRF from "@acutech_lib/InputRF";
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
import {
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import SystemUpdateAltIcon from "@mui/icons-material/SystemUpdateAlt";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import AddIcon from "@mui/icons-material/Add";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import SelectRF from "@acutech_lib/SelectRF";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import { useQuery } from "@tanstack/react-query";
interface IDefaultValue {
  ddl_bank_name_id: number;
  txt_branch_name: string;
  txt_ifsc_code: string;
  txt_account_name: string;
  txt_account_number: string;
  txt_bank_routing_number: string;
  txt_bank_address_line1: string;
  txt_bank_address_line2: string;
  bank_address_id: string;
  reference_id: string;
  employee_bank_id: number;
  txt_bank_swift_code: string;
  txt_bank_micr_code: string;
  txt_bank_name: string;
}
interface Iprops {
  tab_bank_info: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: any[];
  emp_dependent_ref_id: string;
  updateProperties: IsegmentDisable;
}

const Ems_employee_master_bank_info_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_bank_info?.columns;
  const pIndex = props.pindex;
  const employeeSectionStore = useEMPSection();

  const defaultValue: IDefaultValue = {
    ddl_bank_name_id: 0,
    txt_branch_name: "",
    txt_ifsc_code: "",
    txt_account_name: "",
    txt_account_number: "",
    txt_bank_routing_number: "",
    txt_bank_address_line1: "",
    txt_bank_address_line2: "",
    bank_address_id: "",
    reference_id: "",
    employee_bank_id: 0,
    txt_bank_swift_code: "",
    txt_bank_micr_code: "",
    txt_bank_name: "",
  };
  interface Iemployee {
    btnUpdate: boolean;
    index: number;
  }
  const [addbanklist, setbankList] = React.useState<any[]>([]);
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

  const {
    isLoading: isBankLoading,
    error: bankError,
    data: bankList,
    isFetching: cityFetching,
  } = useQuery({
    queryKey: ["emp_bank"],

    queryFn: async () => {
      return await GetAllBanksEP(0, true, 5, 1);
    },
  });

  React.useEffect(() => {
    if (props?.vEmployeeData.length > 0) {
      addbanklist.length = 0;
      //  addbanklist.push(props?.vEmployeeData)

      {
        props?.vEmployeeData?.map(
          (Vbank: any, index: number) => (
            addbanklist.push({
              bank_address_id: +new Date(),
              reference_id: uuidv4(),

              employee_bank_id: Vbank?.employee_bank_id,
              ddl_bank_name_id: Vbank?.ddl_bank_name_id,
              txt_bank_name: Vbank?.txt_bank_name,
              txt_branch_name: Vbank?.txt_branch_name,
              txt_ifsc_code: Vbank?.txt_ifsc_code,
              txt_account_name: Vbank?.txt_account_name,
              txt_bank_swift_code: Vbank?.txt_bank_swift_code,
              txt_bank_micr_code: Vbank?.txt_bank_micr_code,
              txt_account_number: Vbank?.txt_account_number,
              txt_bank_address_line1: Vbank?.txt_bank_address_line1,
              txt_bank_address_line2: Vbank?.txt_bank_address_line2,
              txt_bank_routing_number: Vbank?.txt_bank_routing_number,
            }),
            setbankList((prev) => [...addbanklist])
          )
        );
      }
      //  employeeSectionStore.setPersonalInfo(pIndex,addbanklist,'employee_bank_details')
    }
  }, [props?.emp_dependent_ref_id, props?.updateProperties?.isCancel]);

  const handelonaddclick = () => {
    debugger;
    let Vbank = getValues();
    const VbankList = bankList?.data.find(
      (x: any) => x.bank_id === Number(Vbank?.ddl_bank_name_id)
    );

    addbanklist.push({
      bank_address_id: +new Date(),
      reference_id: uuidv4(),
      employee_bank_id: Vbank?.employee_bank_id,
      ddl_bank_name_id: Vbank?.ddl_bank_name_id,
      txt_bank_name: VbankList?.bank_name,
      txt_branch_name: Vbank.txt_branch_name,
      txt_ifsc_code: Vbank.txt_ifsc_code,
      txt_account_name: Vbank.txt_account_name,
      txt_bank_swift_code: Vbank?.txt_bank_swift_code,
      txt_bank_micr_code: Vbank?.txt_bank_micr_code,
      txt_account_number: Vbank.txt_account_number,
      txt_bank_address_line1: Vbank.txt_bank_address_line1,
      txt_bank_address_line2: Vbank.txt_bank_address_line2,
      txt_bank_routing_number: Vbank?.txt_bank_routing_number,

      //txt_district: vdistrict?.district_name
    });
    setbankList((prev) => [...addbanklist]);
    employeeSectionStore.setPersonalInfo(
      pIndex,
      addbanklist,
      "employee_bank_details"
    );

    reset();
    //  console.log("addresses", addresses)
  };
  const handleOnCard = (index: number) => {
    const VbankList = addbanklist[index];

    reset({
      employee_bank_id: VbankList.employee_bank_id,
      bank_address_id: VbankList.bank_address_id,
      ddl_bank_name_id: VbankList?.ddl_bank_name_id,
      txt_branch_name: VbankList.txt_branch_name,
      txt_ifsc_code: VbankList.txt_ifsc_code,
      txt_account_name: VbankList.txt_account_name,
      txt_account_number: VbankList.txt_account_number,
      txt_bank_address_line1: VbankList.txt_bank_address_line1,
      txt_bank_address_line2: VbankList.txt_bank_address_line2,
      txt_bank_routing_number: VbankList?.txt_bank_routing_number,
      txt_bank_swift_code: VbankList?.txt_bank_swift_code,
      txt_bank_micr_code: VbankList?.txt_bank_micr_code,
      reference_id: VbankList?.reference_id,
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };
  const handleOnEdit = () => {
    let VbankList = getValues();

    const vSelectedAddressInd = addbanklist.findIndex(
      (x) => x.bank_address_id === VbankList.bank_address_id
    );

    const vSelectedbank = addbanklist[vSelectedAddressInd];
    const VbankLists = bankList?.data.find(
      (x: any) => x.bank_id == VbankList?.ddl_bank_name_id
    );

    vSelectedbank.bank_address_id = VbankList.bank_address_id;
    vSelectedbank.ddl_bank_name_id = VbankList?.ddl_bank_name_id;
    (vSelectedbank.txt_bank_name = VbankLists?.bank_name),
      (vSelectedbank.txt_branch_name = VbankList.txt_branch_name);
    vSelectedbank.txt_ifsc_code = VbankList.txt_ifsc_code;
    vSelectedbank.txt_account_name = VbankList.txt_account_name;
    vSelectedbank.txt_account_number = VbankList.txt_account_number;
    vSelectedbank.txt_bank_address_line1 = VbankList.txt_bank_address_line1;
    vSelectedbank.txt_bank_address_line2 = VbankList.txt_bank_address_line2;
    vSelectedbank.txt_bank_routing_number = VbankList?.txt_bank_routing_number;
    vSelectedbank.reference_id = VbankList?.reference_id;
    vSelectedbank.employee_bank_id = VbankList.employee_bank_id;
    (vSelectedbank.txt_bank_swift_code = VbankList?.txt_bank_swift_code),
      (vSelectedbank.txt_bank_micr_code = VbankList?.txt_bank_micr_code),
      setbankList((prev) => [...addbanklist]);
    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
    });
    employeeSectionStore.setPersonalInfo(
      pIndex,
      addbanklist,
      "employee_bank_details"
    );
  };
  console.log("employee111111111111111111111", addbanklist);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: any = defaultValue;
      await handleSubmit(
        (param: any) => {
          params = { employee_bank_details: addbanklist };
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
      addbanklist.length = 0;
    },
  }));
  console.log("addbanklist", addbanklist);

  return (
    <FormProvider {...formMethods}>
      <Grid container spacing={1}>
        {columns?.txt_bank_name?.column_visibility && (
          <Grid
            xs={12}
            sm={5}
            md={3}
            sx={{ order: columns?.txt_bank_name?.column_sequence_no }}
          >
            <SelectRF
              placeholder="-Select-"
              label={columns?.txt_bank_name?.column_display_name_1}
              name="ddl_bank_name_id"
              disabled={props?.updateProperties?.isDisable}
            >
              <Option key={0} value={0}>
                {"-Select-"}
              </Option>
              {!isBankLoading && bankList?.data
                ? bankList?.data.map((data: any) => (
                    <Option key={data.bank_id} value={data.bank_id}>
                      {data.bank_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_branch_name?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={3}
            sx={{ order: columns?.txt_branch_name?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_branch_name?.column_display_name_1}
              name="txt_branch_name"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_ifsc_code?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={3}
            sx={{ order: columns?.txt_ifsc_code?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_ifsc_code?.column_display_name_1}
              name="txt_ifsc_code"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_account_name?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={3}
            sx={{ order: columns?.txt_account_name?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_account_name?.column_display_name_1}
              name="txt_account_name"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_account_number?.column_visibility && (
          <Grid
            xs={12}
            sm={5}
            md={3}
            sx={{ order: columns?.txt_account_number?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_account_number?.column_display_name_1}
              name="txt_account_number"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_bank_routing?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={3}
            sx={{ order: columns?.txt_bank_routing?.column_sequence_no }}
          >
            <InputRF
              label={"SWIFT.Code"}
              name="txt_bank_swift_code"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_bank_routing?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={3}
            sx={{ order: columns?.txt_bank_routing?.column_sequence_no }}
          >
            <InputRF
              label={"MICR.Code"}
              name="txt_bank_micr_code"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_bank_routing?.column_visibility && (
          <Grid
            xs={12}
            sm={3}
            md={3}
            sx={{ order: columns?.txt_bank_routing?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_bank_routing?.column_display_name_1}
              name="txt_bank_routing_number"
              disabled={props?.updateProperties?.isDisable}
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_bank_address_line1?.column_visibility && (
          <Grid
            xs={10}
            sm={6}
            md={5.7}
            sx={{ order: columns?.txt_bank_address_line1?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_bank_address_line1?.column_display_name_1}
              name="txt_bank_address_line1"
              disabled={props?.updateProperties?.isDisable}
            ></TextAreaRF>
          </Grid>
        )}
        {columns?.txt_bank_address_line2?.column_visibility && (
          <Grid
            xs={10}
            sm={11.3}
            md={5.8}
            sx={{ order: columns?.txt_bank_address_line2?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_bank_address_line2?.column_display_name_1}
              name="txt_bank_address_line2"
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
              order: columns?.btn_bank_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_bank_button?.column_display_name_2}>
              <IconButton
                onClick={handleOnEdit}
                size="sm"
                aria-label="Add"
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
              order: columns?.btn_bank_button?.column_sequence_no,
            }}
          >
            <Tooltip title={columns?.btn_bank_button?.column_tool_tip}>
              <IconButton
                onClick={handelonaddclick}
                size="sm"
                variant="soft"
                color="primary"
                disabled={props?.updateProperties?.isDisable}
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
        {addbanklist?.map((item, index) => (
          <Card
            key={item?.sponsor_location_contact_id}
            sx={{ flex: "1 1 auto", maxWidth: "350px", minWidth: "350px" }}
          >
            <CardContent>
              <Typography
                startDecorator={
                  <FormLabelAT
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_bank_name.column_display_name_1}:-`}</FormLabelAT>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_bank_name}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_branch_name.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_branch_name}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_ifsc_code.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_ifsc_code}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_account_name.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_account_name}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_account_number.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_account_number}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_bank_routing.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_bank_routing_number}
                  </Typography>
                }
              ></Typography>

              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_bank_address_line1.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_bank_address_line1}
                  </Typography>
                }
              ></Typography>
              <Typography
                startDecorator={
                  <Typography
                    level="title-sm"
                    sx={{ fontSize: "bold" }}
                  >{`${columns?.txt_bank_address_line2.column_display_name_1}:-`}</Typography>
                }
                endDecorator={
                  <Typography level="title-sm" sx={{ fontSize: "bold" }}>
                    {" "}
                    {item?.txt_bank_address_line2}
                  </Typography>
                }
              ></Typography>

              {/* <Typography startDecorator={<Typography level="title-sm" >{"State:-"}</Typography>} endDecorator={item?.txt_state} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"District:-"}</Typography>} endDecorator={item?.txt_district} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"Pin Code:-"}</Typography>} endDecorator={item?.txt_pin} ></Typography>

                                <Typography startDecorator={<Typography level="title-sm" >{"City:-"}</Typography>} endDecorator={item?.txt_city} ></Typography>
                                <Typography startDecorator={<Typography level="title-sm" >{"Address:-"}</Typography>} endDecorator={item?.txt_address} ></Typography> */}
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
export default React.memo(Ems_employee_master_bank_info_segment);
Ems_employee_master_bank_info_segment.displayName =
  "Ems_employee_master_bank_info_segment";
