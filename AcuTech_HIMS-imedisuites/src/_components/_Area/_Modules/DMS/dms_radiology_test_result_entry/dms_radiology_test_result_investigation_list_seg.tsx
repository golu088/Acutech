"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  ButtonGroup,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import Dms_radiology_test_result_investigation_tabs_seg from "./dms_radiology_test_result_investigation_tabs_seg";
import { useAppDispatch, useAppSelector } from "@my_redux/hooks";
import {
  selectPageHeaderRd,
  setPageHeaderRx,
} from "@my_redux/features/HeaderRx/headerSlice";
import {
  IHeaderData,
  IInvetigationFilterTabDetails,
  IJsonMammogram,
  IMammogramTable,
  INavigatorItem,
  IRadioInvestiListTabDetails,
} from "./Idms_radiology_test_result_entry_section";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";

import PrintIcon from "@mui/icons-material/Print";
import CheckboxRF from "@acutech_lib/CheckboxRF";
interface IProps {
  header_ref_id: string;
  saveTab: string;
  edit: boolean;
  patientDetail:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null
    | undefined;
  patientIds: {
    patient_id: number;
    encounter_id: number;
    temp_bill: string;
    billing_header_id: number;
    patient_test_result_id: number;
  };
  tab_investigation_list: IRadioInvestiListTabDetails;
  tab_investigation_filter_tabs?: IInvetigationFilterTabDetails;
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: number;
  };
  SamplePathoDataOPD: IHeaderData[];
}
interface IdefaultValue {
  txt_filter_key?: string;
  ddl_category?: string;
  ddl_group_by?: string;
}
const initValues: IdefaultValue = {
  txt_filter_key: "",
  ddl_category: "All Category",
  ddl_group_by: "APPROVAL_STATUS",
};
export type IInvestigationDataRef = {
  getData(): {
    mammogram_data: IJsonMammogram[];
    mammogram_tabel: IMammogramTable[];
  };
};
interface IOptions {
  icon: React.ReactNode;
  action: null;
  label: string;
  code: string;
  tooltip: string;
}
const options: IOptions[] = [
  {
    icon: <PrintIcon></PrintIcon>,
    action: null,
    label: "Print",
    code: "Print",
    tooltip: "Print",
  },
];
const Dms_radiology_test_result_investigation_list_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const InvestigationDataRef = React.useRef<IInvestigationDataRef>(null);
  const dispatch = useAppDispatch();
  const pageHeader = useAppSelector(selectPageHeaderRd);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const formMethods = useForm<IdefaultValue>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  const grpByData = [
    { value: "APPROVAL_STATUS", label: "Approval Status" },
    { value: "CATEGORY", label: "Category" },
  ];

  const filterCateWise = React.useMemo(() => {
    const uniqueDeptIds: string[] = ["All Category"];

    props?.SamplePathoDataOPD?.forEach((item: { department_name: string }) => {
      if (!uniqueDeptIds?.includes(item?.department_name)) {
        uniqueDeptIds?.push(item?.department_name);
      }
    });

    return uniqueDeptIds;
  }, [props?.SamplePathoDataOPD]);
  const GroupByData = watch("ddl_group_by");
  const cateFiltData = watch("ddl_category");
  const FiltKeyData = watch("txt_filter_key");
  const [count, setCount] = React.useState<number>(0);
  const TotalCount = React.useCallback(async (totalLength: number) => {
    setCount(totalLength);
    return totalLength;
  }, []);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const cInvestigationData =
          await InvestigationDataRef.current?.getData();
        return cInvestigationData;
      },
    }),
    [],
  );
  const handleOnClick = React.useCallback(async () => {
    dispatch(
      setPageHeaderRx({
        ...pageHeader,
        is_navigatior_open: !pageHeader.is_navigatior_open,
      }),
    );
  }, [pageHeader]);
  const tab_investigation_list = props.tab_investigation_list;
  const columns = props.tab_investigation_list.columns;
  console.log("columns", props.tab_investigation_filter_tabs);
  const [resTabValue, setResTabValue] = React.useState<string>();
  const handleTabChange = React.useCallback((value: string) => {
    setResTabValue(value);
  }, []);
  console.log("resTabValue", resTabValue);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_investigation_list.tab_display_name_1}
        isEmpty={Number(props.billingNo?.billing_header_no) === 0}
        // isLoading={props?.showGrid}
        emptyMessage={<Typography>Please select the Bill No.</Typography>}
        toolbarSx={{ flexGrow: 1 }}
        toolbar={
          <Stack
            direction="row"
            sx={{
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* {resTabValue === "APPROVED" && ( */}
            <Grid container sx={containerSpacing2CSS} xs={12}>
              <Grid xs={12} sm={4} display={"flex"}>
                <Stack
                  sx={{
                    flexGrow: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {columns?.lbl_totalcount?.column_visibility && (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography fontSize={"sm"}>
                        {columns?.lbl_totalcount?.column_display_name_1}
                      </Typography>
                      <Typography fontSize={"sm"}> {count ?? 0} </Typography>
                    </Stack>
                  )}
                </Stack>
              </Grid>
              {props?.tab_investigation_filter_tabs?.columns
                ?.swt_print_with_heading?.column_visibility &&
                resTabValue === "APPROVED" && (
                  <Grid xs={12} sm={4}>
                    <CheckboxRF
                      name="swt_print_with_heading"
                      label={
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_print_with_heading?.column_display_name_1
                      }
                    ></CheckboxRF>
                  </Grid>
                )}
              {props?.tab_investigation_filter_tabs?.columns
                ?.swt_attached_digital_signature?.column_visibility &&
                resTabValue === "APPROVED" && (
                  <Grid xs={10} sm={4}>
                    <CheckboxRF
                      name="swt_attached_digital_signature"
                      label={
                        props?.tab_investigation_filter_tabs?.columns
                          ?.swt_attached_digital_signature
                          ?.column_display_name_1
                      }
                    ></CheckboxRF>
                  </Grid>
                )}
            </Grid>
            {/* )} */}
          </Stack>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.txt_filter_key?.column_visibility && (
            <Grid xs={12} sm={6}>
              <InputRF
                name="txt_filter_key"
                label={null}
                placeholder={"Filter key"}
                title={"Filter key"}
                startDecorator={
                  <>
                    {columns?.ddl_category?.column_visibility && (
                      <SelectRF
                        name="ddl_category"
                        placeholder={"Category"}
                        title={"Category"}
                        sx={inputStartDecorator1CSS}
                      >
                        {filterCateWise?.map((item, index) => (
                          <Option key={item} value={item}>
                            {item}
                          </Option>
                        ))}
                      </SelectRF>
                    )}
                  </>
                }
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_group_by?.column_visibility && (
            <Grid xs={12} sm={6}>
              <SelectRF
                name="ddl_group_by"
                label={null}
                placeholder={"Group By"}
                title={"Group By"}
                startDecorator={
                  <Typography level="body-sm">
                    {columns?.ddl_group_by?.column_display_name_1}
                  </Typography>
                }
              >
                {grpByData?.map((item, index) => (
                  <Option key={index} value={item.value}>
                    {item.label}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}

          {props.tab_investigation_filter_tabs?.tab_visibility && (
            <Grid xs={12}>
              <Dms_radiology_test_result_investigation_tabs_seg
                SamplePathoDataOPD={props?.SamplePathoDataOPD}
                GroupByData={GroupByData}
                // navlistData={props?.navlistData}
                tab_investigation_filter_tabs={
                  props.tab_investigation_filter_tabs
                }
                saveTab={props?.saveTab}
                billingNo={props?.billingNo}
                patientIds={props?.patientIds}
                ref={InvestigationDataRef}
                cateFiltData={cateFiltData}
                FiltKeyData={FiltKeyData}
                TotalCount={TotalCount}
                patientDetail={props?.patientDetail}
                edit={props?.edit}
                handleTabChange={handleTabChange}
                header_ref_id={props?.header_ref_id}
              />
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_test_result_investigation_list_seg);
Dms_radiology_test_result_investigation_list_seg.displayName =
  "Dms_radiology_test_result_investigation_list_seg";
