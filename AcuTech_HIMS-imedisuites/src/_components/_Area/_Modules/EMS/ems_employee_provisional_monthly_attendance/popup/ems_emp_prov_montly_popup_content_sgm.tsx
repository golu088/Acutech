import * as React from "react";
import { QuickCode } from "@acutech_modules/BMS/bms_item_price_list_entry_form/Ibms_item_price_list_entry_form";
import { GlobalDateTimeFormat, GlobalDateTimeFormatWithSec } from "@acutech_utils/appConstants";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { AccordionGroup, Button, Grid, Sheet, Table } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { v4 as uuidv4 } from "uuid";

import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import DutyModal from "./DutyModal";
import _ from "lodash";
import { IAttedanceDetails } from "./ems_emp_prov_montly_popup_sgm";
import {
  IAttendanceData,
  IJsonAttendanceDetails,
  IJsonAttendanceHeader,
  IJsonAttendanceRes,
} from "../Iems_emp_prov_mont_attendance_section";
import Ems_emp_prov_attendace_component_sgm from "./ems_emp_prov_attendace_component_sgm";
import Ems_emp_prov_attendace_temp_row_sgm from "./ems_emp_prov_attendace_temp_row_sgm";
import { validateInputDate } from "./validateAttendanceData";
import { ISelectedData } from "../ems_emp_prov_mont_atten_tabular_sgm";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";

interface IAttendanceList {
  in_id: number;
  in_date: string;
  out_id: number;
  out_date: string;
}

export interface ITempAttendanceList {
  attendance_id: number | null;
  attendance_ref_id: string;
  date: string|null;
  reference: string;
  notes?: string;
  status?: IStatusValues|null;
  id?: string;
  dutyAssignedNumber?: number;
  added_flag?:"CUSTUM"|"BIOMETIC",
  emp_prov_monthly_attd_detail_id:number|null
}

interface IAttendanceList {
  in_id: number;
  in_date: string;
  out_id: number ;
  out_date: string ;
}

