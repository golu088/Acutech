import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Stack, styled, Tooltip, Typography } from "@mui/joy";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { FormProvider, useForm } from "react-hook-form";
import SaveIcon from "@mui/icons-material/Save";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Ems_emp_prov_mont_atten_tabular_sgm from "./ems_emp_prov_mont_atten_tabular_sgm";
import Ems_emp_prov_mont_atten_list_sgm from "./ems_emp_prov_mont_atten_list_sgm";
import {
  IAttendanceEntry,
  IAttenValidationReq,
  IButtoFlag,
  IButtonLoading,
  IDataValidation,
  IDutyList,
  IEmpAttendanceRecord,
  IJsonAttendanceDetails,
  IJsonAttendanceHeader,
  IJsonAttendanceRes,
  IMonthAtteFormTab,
} from "./Iems_emp_prov_mont_attendance_section";
import { IInsertUpdateEmployeeProvMonthlyAttEP } from "@acutech_WEP_FORMS/EMS/ems_employee_provisional_monthly_attendanceWEB/Iems_employee_provisional_monthly_attendanceWEB";
import { toast } from "react-toastify";
import { GetEmpMonthlyAtteValidationEP, InsertUpdateEmployeeProvMonthlyAttEP } from "@acutech_WEP_FORMS/EMS/ems_employee_provisional_monthly_attendanceWEB/ems_employee_provisional_monthly_attendanceWEB";
import { format } from "date-fns";
import { exportAttendancePerDateSheetDetailed } from "./ems_employee_provi_atten_download_temp";
import ExcelPreviewUpload from "./ExcelPreviewUpload";
import { IProvAttDefaultValue } from "./ems_emp_prov_mont_atten_filter_sgm";

const VisuallyHiddenInput = styled('input')`
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  bottom: 0;
  left: 0;
  white-space: nowrap;
  width: 1px;
`;


interface IDefaultValue {
  tgl_view_mode: "LIST_VIEW" | "TABULAR_VIEW";
}

const defaultValue: IDefaultValue = {
  tgl_view_mode: "TABULAR_VIEW",
};

interface IProps {
  attendanceList: IEmpAttendanceRecord[];
  segmentColValues: IMonthAtteFormTab;
  refreshData: () => void;
  isLoading?: boolean;
  selectedFilter: IProvAttDefaultValue | undefined
}

interface IPopupRef {
  getSelecedData(): Promise<IEmpAttendanceRecord[] | undefined>;
  getAllData(): Promise<IEmpAttendanceRecord[] | undefined>;
  crearAll(): boolean;

}

