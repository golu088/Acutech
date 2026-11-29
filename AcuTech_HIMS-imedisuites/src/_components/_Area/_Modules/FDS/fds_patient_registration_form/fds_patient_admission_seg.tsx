import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Grid, Option } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { GetChargesEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import InputRF from "@acutech_lib/InputRF";
interface IDefaultData {
  ddl_department_id: number;
}
const Fds_patient_admission_seg = () => {
  const initValues: IDefaultData = {
    ddl_department_id: 0,
  };
  const formMethods = useForm({
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const { data: departmentList = [] } = useQuery({
    queryKey: ["departments", "APPOINTMENT_DOCTOR"],
    queryFn: async () =>
      (
        await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify({ flag: "APPOINTMENT_DOCTOR" }),
        )
      )?.data ?? [],
  });

  const {
    isLoading: isChargeLoading,
    data: chargesData,
    error: chargesError,
    isFetching: ischargesFetching,
    isError: isChargesError,
    isRefetching: isChargesRefetching,
    refetch: refetchCharges,
  } = useQuery({
    queryKey: ["fds_consultation_data_charges"],
    queryFn: async () => {
      return await GetChargesEP("", 0);
    },
  });

  return (
    <LayoutSet1 title="Admission Details">
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12} md={3}>
          <InputRF name="txt_bed_num" label={"Bed #"}></InputRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_department_id" label="Department">
            {departmentList.map((d: any) => (
              <Option key={d.department_id} value={d.department_id}>
                {d.department_name}
              </Option>
            ))}
          </SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_doctor_id" label="Doctor Name"></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_company_type_id" label="Company Type"></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF
            name="ddl_attdance_relation_id"
            label="Attd. Relation"
          ></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_attdance_name_id" label="Attd. Name"></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_contact_no" label="Contact #"></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_ref_type_id" label="Ref. Type"></SelectRF>
        </Grid>
        <Grid xs={12} md={3}>
          <SelectRF name="ddl_ref_by_id" label="Ref. By"></SelectRF>
        </Grid>
        <Grid xs={12}>
          <TextAreaRF name="txt_address" label="Address"></TextAreaRF>
        </Grid>
      </Grid>
    </LayoutSet1>
  );
};
export default React.memo(Fds_patient_admission_seg);
Fds_patient_admission_seg.displayName = "Fds_patient_admission_seg";