const parseInterfaceData = (
  data: string | null | undefined
): IAttendanceList[] => {
  if (typeof data !== "string" || !data.trim()) return [];

  return data
    .split("@")
    .map((entry) => {
      try {
        const inMatch = entry.match(/IN_ID\s*:\s*(\d+)\s*#IN\s*:\s*([\d\-:\s]+)/);
        if (!inMatch) return null;

        const [, in_id, in_date] = inMatch;

        const outMatch = entry.match(/OUT_ID\s*:\s*(\d+)\s*#OUT\s*:\s*([\d\-:\s]+)/);
        const out_id = outMatch ? parseInt(outMatch[1], 10) : null;
        const out_date = outMatch ? outMatch[2].trim() : null;


        console.log('outMatch',out_date);
        

        return {
          in_id: parseInt(in_id, 10),
          in_date: in_date.trim(),
          out_id,
          out_date,
        };
      } catch {
        return null;
      }
    })
    .filter((item): item is IAttendanceList => item !== null);
};

interface IDefaultValue {
  AttendanceList: IAttendanceData[];
  TempAttendanceList: ITempAttendanceList[];
}
const defaultValue: IDefaultValue = {
  AttendanceList:[
      {
        reference_id: uuidv4(),
        check_in_ref_id:  uuidv4(),
        check_out_ref_id: uuidv4(),
        ddl_duty_assigned: 1,
        txt_notes: "",
        swt_is_overtime: false,
        txt_ot_reason: "",
        atc_ot_approved_by: null,
        dt_ot_hours: null,
        dt_ot_end_time:null,
        dt_ot_start_time:null,
        flag: "MAIN_CHECKED",
        position:0
      },
    ],
  TempAttendanceList: [],
};

interface IProps {
  value: string;
  attendanceDetails: IAttedanceDetails;
  getAttendanceDetails: (vAttendanceData: IJsonAttendanceRes) => void;
  selectedDefaultData?: ISelectedData | undefined
  
}
interface ISegmentProperty {
  isCheckinPopoverShow: boolean;
  buttonIndex: number;
  attendance_id: number;
  attendance_ref_id: string | null;
  selectedButton?: IStatusValues | undefined;
  selectedData?: ITempAttendanceList;
}

const Ems_emp_prov_montly_popup_content_sgm = ({
  value,
  attendanceDetails,
  getAttendanceDetails,
  selectedDefaultData,
  ref
}: IProps& {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const [currentDutyNumber, setCurentDutyNumber] = React.useState(1);

  const { getValues, setValue, control, watch } = formMethods;
    const vGetValue = getValues();

  const [stripe, setStripe] = React.useState("odd");

  const [filteredDutyList, setFilteredDutyList] = React.useState<QuickCode[]>();

  const [segmentProperty, setSegmentProperties] = React.useState<
    ISegmentProperty
  >({
    isCheckinPopoverShow: false,
    buttonIndex: -1,
    attendance_id: 0,
    attendance_ref_id: null,
  });

  const {
    fields: attendanceList,
    update: updateMainAttendance,
    remove: removeMainAttendance,
    append: appendMainAttendance,
  } = useFieldArray({
    control,
    name: "AttendanceList",
  });

  const uniqueDuties = React.useMemo<number[]>(() => {
    return attendanceList
      ?.map((item) => item.ddl_duty_assigned)
      .filter((value, index, self) => self.indexOf(value) === index);
  }, [attendanceList]);

  const {
    fields: tempAttendanceList,
    update: updateTempAttendance,
    append: appendTempAttendance,
    remove:removeTempAttendance,
  } = useFieldArray({
    control,
    name: "TempAttendanceList",
  });

  const { data: dutyAssignedList } = useQuery({
    queryKey: ["DUTY_ASSIGNED"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("DUTY_ASSIGNED", true, 5, 1);
    },
  });

React.useEffect(() => {
  if (selectedDefaultData?.linesData && selectedDefaultData?.linesData?.length > 0) {
    setValue("TempAttendanceList", selectedDefaultData.linesData);

    if (selectedDefaultData.headerData && selectedDefaultData.headerData?.length > 0) {
      setValue("AttendanceList", selectedDefaultData.headerData);
    }
  }
}, [selectedDefaultData]);

  React.useEffect(() => {
    if (dutyAssignedList?.data) {
      const filterData = dutyAssignedList?.data?.filter(
        (x: QuickCode) => !uniqueDuties.includes(Number(x?.value))
      );
      setFilteredDutyList(filterData ?? dutyAssignedList?.data);
    }
  }, [dutyAssignedList?.data, uniqueDuties]);

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "provisional_attendance", "Approved_By"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "",
        0,
        "",
        "ATTENDANCE_EMPLOYEES_USER",
        true,
        5,
        1,
        ""
      );
    },
  });

  const [biometicDataExist, setBiometicDataExist] = React.useState<boolean>();
  const [reload,setReload] = React.useState(false)

  React.useEffect(() => {
    const formatedValue: IAttendanceList[] = parseInterfaceData(value);

    console.log('formatedValue-',vGetValue);
    

    const data: ITempAttendanceList[] = [];
    formatedValue &&
      formatedValue?.forEach((x: IAttendanceList) => {
        data.push({
          attendance_id: x?.in_id,
          date: x?.in_date,
          reference: "IN",
          attendance_ref_id: uuidv4(),
          emp_prov_monthly_attd_detail_id: null
        });

        if (x?.out_date) {
          data.push({
            attendance_id: x?.out_id,
            date: x?.out_date,
            reference: "OUT",
            attendance_ref_id: uuidv4(),
            emp_prov_monthly_attd_detail_id: null
          });
          
        }
   
      });

      if(!selectedDefaultData?.linesData || selectedDefaultData?.linesData?.length < 1){
        setValue("TempAttendanceList", data ?? []);
      }

      

    setBiometicDataExist(data?.length > 0 || Number(selectedDefaultData?.linesData?.length ?? 0) > 0 );
  }, [value,selectedDefaultData?.linesData]);

  const { data: buttonList } = useQuery<IStatusValues[]>({
    queryKey: ["statusValueKey_ATTENDANCE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetStatusValueEP("ATTENDANCE");
      return res?.data ?? [];
    },
  });


    const getUpdatedData = React.useCallback(() => {
    const mainData: IAttendanceData[] = vGetValue?.AttendanceList;

    const groupesData = _?.groupBy(mainData, "ddl_duty_assigned") || {};

    let formatedHeaderData: IJsonAttendanceHeader[] = [];

    let formatedHeaderDetails: IJsonAttendanceDetails[] = [];
    const groupedFieldsValue = Object.entries(groupesData);

    if (groupedFieldsValue) {
      const refId = uuidv4();
      groupedFieldsValue?.forEach(([key, value]) => {

        const mainCheckInOut = value?.find((x) => x.flag === "MAIN_CHECKED");
        
        const resMain: IJsonAttendanceHeader = {
          employee_id: attendanceDetails?.employee_id,
          card_number: attendanceDetails?.card_number,
          date: attendanceDetails?.date,
          employee_date_ref_id: refId,
          duty_assigned_number: key,
          duty_assigned_notes: mainCheckInOut?.txt_notes ?? "",
          is_overtime: mainCheckInOut?.swt_is_overtime ?? false,
          overtime_reason: mainCheckInOut?.txt_ot_reason ?? "",
          overtime_approved_by: mainCheckInOut?.atc_ot_approved_by as IEmployees1,
          overtime_hours: mainCheckInOut?.dt_ot_hours as Date,
          overtime_end_date: mainCheckInOut?.dt_ot_end_time,
          overtime_start_date: mainCheckInOut?.dt_ot_start_time,
          is_validated: mainCheckInOut?.is_validated ?? true,
          employee_provisional_monthly_attendance_id: mainCheckInOut?.employee_provisional_monthly_attendance_id as number,
          is_approved: false,
          schedule_check_in:mainCheckInOut?.dt_schedule_check_in,
          schedule_check_out:mainCheckInOut?.dt_schedule_check_out
        };
        formatedHeaderData?.push(resMain);

        value?.forEach((x: IAttendanceData) => {
          const vValue = vGetValue?.TempAttendanceList;

          const objIn = vValue?.find(
            (i) => i?.attendance_ref_id === x?.check_in_ref_id
          );

          const objOut = vValue?.find(
            (i) => i?.attendance_ref_id === x?.check_out_ref_id
          );

          const resIn: IJsonAttendanceDetails = {
            attendance_id:objIn?.attendance_id ?? null,
            ref_id: uuidv4(),
            employee_date_ref_id: refId,
            in_id: objIn?.attendance_id ?? null,
            in_date: objIn?.date ?? "",
            punch_biometric_id:objIn?.attendance_id ?? null,
            punch_time: objIn?.date ?? "",
            duty_assigned_number: key,
            notes: objIn?.notes ?? "",
            flag: x?.flag === "MAIN_CHECKED"
              ? "CHECKIN"
              : x?.flag === "TEMP"
                ? "TEMPIN"
                : x?.flag,
            emp_prov_monthly_attd_detail_id: objIn?.emp_prov_monthly_attd_detail_id ?? null,
            in_ref_id: objIn?.attendance_ref_id ?? null,
            out_ref_id: null,
            position:x?.position
          };

          const resOut: IJsonAttendanceDetails = {
            attendance_id:objOut?.attendance_id ?? null,
            ref_id: uuidv4(),
            employee_date_ref_id: refId,
            out_id: (objOut?.attendance_id as number) ?? null,
            out_date: objOut?.date ?? "",
            punch_biometric_id:(objOut?.attendance_id as number) ?? null,
            punch_time: objOut?.date ?? "",
            duty_assigned_number: key,
            notes: objOut?.notes ?? "",
            flag: x?.flag === "MAIN_CHECKED"
              ? "CHECKOUT"
              : x?.flag === "TEMP"
                ? "TEMPOUT"
                : x?.flag,
            emp_prov_monthly_attd_detail_id: objOut?.emp_prov_monthly_attd_detail_id ?? null,
            in_ref_id: null,
            out_ref_id:  objOut?.attendance_ref_id ?? null,
            position:x?.position
          };

          if (
            (resIn?.in_date && resIn?.in_date !== "") ||
            Number(resIn?.in_id ?? 0) > 0
          ) {
            formatedHeaderDetails?.push(resIn);
          }

          if (
            (resOut?.out_date && resOut?.out_date !== "") ||
            Number(resOut?.out_id ?? 0) > 0
          ) {
            formatedHeaderDetails?.push(resOut);
          }
        });
      });
    }

    return {
      json_employee_attendance_header: formatedHeaderData,
      json_employee_attendance_details: formatedHeaderDetails,
    };
  }, [vGetValue, attendanceDetails]);