const Ems_emp_prov_mont_atten_sgm = ({ attendanceList, segmentColValues, refreshData, isLoading, selectedFilter }: IProps) => {

  const columnMonth = segmentColValues?.tab_monthly_attendance?.columns;
  const [defaulltColor, setDefaultColor] = React.useState<string | undefined>();

  const popRef = React.useRef<IPopupRef>(null);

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

  const viewModeWatch = watch("tgl_view_mode");

  const [buttonLoading, setButtonLoading] = React.useState<IButtonLoading>({
    isSaving: false,
    isValidating: false,
    isApprovedButtonVisible: false
  });
  const [validateList, setValidationList] = React.useState<IDataValidation[]>([]);  

  const validate = async () => {
    debugger;
    const data = await popRef.current?.getSelecedData();

    const jsonAttendance: IJsonAttendanceRes = getResData(
      data as IEmpAttendanceRecord[], "VALIDATE"
    );

    if (jsonAttendance?.json_employee_attendance_details?.length < 1) {
      toast.warn(`Nothing to validate.`);
      return;
    }

    const duplicateDutyErrors = validateDuplicateDutyEntries(
      data as IEmpAttendanceRecord[]
    );

    if (duplicateDutyErrors.length > 0) {
      toast.error(duplicateDutyErrors[0]);
      return;
    }

    setButtonLoading((prev) => ({ ...prev, isValidating: true }));

    try {
      const req: IAttenValidationReq = {
        attendance_json: JSON.stringify([jsonAttendance]),
        status: true,
        org_id: 5
      };

      const res = await GetEmpMonthlyAtteValidationEP(req);
      const data = res?.data;
      if (data) {
        setValidationList(data as IDataValidation[]);
        const hasValidationError = data?.some((item: IDataValidation) => item.validation_status === 0);
        if (hasValidationError === true) {
          toast.error("Validation failed");
        } else {
          setDefaultColor('#006600');
          toast.success("Attendance successfully verified.");
        }
        setButtonLoading((prev) => ({ ...prev, isApprovedButtonVisible: true }));
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setButtonLoading((prev) => ({ ...prev, isValidating: false }));
    }

  };

  const onHandleDownloadTemplate = React.useCallback(async () => {

    let data: IEmpAttendanceRecord[] = await popRef.current?.getAllData() as IEmpAttendanceRecord[];

    if (data?.length < 1) {
      toast.error("Nothing to download");
      return;
    }

    exportAttendancePerDateSheetDetailed(data);

    console.log('IEmpAttendanceRecord-', data);



  }, [popRef.current, exportAttendancePerDateSheetDetailed])

  const modalRef = React.useRef(null);

  const onhandleClickButton = React.useCallback(async (flag: IButtoFlag) => {
    let data: IEmpAttendanceRecord[] | undefined = [];

    if (flag === "VALIDATE") {
      await validate();
      return;
    }


    if (flag === "DOWNLOAD") {
      await onHandleDownloadTemplate();
      return;
    }

    // if (flag === "UPLOAD") {
    //   alert('cc');
    //   modalRef.current?.openModal();
    //   return;
    // }

    if (flag === "APPROVED") {
      data = await popRef.current?.getSelecedData();
      const validationMessages: string[] = [];

      data?.forEach((employee) => {
        Object.entries(employee).forEach(([key, value]) => {
          if (key === "employee_code" || key === "employee_name") return;
          const attendanceEntry = value as IAttendanceEntry;

          if (attendanceEntry?.duty_list) {
            attendanceEntry.duty_list.forEach((duty) => {
              if (duty.is_validated === false) {
                validationMessages.push(
                  `Validation failed for <strong>${employee.employee_name}</strong> (<code>${employee.employee_code}</code>) on <strong>${key}</strong>, Duty Assigned Number: <strong>${duty.duty_assigned_number}</strong>`
                );
              }
            });
          }
        });
      });

      if (validationMessages.length > 0) {
        const msg = validationMessages[0];
        toast.error(
          <div dangerouslySetInnerHTML={{ __html: `<span>${msg}</span>` }} />
        );
        return;
      }
    } else {
      data = await popRef.current?.getAllData();
    }

    const jsonAttendance: IJsonAttendanceRes = getResData(
      data as IEmpAttendanceRecord[], flag
    );
    if (jsonAttendance?.json_employee_attendance_details?.length < 1) {
      toast.warn(`Nothing to ${flag === "APPROVED" ? "approve" : "save"}.`);
      return;
    }
    try {
      setButtonLoading((prev) => ({ ...prev, isSaving: true }));
      const attendanceData: IInsertUpdateEmployeeProvMonthlyAttEP = {
        flag: "",
        attendance_json: JSON.stringify([jsonAttendance]),
        status: true,
        installation_id: 1,
        org_id: 1,
        json_filter: "",
      };
      const res = await InsertUpdateEmployeeProvMonthlyAttEP(
        attendanceData
      );

      setValidationList([]);
      setDefaultColor(undefined);


      refreshData && refreshData();
      toast[res.action as "success"](res?.title);
      setButtonLoading((prev) => ({ ...prev, isApprovedButtonVisible: false }));
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setButtonLoading((prev) => ({ ...prev, isSaving: false }));
    }



  }, [onHandleDownloadTemplate]);

  React.useEffect(() => {
    setValidationList([]);
    setDefaultColor(undefined);
  }, [selectedFilter])

  const getResData = (data: IEmpAttendanceRecord[], flag: IButtoFlag) => {
    const headerData: IJsonAttendanceHeader[] = [];
    const linesData: IJsonAttendanceDetails[] = [];

    data?.forEach((x: IEmpAttendanceRecord) => {
      const row = Object.entries(x);

      console.log("IEmpAttendanceRecord-", Boolean(x?.approval_status));


      row?.forEach(([key, v]) => {
        const value = v as IAttendanceEntry;

        value?.duty_list?.forEach((duty: IDutyList) => {
          const headerRes: IJsonAttendanceHeader = {
            employee_id: duty.employee_id,
            card_number: duty.card_number,
            date: duty.date,
            employee_date_ref_id: duty.employee_date_ref_id,
            duty_assigned_number: duty.duty_assigned_number,
            duty_assigned_notes: duty.duty_assigned_notes,
            is_overtime: duty.is_overtime,
            overtime_reason: duty.overtime_reason,
            overtime_hours: duty.overtime_hours ? format(new Date(duty.overtime_hours as Date), 'hh:mm') as string : null,
            employee_provisional_monthly_attendance_id: duty?.employee_provisional_monthly_attendance_id,
            overtime_approved_by: duty?.overtime_approved_by?.employee_id as number,
            overtime_start_date: duty?.overtime_start_date ?? null,
            overtime_end_date: duty?.overtime_end_date ?? null,
            is_validated: duty.is_validated ?? false,
            //is_validated: (flag === "SAVE" || flag === "VALIDATE") && Boolean(x?.approval_status) !== true? false: duty.is_validated ?? false,
            is_approved: flag === "APPROVED" ? true : false,
            schedule_check_in: duty?.schedule_check_in,
            schedule_check_out: duty?.schedule_check_out

          };
          headerData?.push(headerRes);

          duty?.duty_assignments?.forEach((lines: IJsonAttendanceDetails) => {

            const res: IJsonAttendanceDetails = {
              attendance_id: lines?.attendance_id ?? null,
              ref_id: lines?.ref_id ?? '',
              employee_date_ref_id: lines?.employee_date_ref_id,
              punch_biometric_id: lines?.punch_biometric_id,
              punch_time: lines?.punch_time && lines?.punch_time !== "" ? lines?.punch_time : null,
              duty_assigned_number: lines?.duty_assigned_number,
              notes: lines?.notes,
              flag: lines?.flag,
              emp_prov_monthly_attd_detail_id: lines?.emp_prov_monthly_attd_detail_id,
              position: lines?.position,
              sequence: lines?.sequence
            };
            linesData?.push(res);
          });
        });
      });
    });

    const jsonAttendance: IJsonAttendanceRes = {
      json_employee_attendance_header: headerData,
      json_employee_attendance_details: linesData,
    };
    return jsonAttendance;
  };

  const onHandleApprovalBn = React.useCallback((isVisible: boolean) => {
    setButtonLoading((prev) => ({ ...prev, isApprovedButtonVisible: false }));
  }, []);

  const onHandleDefaultColor = React.useCallback(() => {
    setDefaultColor(undefined);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    console.log('file-', file);


    // if (file) {
    //   modalRef.current?.uploadFile(file); // calls modal logic
    //   e.target.value = ''; // reset input
    // }
  };

  const validateDuplicateDutyEntries = (
    data: IEmpAttendanceRecord[]
  ): string[] => {
    const errors: string[] = [];

    data?.forEach((employee) => {
      const uniqueMap = new Set<string>();

      Object.entries(employee).forEach(([key, value]) => {
        if (
          [
            "employee_name",
            "employee_code",
            "employee_id",
            "card_number",
            "department_name",
            "department_display_name",
            "department_code",
            "approval_status",
          ].includes(key)
        ) {
          return;
        }

        const attendanceEntry = value as IAttendanceEntry;

        if (!attendanceEntry?.duty_list?.length) return;

        attendanceEntry.duty_list.forEach((duty) => {
          const checkIn = duty?.duty_assignments?.find(
            (x) => x.flag === "CHECKIN"
          )?.punch_time;

          const checkOut = duty?.duty_assignments?.find(
            (x) => x.flag === "CHECKOUT"
          )?.punch_time;

          const uniqueKey = [
            employee.employee_id,
            duty.date,
            checkIn,
            checkOut,
          ].join("_");

          if (uniqueMap.has(uniqueKey)) {
            errors.push(
              `${employee.employee_name} (${employee.employee_code}) - Duplicate duty entry found on ${duty.date}`
            );
          } else {
            uniqueMap.add(uniqueKey);
          }
        });
      });
    });

    return errors;
  };

  return (
    <LayoutSet1
      toolbar={
        <FormProvider {...formMethods}>
          <Stack direction={"row"} spacing={2}>
            {columnMonth?.btn_validate?.column_visibility && (
              <Button
                title={"Validate"}
                size="sm"
                color="success"
                startDecorator={
                  <CheckCircleOutlineIcon fontSize="small"></CheckCircleOutlineIcon>
                }
                loading={buttonLoading?.isValidating}
                onClick={() => {
                  onhandleClickButton("VALIDATE");
                }}
                sx={{ order: columnMonth?.btn_validate?.column_sequence_no }}
              >
                {columnMonth?.btn_validate?.column_display_name_1}
              </Button>
            )}

            {columnMonth?.btn_save?.column_visibility && (
              <Button
                title={"Search"}
                size="sm"
                color="primary"
                startDecorator={<SaveIcon fontSize="small"></SaveIcon>}
                loading={buttonLoading?.isSaving}
                onClick={() => {
                  onhandleClickButton("SAVE");
                }}
                sx={{ order: columnMonth?.btn_save?.column_sequence_no }}
              >
                {columnMonth?.btn_save?.column_display_name_1}
              </Button>
            )}

            {columnMonth?.btn_approved?.column_visibility &&
              buttonLoading.isApprovedButtonVisible === true && (
                <Button
                  title={"Approved"}
                  size="sm"
                  color="primary"
                  loading={buttonLoading?.isSaving}
                  startDecorator={
                    <CheckCircleOutlineIcon fontSize="small"></CheckCircleOutlineIcon>
                  }
                  onClick={() => {
                    onhandleClickButton("APPROVED");
                  }}
                  sx={{ order: columnMonth?.btn_approved?.column_sequence_no }}
                >
                  {columnMonth?.btn_approved?.column_display_name_1}
                </Button>
              )}

            {/* <Button
              title={"Download Template"}
              size="sm"
              color="primary"
              startDecorator={
                <CheckCircleOutlineIcon fontSize="small"></CheckCircleOutlineIcon>
              }
              onClick={() => {
                onhandleClickButton("DOWNLOAD");
              }}
              sx={{ order: 9999 }}
            >
              Download Template
            </Button>

            <Button
              component="label"
              title={"Upload Template"}
              role={undefined}
              size="sm"
              color="primary"
              startDecorator={
                <CheckCircleOutlineIcon fontSize="small"></CheckCircleOutlineIcon>
              }
              sx={{ order: 9999 }}
            >
              Upload Template
              <VisuallyHiddenInput type="file" onChange={handleFileChange} />
            </Button> */}

            {/* <Tooltip arrow title="View Mode">
              <ToggleButtonGroupRF
                name="tgl_view_mode"
                title="View Mode"
                label={""}
                variant={"soft"}
                completelyHideLabel={true}
                togglesx={{
                  display: "flex",
                  flex: "1 1 auto",
                  flexWrap: { xs: "wrap", sm: "nowrap" },
                  "& .MuiButton-root": {
                    alignItems: "flex-end",
                  },
                }}
                size="sm"
              >
                <Button value="LIST_VIEW" size="sm">
                  {"List View"}
                </Button>

                <Button value="TABULAR_VIEW" size="sm">
                  {"Tabular View"}
                </Button>
              </ToggleButtonGroupRF>
            </Tooltip> */}
          </Stack>
        </FormProvider>
      }
    >
      {viewModeWatch === "LIST_VIEW" ? (
        <Ems_emp_prov_mont_atten_list_sgm></Ems_emp_prov_mont_atten_list_sgm>
      ) : viewModeWatch === "TABULAR_VIEW" ? (
        <Ems_emp_prov_mont_atten_tabular_sgm
          ref={popRef}
          attendanceList={attendanceList}
          validateList={validateList}
          onHandleApprovalBn={onHandleApprovalBn}
          defaulltColor={defaulltColor}
          onHandleDefaultColor={onHandleDefaultColor}
          isLoading={isLoading}
        ></Ems_emp_prov_mont_atten_tabular_sgm>
      ) : (
        <React.Fragment></React.Fragment>
      )}

      <ExcelPreviewUpload ref={modalRef} />
    </LayoutSet1>
  );
};

export default React.memo(Ems_emp_prov_mont_atten_sgm);
Ems_emp_prov_mont_atten_sgm.displayName = "Ems_emp_prov_mont_atten_sgm";
