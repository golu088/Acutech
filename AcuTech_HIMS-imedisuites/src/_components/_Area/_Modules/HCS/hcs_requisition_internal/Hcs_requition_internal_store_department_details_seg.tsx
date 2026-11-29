"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AutocompleteOption, Grid, Option } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IPatientReqDetailsTabDetails } from "./Ihcs_requisition_internal_section";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";

export interface IEmployee {
  employee_id: number;
  employee_name: string;
  employee_code: string;
}

export interface IDefaultValue {
  ddl_from_department_id: number | null;
  atc_req_by?: IEmployee | null;
}

const initValues: IDefaultValue = {
  ddl_from_department_id: 0,
  atc_req_by: null,
};
interface Iprops {
  tab_department_details?: IPatientReqDetailsTabDetails | undefined;
  headerDetails?: IDefaultValue;
  requisition_header_id?: number | undefined | null;
}
type AddtionalFieldType = "DEPARMENT_FROM" | "REQ_BY";

const Hcs_requition_internal_store_department_details_seg = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const column = props?.tab_department_details?.columns;
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setFocus,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;

      let params: IDefaultValue = initValues;

      await handleSubmit(
        (param: IDefaultValue) => {
          debugger;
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
      setFocus("ddl_from_department_id");

      reset({ ...initValues });
    },
  }));

  const fieldValidations = React.useCallback(
    (flag: AddtionalFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "DEPARMENT_FROM": {
          return column?.ddl_department_id?.column_visibility &&
            column?.ddl_department_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_department_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_department_id?.column_display_name_1,
                  column?.ddl_department_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "REQ_BY": {
          return column?.ddl_req_by_id?.column_visibility &&
            column?.ddl_req_by_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_req_by_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_req_by_id?.column_display_name_1,
                  column?.ddl_req_by_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [column]
  );

  const { data: Departments } = useQuery({
    queryKey: ["billCategoryList", "Department Datils"],

    queryFn: async () => {
      const jsonFilter = { flag: "BILLING", bill_type: "CAT120,CAT130" };
      return await GetDepartmentsEP(
        0,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: doctor } = useQuery({
    queryKey: ["hcs_store_req_department_sgm"],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "",
        0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  React.useEffect(() => {
    console.log("headerDetails", props?.headerDetails);
    if ((props?.requisition_header_id ?? 0) > 0) {
      reset(props?.headerDetails);
    }
  }, [props?.requisition_header_id, props?.headerDetails]);

  return (
    // <React.Fragment>
    <FormProvider {...formMethods}>
      <LayoutSet1
        titleSx={{ paddingTop: "3.5px", flexGrow: 1 }}
        title={"Department Detail"}
      >
        <Grid container sx={{ ...containerSpacing2CSS }}>
          <Grid xs={12} sm={6} md={6} order={1}>
            <SelectRF
              name={"ddl_from_department_id"}
              rules={fieldValidations("DEPARMENT_FROM")}
              label={column?.ddl_department_id?.column_display_name_1}
              // label={"Dept. From"}
              title={column?.ddl_department_id?.column_tool_tip}
              //rules={fieldValidations("DEPARMENT")}
              isRequired={column?.ddl_department_id?.column_not_null}
            >
              {Departments?.data?.map(
                (data: { department_id: number; department_name: string }) => (
                  <Option key={data.department_name} value={data.department_id}>
                    {data.department_name}
                  </Option>
                )
              )}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={6}
            md={6}
            order={2}
            // order={3}
          >
            <AutoCompleteRF<IEmployee>
              filterSelectedOptions={true}
              name="atc_req_by"
              //sx={{ zIndex: 9999 }}
              isVirtualization={true}
              // onInputChange={handleInputChange}
              rules={fieldValidations("REQ_BY")}
              isRequired={column?.ddl_req_by_id?.column_not_null}
              label={column?.ddl_req_by_id?.column_display_name_1}
              //  label={"Req By"}
              apiFn={() => {}}
              optionList={doctor?.data ?? []}
              getOptionLabel={(option: IEmployee) => `${option.employee_name}`}
              isOptionEqualToValue={(option: IEmployee, value: IEmployee) =>
                option.employee_name === value.employee_name
              }
              //   itemStyle={{
              //     whiteSpace: "nowrap",
              //     zIndex: 999,
              //   }}
              renderOption={(
                propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                option: IEmployee
              ) => (
                <AutocompleteOption {...propss} key={option?.employee_id}>
                  <div>
                    {option.employee_name} | {option.employee_code}
                  </div>
                </AutocompleteOption>
              )}
            ></AutoCompleteRF>
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
    // </React.Fragment >
  );
};

export default React.memo(Hcs_requition_internal_store_department_details_seg);
Hcs_requition_internal_store_department_details_seg.displayName =
  "Hcs_requition_internal_store_seg";