const getNextPosition = React.useCallback(() => {
  const list = vGetValue?.AttendanceList || [];
  const maxPos = list.reduce((max, item) =>
    item.position !== undefined ? Math.max(max, item.position) : max,
    -Infinity
  );
  return (maxPos === -Infinity ? 0 : maxPos + 1);
}, [vGetValue?.AttendanceList]);


  console.log('getUpdatedDatappp-',getNextPosition());

  

  const onHadleActionButtonClick = React.useCallback(
    (data: ITempAttendanceList, button: IStatusValues) => {
      setSegmentProperties((prev) => ({
        ...prev,
        isCheckinPopoverShow: false,
        attendance_id: 0,
        selectedButton: undefined,
        selectedData: undefined,
        attendance_ref_id: null,
      }));

      const statusCode = button?.code;
      const vValue = vGetValue.TempAttendanceList?.find(
        (x: ITempAttendanceList) =>
          x.attendance_ref_id === data?.attendance_ref_id
      );

      const attendanceList = vGetValue?.AttendanceList;

      const checkInCount =
        attendanceList?.filter(
          (item) =>
            item?.flag === "MAIN_CHECKED" &&
            item?.ddl_duty_assigned === currentDutyNumber &&
            item?.check_in_ref_id &&
            item?.check_in_ref_id !== ""
        )?.length ?? 0;

      const checkOutCount =
        attendanceList?.filter(
          (item) =>
            item?.flag === "MAIN_CHECKED" &&
            item?.ddl_duty_assigned === currentDutyNumber &&
            item?.check_out_ref_id &&
            item?.check_out_ref_id !== ""
        )?.length ?? 0;

      const tempOutCountWTIn =
        attendanceList?.filter(
          (item) =>
            item?.flag === "TEMP" &&
            item?.ddl_duty_assigned === currentDutyNumber &&
            item?.check_out_ref_id &&
            item?.check_out_ref_id !== "" &&
            !(item?.check_in_ref_id && item?.check_in_ref_id !== "")
        )?.length ?? 0;

      if (statusCode !== "WRONG") {
        const { isDateValid } = validateInputDate(
          vValue?.date as string ?? data?.date,
          getUpdatedData()?.json_employee_attendance_details,
          button?.description as string
        );

        if (!isDateValid) {
          return;
        }
      }

      let isValid = false;

      if (statusCode === "CHECK_IN") {
        if (
          attendanceList &&
          attendanceList?.length === 1 &&
          checkInCount === 0
        ) {

          const res: IAttendanceData = {
            reference_id: uuidv4(),
            check_in_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
            check_out_ref_id: null,
            ddl_duty_assigned: currentDutyNumber,
            in_notes: vValue?.notes,
            swt_is_overtime: false,
            txt_ot_reason: "",
            atc_ot_approved_by: null,
            dt_ot_hours: null,
            dt_ot_end_time:null,
            dt_ot_start_time:null,
            flag: "MAIN_CHECKED",
            txt_notes: "",
            dt_check_in_wb:
              biometicDataExist === true
                ? null
                : new Date(vValue?.date as string ?? data?.date),
              dt_check_out_wb: null,
              position:0
          };          
          if(biometicDataExist !== true){
          setReload(!reload);
          }else{
          setValue("AttendanceList", [res]);
          }
          isValid = true;
        } else {
          if (checkOutCount !== 1) {
            toast.error(
              "Please check out for duty assigned # " + currentDutyNumber
            );
            isValid = false;
          } else {
            if(biometicDataExist === true ){
            setSegmentProperties((prev) => ({
              ...prev,
              isCheckinPopoverShow: true,
              attendance_id: vValue?.attendance_id as number ?? data?.attendance_id,
              attendance_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
              selectedButton: button,
              selectedData: data,
            }));
            }

          }
        }
      } else if (statusCode === "CHECK_OUT") {
        if (checkInCount < 1) {
          toast.error("Please check in first.");
          isValid = false;
        } else if (tempOutCountWTIn > 0) {
          toast.error(
            "You can't temp check out because you have already temp checked out. Please first temp check in."
          );
          isValid = false;
        }  else if (checkOutCount > 0) {
          toast.error(
            `You can't check out because you have already checked out. For Assigned No. ${currentDutyNumber}`
          );
          isValid = false;
        }else {
          const newObjIndex = attendanceList?.findIndex(
            (x) => Number(x?.ddl_duty_assigned) === Number(currentDutyNumber)
          );
          if (attendanceList && attendanceList[newObjIndex]) {
            const obj: IAttendanceData = {
              ...attendanceList[newObjIndex],
              check_out_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
              out_notes: vValue?.notes ?? "",
              dt_check_out_wb:
                biometicDataExist === true
                  ? null
                  : new Date(vValue?.date as string ?? data?.date),

            };

              updateMainAttendance(newObjIndex, obj);

            isValid = true;
          } else {
            isValid = false;
          }
        }
      } else if (statusCode === "TEMP_OUT") {
        if (checkInCount < 1) {
          toast.error("Please check in first.");
          isValid = false;
        } else if (checkOutCount > 0) {
          toast.error(
            "You can't temp check out because you have already checked out."
          );
          isValid = false;
        } else if (tempOutCountWTIn > 0) {
          toast.error(
            "You can't temp check out because you have already temp checked out. Please first temp check in."
          );
          isValid = false;
        } else {
          const res: IAttendanceData = {
            reference_id: uuidv4(),
            check_out_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
            check_in_ref_id: null,
            ddl_duty_assigned: currentDutyNumber,
            out_notes: vValue?.notes ?? "",
            swt_is_overtime: false,
            txt_ot_reason: "",
            atc_ot_approved_by: null,
            dt_ot_hours: null,
            dt_ot_end_time:null,
            dt_ot_start_time:null,
            flag: "TEMP",
            position:getNextPosition()
          };
          appendMainAttendance(res);
          isValid = true;
        }
      } else if (statusCode === "TEMP_IN") {
        if (checkInCount < 1) {
          toast.error("Please check in first.");
          isValid = false;
        } else if (tempOutCountWTIn < 1) {
          toast.error(
            "You can't temp check in. Please check out first, then temp check in"
          );
          isValid = false;
        } else if (checkOutCount > 0) {
          toast.error(
            "You can't temp check in because you have already checked out."
          );
          isValid = false;
        } else {
          const tempOutCountWTInIndex = attendanceList?.findIndex(
            (item) =>
              item?.flag === "TEMP" &&
              item?.ddl_duty_assigned === currentDutyNumber &&
              item?.check_out_ref_id &&
              item?.check_out_ref_id !== "" &&
              !(item?.check_in_ref_id && item?.check_in_ref_id !== "")
          );

          if (attendanceList[tempOutCountWTInIndex]) {
            const obj: IAttendanceData = {
              ...attendanceList[tempOutCountWTInIndex],
              check_in_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
              in_notes: vValue?.notes ?? "",
            };
            updateMainAttendance(tempOutCountWTInIndex, obj);
          }

          isValid = true;
        }
      } else if (statusCode === "WRONG") {
        const res: IAttendanceData = {
          reference_id: uuidv4(),
          check_in_ref_id: vValue?.attendance_ref_id as string ?? data?.attendance_ref_id,
          check_out_ref_id: null,
          in_notes: vValue?.notes ?? "",
          ddl_duty_assigned: currentDutyNumber,
          txt_notes: "",
          swt_is_overtime: false,
          txt_ot_reason: "",
          atc_ot_approved_by: null,
          dt_ot_hours: null,
          dt_ot_end_time:null,
          dt_ot_start_time:null,
          flag: statusCode,
          position:getNextPosition()
        };
        appendMainAttendance(res);
        isValid = true;
      }

      if (isValid === true) {
        updateTempList(button, data.attendance_ref_id, currentDutyNumber);
      }
    },
    [
      vGetValue.AttendanceList,
      buttonList,
      currentDutyNumber,
      segmentProperty,
      getUpdatedData(),
    ]
  );

  const updateTempList = (
    selectedButton: IStatusValues | null,
    attendanceRefId: string | null,
    dutyAssignedNumber: number | null
  ) => {
    const tempAttList = vGetValue?.TempAttendanceList;
    const index =
      tempAttList &&
      tempAttList?.findIndex((x) => x?.attendance_ref_id === attendanceRefId);
    if (tempAttList && tempAttList[index]) {
      const newObj = {
        ...tempAttList[index],
        dutyAssignedNumber: dutyAssignedNumber as number,
        status: selectedButton as IStatusValues,
      };
      updateTempAttendance(index, newObj);
    }
  };

  const onHandleMultiCheckIn = (dutyNumber: number, duty_notes: string) => {
    const res: IAttendanceData = {
      reference_id: uuidv4(),
      ddl_duty_assigned: dutyNumber,
      in_notes: "",
      swt_is_overtime: false,
      txt_ot_reason: "",
      atc_ot_approved_by: null,
      dt_ot_hours: null,
      flag: "MAIN_CHECKED",
      txt_notes: duty_notes,
      check_in_ref_id: segmentProperty?.attendance_ref_id,
      check_out_ref_id: null,
      dt_ot_end_time:null,
      dt_ot_start_time:null,
      position:getNextPosition()
    };

    appendMainAttendance(res);
    setCurentDutyNumber(dutyNumber);
    setSegmentProperties((prev) => ({
      ...prev,
      isCheckinPopoverShow: false,
      attendance_id: 0,
      selectedButton: undefined,
      selectedData: undefined,
      attendance_ref_id: null,
    }));
    updateTempList(
      segmentProperty?.selectedButton as IStatusValues,
      segmentProperty?.attendance_ref_id as string,
      dutyNumber
    );
  };

  const mainCheckedAttendanceList = React.useMemo(() => {
    return attendanceList
      ?.map((field, index) => ({ ...field, originalIndex: index }))
      .filter((x) => x.flag === "MAIN_CHECKED");
  }, [attendanceList]);

  React.useEffect(() => {
    getAttendanceDetails &&
      getAttendanceDetails(getUpdatedData() as IJsonAttendanceRes);
  }, [getUpdatedData(),reload]);

  const onHandleCustomCheckIn = React.useCallback(
    async (
      flag: "CHECK_IN" | "CHECK_OUT",
      dateValue: Date,
      data: IAttendanceData,
      added_flag:"CUSTUM"|"BIOMETIC",
      type:"SELECT"|"DATETIMEPICKER"

    ) => {      

      const statusObj = buttonList?.find((x) => x.code === flag);
      const vTempValue = vGetValue.TempAttendanceList;      

      if (flag === "CHECK_IN") {
        const prevRefId = data?.check_in_ref_id;

        const preObj = vTempValue?.find(
          (x) => x?.attendance_ref_id === prevRefId
        );

        if (preObj) {
          const preObjIndex = vTempValue?.findIndex(
            (x) => x?.attendance_ref_id === prevRefId
          );
          updateTempAttendance(preObjIndex, {
            ...preObj,
            date: format(dateValue, "yyyy-MM-dd HH:mm:ss"),
          });
        } else {
          const resData: ITempAttendanceList = {
            attendance_id: null,
            attendance_ref_id: type === "SELECT" ? uuidv4() : vGetValue.AttendanceList[0].check_in_ref_id as string,
            date: format(dateValue, "yyyy-MM-dd HH:mm:ss"),
            reference: "CHECKIN",
            notes: "",
            status: statusObj,
            dutyAssignedNumber: currentDutyNumber,
            added_flag: added_flag,
            emp_prov_monthly_attd_detail_id:null,
            
          };

          appendTempAttendance(resData);
          onHadleActionButtonClick(resData, statusObj as IStatusValues);
        }
      } else if (flag === "CHECK_OUT") {
        const prevRefId = data?.check_out_ref_id;

        const preObj = vTempValue?.find(
          (x) => x?.attendance_ref_id === prevRefId
        );
        if (preObj) {
          const preObjIndex = vTempValue?.findIndex(
            (x) => x?.attendance_ref_id === prevRefId
          );
          updateTempAttendance(preObjIndex, {
            ...preObj,
            date: format(dateValue, "yyyy-MM-dd HH:mm:ss"),
          });

        } else {
          const resData: ITempAttendanceList = {
            attendance_id: null,
            attendance_ref_id: type === "SELECT" ? uuidv4() : vGetValue.AttendanceList[0].check_out_ref_id as string,
            date: format(dateValue, "yyyy-MM-dd HH:mm:ss"),
            reference: "CHECKOUT",
            notes: "",
            status: statusObj,
            dutyAssignedNumber: currentDutyNumber,
            added_flag: added_flag,
            emp_prov_monthly_attd_detail_id: null
          };
          appendTempAttendance(resData);
          if (type === "SELECT") {
            onHadleActionButtonClick(resData, statusObj as IStatusValues);
          }
          
        }
      }
    },
    [buttonList, vGetValue?.TempAttendanceList, vGetValue?.AttendanceList]
  );

  const onHandleClickRemove = React.useCallback(
    (data: ITempAttendanceList, button: IStatusValues) => {
      const buttonStatusCode = button?.code;

      let isValid = false;
      const vMainAttendaceList = vGetValue?.AttendanceList;

      const attendanceListByAssignId =
        getUpdatedData()?.json_employee_attendance_details;

      let closestItem: IJsonAttendanceDetails | null = null;
      let minDiff = Infinity;

      for (const item of attendanceListByAssignId) {
        const candidateDates: Date[] = [];

        if (item.in_date) candidateDates.push(new Date(item.in_date));
        if (item.out_date) candidateDates.push(new Date(item.out_date));

        for (const d of candidateDates) {
          const diff = d.getTime() - new Date(data?.date as string).getTime();
          if (diff > 0 && diff < minDiff) {
            minDiff = diff;
            closestItem = item;
          }
        }
      }

      console.log("closestItem-", attendanceListByAssignId, closestItem);

      if (closestItem) {
        const dateValue = closestItem?.in_date ?? closestItem?.out_date;
        toast.error(
          "Plese first remove " +
            format(new Date(dateValue as ""), GlobalDateTimeFormatWithSec())
        );
        isValid = false;
      } else {
        isValid = true;
      }

      if (isValid) {
        if (buttonStatusCode === "CHECK_IN") {
          const chkInInx = vMainAttendaceList?.findIndex(
            (x) =>
              x?.flag === "MAIN_CHECKED" &&
              x?.check_in_ref_id === data?.attendance_ref_id
          );

          if (vMainAttendaceList && vMainAttendaceList[chkInInx]) {
            const obj: IAttendanceData = {
              ...vMainAttendaceList[chkInInx],
              check_in_ref_id: null,
              dt_check_in_wb: null,
              in_notes: "",
            };
            updateMainAttendance(chkInInx, obj);
            updateTempList(null, data?.attendance_ref_id, null);
          }
        } else if (buttonStatusCode === "CHECK_OUT") {
          debugger;
          const chkOutInx = vMainAttendaceList?.findIndex(
            (x) =>
              x?.flag === "MAIN_CHECKED" &&
              x?.check_out_ref_id === data?.attendance_ref_id
          );

          if (vMainAttendaceList && vMainAttendaceList[chkOutInx]) {
            const obj: IAttendanceData = {
              ...vMainAttendaceList[chkOutInx],
              check_out_ref_id: null,
              dt_check_out_wb: null,
              out_notes: "",
            };
            updateMainAttendance(chkOutInx, obj);
            updateTempList(null, data?.attendance_ref_id, null);
          }
        } else if (buttonStatusCode === "TEMP_IN") {
          const chkInInx = vMainAttendaceList?.findIndex(
            (x) =>
              x?.flag === "TEMP" &&
              x?.check_in_ref_id === data?.attendance_ref_id
          );

          if (vMainAttendaceList && vMainAttendaceList[chkInInx]) {
            const obj: IAttendanceData = {
              ...vMainAttendaceList[chkInInx],
              check_in_ref_id: null,
              dt_check_in_wb: null,
              in_notes: "",
            };
            updateMainAttendance(chkInInx, obj);
            updateTempList(null, data?.attendance_ref_id, null);
          }
        } else if (buttonStatusCode === "TEMP_OUT") {
          const chkOutInx = vMainAttendaceList?.findIndex(
            (x) =>
              x?.flag === "TEMP" &&
              x?.check_out_ref_id === data?.attendance_ref_id
          );

          if (vMainAttendaceList && vMainAttendaceList[chkOutInx]) {
            removeMainAttendance(chkOutInx);
            updateTempList(null, data?.attendance_ref_id, null);
          }
        } else if (buttonStatusCode === "WRONG") {
          const chkInInx = vMainAttendaceList?.findIndex(
            (x) =>
              x?.flag === "WRONG" &&
              x?.check_in_ref_id === data?.attendance_ref_id
          );

          if (vMainAttendaceList && vMainAttendaceList[chkInInx]) {
            const obj: IAttendanceData = {
              ...vMainAttendaceList[chkInInx],
              check_in_ref_id: null,
              dt_check_in_wb: null,
              in_notes: "",
            };
            updateMainAttendance(chkInInx, obj);
            updateTempList(null, data?.attendance_ref_id, null);
          }
        }
      }
    },
    [getUpdatedData()]
  );

  const onHandleDelete= React.useCallback((index:number)=>{
    removeTempAttendance(index);
  },[])

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const data = await getUpdatedData();
        return data;
      },
    }),
    [vGetValue,getUpdatedData()]
  );

  const onHandleDurationChange = React.useCallback((diffDate: Date,index:number)=>{
    const vAttendance = vGetValue?.AttendanceList;
    if(vAttendance && vAttendance[index]){
      const res:IAttendanceData = {
        ...vAttendance[index],
        dt_ot_hours:diffDate
      }
      updateMainAttendance(index,res)
    }
  },[vGetValue.AttendanceList])

      console.log('formatedValue-222--',tempAttendanceList);


  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <Grid container xs={1} width={"100%"} spacing={1}>

          <Grid xs={12}>
            <AccordionGroup
              transition={{
                initial: "0.3s ease-out",
                expanded: "0.2s ease",
              }}
              disableDivider
            >
              {mainCheckedAttendanceList?.map((x: IAttendanceData, index) => {
                return (
                  <Ems_emp_prov_attendace_component_sgm
                    key={x?.id}
                    data={x}
                    index={x?.originalIndex ?? 0}
                    originalIndex={index}
                    tempAttendanceList={tempAttendanceList ?? []}
                    dutyAssignedList={dutyAssignedList?.data ?? []}
                    employeeList={employeeList?.data ?? []}
                    totalListCount={mainCheckedAttendanceList?.length ?? 0}
                    onHandleCustomCheckIn={onHandleCustomCheckIn}
                    biometicDataExist={biometicDataExist ?? false}
                    onHandleDurationChange={onHandleDurationChange}
                  ></Ems_emp_prov_attendace_component_sgm>
                );
              })}
            </AccordionGroup>
          </Grid>

          {tempAttendanceList?.length > 0 && (
            <Grid xs={12} mt={"10px"}>
              <Sheet
                sx={{
                  // overflowY: "auto",
                  maxWeight: "700px",
                  overflowX: { xs: "auto", md: "hidden" },
                }}
              >
                <Table
                  className="list_table"
                  stickyHeader
                  stripe={stripe}
                  sx={{
                    borderCollapse: "collapse",
                    "& th": {
                      backgroundColor: "var(--Main-Header-Background)",
                      color: "white",
                      minHeight: 0,
                      height: "0.4rem",
                      fontSize: "11px",
                      padding: "3px",
                    },
                  }}
                  borderAxis="both"
                >
                  <thead>
                    <tr>
                      <th style={{ width: "55px" }}>Sl No.</th>
                      <th style={{ width: "160px" }}>Attendance Date</th>
                      <th style={{ width: "410px" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tempAttendanceList?.map((item, index) => (
                      <Ems_emp_prov_attendace_temp_row_sgm
                        key={item.id}
                        item={item}
                        index={index}
                        buttonList={buttonList as IStatusValues[]}
                        onActionClick={(
                          data: ITempAttendanceList,
                          button: IStatusValues,
                          flag: "REMOVE" | "ADD",
                          buttonIndex: number
                        ) => {
                          if (flag === "ADD") {
                            onHadleActionButtonClick(data, button);
                          } else if (flag === "REMOVE") {
                            onHandleClickRemove(data, button);
                          }
                        }}
                        isPopover={segmentProperty?.isCheckinPopoverShow}
                        popoverIndex={segmentProperty?.buttonIndex}
                        onHandleDelete={onHandleDelete}
                      />
                    ))}
                  </tbody>
                </Table>
              </Sheet>
            </Grid>
          )}
        </Grid>
      </FormProvider>

      {segmentProperty?.isCheckinPopoverShow && (
        <DutyModal
          dutyAssignedList={filteredDutyList ?? dutyAssignedList?.data ?? []}
          onClose={() => {
            setSegmentProperties((prev) => ({
              ...prev,
              isCheckinPopoverShow: false,
              attendance_id: 0,
              selectedButton: undefined,
              selectedData: undefined,
              attendance_ref_id: null,
            }));
          }}
          onHandleCheckIn={onHandleMultiCheckIn}
        ></DutyModal>
      )}
    </React.Fragment>
  );
};

export default React.memo(Ems_emp_prov_montly_popup_content_sgm);
Ems_emp_prov_montly_popup_content_sgm.displayName =
  "Ems_emp_prov_montly_popup_content_sgm";
