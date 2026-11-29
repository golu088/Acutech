"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Grid } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IOverAllDisColumnDetails } from "./Ibms_finalize_bill_sec";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import Bms_over_all_discount_tabel_new_seg from "./Bms_over_all_discount_tabel_new_seg";

type AddtionalFieldType = "DISCOUNT_APPROVED" | "DISCOUNT_GIVEN" | "PASSWORD"
interface IProps {
  tab_overall_discount?: IOverAllDisColumnDetails;
  BillingHeaderId?: number;
  SessionUser?: any;
  refreshKey: number;
  isFinalOrFreeze?: boolean
}
interface IOverAllDiscDetails {
  ddl_discount_type: string;
  txt_discount_percent: number | null;
  txt_discount_amount: number | null;
  ddl_discount_approved_by: string;
  txt_notes: string;
  ddl_discount_given_by: string;
  txt_password: string;
  User_name?: string
}
const Bms_over_all_discount_popup_seg = (

  {
    ref,
    refreshKey,
    ...props
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const columns = props?.tab_overall_discount;
  const overAllRef = React.useRef<any>(null);
  const initValues: IOverAllDiscDetails = {
    ddl_discount_type: "percent",
    txt_discount_percent: null,
    ddl_discount_approved_by: "",
    txt_notes: "",
    ddl_discount_given_by: "",
    txt_password: "",
    txt_discount_amount: null,
    User_name: ''
  };
  const formMethods = useForm<IOverAllDiscDetails>({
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
  const WatchDiscountGiven = watch("ddl_discount_given_by");
  const { data: EmployeeData } = useQuery({
    queryKey: ['EmployeeDataForDiscount'],
    queryFn: async () => {
      return await GetEmployeesEP('AUTHORIZED_FOR_DISCOUNT', true, 5, 1)
    },
  });
  const { data: UserData } = useQuery({
    queryKey: ['UserDataDiscount'],
    queryFn: async () => {
      return await GetAllUsersEP(0, true, 5, 1, '')
    },
  })


  const selectedUserName = React.useMemo(() => {
    if (!UserData?.data || !WatchDiscountGiven) return "";

    const selectedUser = UserData.data.find(
      (user: { user_id: number; user_name_new: string }) =>
        user.user_id === Number(WatchDiscountGiven)
    );

    return selectedUser?.user_name_new || "";
  }, [UserData, WatchDiscountGiven]);



  const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
    const defaultReturn = undefined;
    switch (flag) {
      case "DISCOUNT_APPROVED": {
        return columns?.ddl_discount_approved_by?.column_visibility &&
          columns?.ddl_discount_approved_by?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_discount_approved_by.column_validation_schema_name as "vsCheckLength"]
            (columns?.ddl_discount_approved_by?.column_display_name_1,
              columns?.ddl_discount_approved_by?.column_not_null)
        } : defaultReturn
      }
      case "DISCOUNT_GIVEN": {
        return columns?.ddl_discount_given_by?.column_visibility &&
          columns?.ddl_discount_given_by?.column_validation_schema_name ? {
          ...allVs[columns?.ddl_discount_given_by.column_validation_schema_name as "vsCheckLength"]
            (columns?.ddl_discount_given_by?.column_display_name_1,
              columns?.ddl_discount_given_by?.column_not_null)
        } : defaultReturn
      }
      case "PASSWORD": {
        return columns?.txt_password?.column_visibility &&
          columns?.txt_password?.column_validation_schema_name ? {
          ...allVs[columns?.txt_password.column_validation_schema_name as "vsCheckLength"]
            (columns?.txt_password?.column_display_name_1,
              columns?.txt_password?.column_not_null)
        } : defaultReturn
      }


    }

  }, [columns])
  // React.useImperativeHandle(
  //   ref,
  //   () => ({
  //     getData: async () => {
  //       debugger;
  //       const depDiscountWiswData = await overAllRef?.current?.DepDiscount();
  //       return {
  //         depDiscountWiswData
  //       };

  //     }
  //   }),
  //   []
  // );
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        try {
          const depDiscountWiswData = await overAllRef?.current?.submitAndGetRows();

          if (!depDiscountWiswData) return null;

          return {
            depDiscountWiswData
          };
        } catch {
          toast.error("Something went wrong. Please try again.");
          return null;
        }
      },
      getReftech: async () => {
        await overAllRef?.current?.getreftech();
        // await FinilizeBillRefetch()
      }
    }),
    [overAllRef]  // dependency add karo
  );
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12} sx={{
          order: Number(columns?.txt_password?.column_sequence_no) + 1,
        }}>
          {/* <Bms_over_all_discount_tabel_popup_seg ref={overAllRef} BillingHeaderId={props?.BillingHeaderId} columns={columns} SessionUser={props?.SessionUser} refreshKey={refreshKey} /> */}
          <Bms_over_all_discount_tabel_new_seg ref={overAllRef} BillingHeaderId={props?.BillingHeaderId} columns={columns} SessionUser={props?.SessionUser} refreshKey={refreshKey} isFinalOrFreeze={props?.isFinalOrFreeze} />
        </Grid>
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Bms_over_all_discount_popup_seg);
Bms_over_all_discount_popup_seg.displayName = "Bms_over_all_discount_popup_seg";
