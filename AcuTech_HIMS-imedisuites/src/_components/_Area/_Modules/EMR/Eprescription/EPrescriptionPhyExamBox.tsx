import React, { memo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { enumHttpData } from "@acutech_utils/appConstants";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import { Option, Typography, Button, Grid, Stack } from "@mui/joy";
import { selectedButtonCSS } from "@acutech_appearance/newStyle";
import InputRF from "@acutech_lib/InputRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { IPhysicalExamination } from "./IEPrescriptionInputBox";
import { IPhysicalExaminationTabDetails } from "./IEPrescriptionFormRule";

interface IinitValues {
  patient_physical_examination_id: number;
  examination_date: Date;
  pulse: number;
  impression: number;
  lymph_node: number;
  cyan: number;
  oed: number;
  thyroid: number;
  clubbing: number;
  pulse_rate: string;
  bp: string;
  bp_systolic: string;
  bp_diastolic: string;
  specific_finding: string;
  cvs: string;
  cvs_s1: string;
  cvs_s2: string;
  cvs_m: string;
  chest: string;
  abdomen: string;
  abdomen_l: number;
  abdomen_s: number;
  abdomen_ast: number;
  hmf: string;
  cn: string;
  cn_i_ii_pupil: string;
  cn_lr: number;
  cn_ar: number;
  cn_i_iii: string;
  cn_p: number;
  cn_s: number;
  cn_c: number;
  cn_fundus: string;
  cn_fundus_vii: string;
  cn_fundus_viii: string;
  cn_fundus_ix: string;
  motor: string;
  motor_ul: string;
  motor_ll: string;
  motor_bulk_ul: number;
  motor_bulk_ll: number;
  motor_tone_ul: number;
  motor_tone_ll: number;
  power: string;
  power_ul: string;
  power_ll: string;
  power_rt_p_ul: number;
  power_rt_d_ul: number;
  power_rt_p_ll: number;
  power_rt_d_ll: number;
  power_lt_p_ul: number;
  power_lt_d_ul: number;
  power_lt_p_ll: number;
  power_lt_d_ll: number;
  dtr: string;
  dtr_bj_rt: number;
  dtr_bj_lt: number;
  dtr_sj_rt: number;
  dtr_sj_lt: number;
  dtr_tj_rt: number;
  dtr_tj_lt: number;
  dtr_kj_rt: number;
  dtr_kj_lt: number;
  dtr_aj_rt: number;
  dtr_aj_lt: number;
  plantar: string;
  plantar_rt: number;
  plantar_lt: number;
  senson: number;
  j_ps: number;
  pain_temp: number;
  romberg: number;
  gait: number;
  coordionation: number;
  neck_rrigidity: number;
  peripheral_nerve: number;
  eps: string;
  tremor_val: number;
  rigeity_val: number;
  freezing_val: number;
  bradykinisia_val: number;
  postrual_val: number;
  flexed_val: number;
}
const initValues: IinitValues = {
  examination_date: new Date(),
  patient_physical_examination_id: 0,
  pulse_rate: "",
  pulse: 0,
  impression: 0,
  lymph_node: 0,
  cyan: 0,
  oed: 0,
  thyroid: 0,
  clubbing: 0,
  bp: "",
  bp_systolic: "",
  bp_diastolic: "",
  specific_finding: "",
  cvs: "",
  cvs_s1: "",
  cvs_s2: "",
  cvs_m: "",
  chest: "",
  abdomen: "",
  abdomen_l: 0,
  abdomen_s: 0,
  abdomen_ast: 0,
  hmf: "",
  cn: "",
  cn_i_ii_pupil: "",
  cn_lr: 0,
  cn_ar: 0,
  cn_i_iii: "",
  cn_p: 0,
  cn_s: 0,
  cn_c: 0,
  cn_fundus: "",
  cn_fundus_vii: "",
  cn_fundus_viii: "",
  cn_fundus_ix: "",
  motor: "",
  motor_ul: "",
  motor_ll: "",
  motor_bulk_ul: 0,
  motor_bulk_ll: 0,
  motor_tone_ul: 0,
  motor_tone_ll: 0,
  power: "",
  power_ul: "",
  power_ll: "",
  power_rt_p_ul: 0,
  power_rt_d_ul: 0,
  power_rt_p_ll: 0,
  power_rt_d_ll: 0,
  power_lt_p_ul: 0,
  power_lt_d_ul: 0,
  power_lt_p_ll: 0,
  power_lt_d_ll: 0,
  dtr: "",
  dtr_bj_rt: 0,
  dtr_bj_lt: 0,
  dtr_sj_rt: 0,
  dtr_sj_lt: 0,
  dtr_tj_rt: 0,
  dtr_tj_lt: 0,
  dtr_kj_rt: 0,
  dtr_kj_lt: 0,
  dtr_aj_rt: 0,
  dtr_aj_lt: 0,
  plantar: "",
  plantar_rt: 0,
  plantar_lt: 0,
  senson: 0,
  j_ps: 0,
  pain_temp: 0,
  romberg: 0,
  gait: 0,
  coordionation: 0,
  neck_rrigidity: 0,
  peripheral_nerve: 0,
  eps: "",
  tremor_val: 0,
  rigeity_val: 0,
  freezing_val: 0,
  bradykinisia_val: 0,
  postrual_val: 0,
  flexed_val: 0,
};

const css1: SxProps = {
  display: "flex",
  flexDirection: "column",
  gap: 1,
};

interface Props {
  selectedData: IPhysicalExamination | undefined;
  isFinal?: boolean;
  isEdit?: boolean;
  tab_details?: IPhysicalExaminationTabDetails;
}

const EPrescriptionPhyExamBox = (
  {
    ref,
    selectedData,
    isEdit,
    isFinal = false,
    tab_details
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {
  const [heightUOMList, setHeightUOMList] = useState<[]>([]);
  const [weightUOMList, setWeightUOMList] = useState<[]>([]);
  const [tempUOMList, setTempUOMList] = useState<[]>([]);
  const [epsSelected, setEpsSelected] = React.useState<string>("");

  const methods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, setValue, watch } = methods;

  console.log("selectedData-tab_details", tab_details);

  React.useEffect(() => {
    if (selectedData && selectedData) {
      reset({
        ...initValues,
        ...((selectedData?.patient_physical_examination as unknown) as IinitValues),
      });
      console.log(
        "selectedData.eps",
        selectedData?.patient_physical_examination?.eps
      );
      setEpsSelected(selectedData?.patient_physical_examination?.eps ?? "");
    }
  }, [selectedData]);

  React.useImperativeHandle(
    ref,
    () => ({
      HeaderValidationCaller(data: string) {
        if (data === "s") {
          return handleGetData();
        } else {
          return "";
        }
      },
    }),
    []
  );

  const handleGetData = () => {
    return getValues();
  };

  React.useEffect(() => {
    setValue("eps", epsSelected);
  }, [epsSelected]);

  const getUOMHeight = async () => {
    let UOM_Height = await GetUomEP("HIG");
    if (UOM_Height.status === enumHttpData.OK) {
      setHeightUOMList(UOM_Height.body as []);
      return UOM_Height.body;
    } else {
      setHeightUOMList([]);
      return [];
    }
  };
  const getUOMWeight = async () => {
    let UOM_Weight = await GetUomEP("WIG");
    if (UOM_Weight.status === enumHttpData.OK) {
      setWeightUOMList(UOM_Weight.body as []);
      return UOM_Weight.body;
    } else {
      setWeightUOMList([]);
      return [];
    }
  };
  const getUOMTemperature = async () => {
    let UOM_Temperature = await GetUomEP("TEM");
    if (UOM_Temperature.status === enumHttpData.OK) {
      setTempUOMList(UOM_Temperature.body as []);
      return UOM_Temperature.body;
    } else {
      setTempUOMList([]);
      return [];
    }
  };

  const { data: phyExamStatusSet1 } = useQuery({
    queryKey: ["PHYExamStatusSet1"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet1", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet2 } = useQuery({
    queryKey: ["PHYExamStatusSet2"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet2", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet3 } = useQuery({
    queryKey: ["PHYExamStatusSet3"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet3", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet4 } = useQuery({
    queryKey: ["PHYExamStatusSet4"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet4", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet5 } = useQuery({
    queryKey: ["PHYExamStatusSet5"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet5", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet6 } = useQuery({
    queryKey: ["PHYExamStatusSet6"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet6", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet7 } = useQuery({
    queryKey: ["PHYExamStatusSet7"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet7", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet8 } = useQuery({
    queryKey: ["PHYExamStatusSet8"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet8", true, 5, 1);
      return res?.data;
    },
  });

  const { data: phyExamStatusSet9 } = useQuery({
    queryKey: ["PHYExamStatusSet9"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("PHYExamStatusSet9", true, 5, 1);
      return res?.data;
    },
  });

  const handleOnEpsClick = (
    event: React.MouseEvent<HTMLElement>,
    newEps: string
  ) => {
    let epsList = epsSelected.split(",");
    let vIndex = epsList.findIndex((vItem) => vItem === newEps);
    if (vIndex > 0) {
      epsList.splice(vIndex, 1);
    } else {
      epsList.push(newEps);
    }
    setEpsSelected((prev) => epsList.join(","));
  };

  const column = tab_details?.columns;

  return (
    <React.Fragment>
      <FormProvider {...methods}>
        <Grid container sx={containerSpacing1CSS}>
          {column?.lib_box_1?.column_visibility && (
            <Grid xs={12}>
              <LayoutSet1
                showDivider={false}
                title={column?.lib_box_1?.column_display_name_1 ?? ""}
                subtitle={column?.lib_box_1?.column_display_name_2 ?? ""}
              >
                <Grid container sx={containerSpacing2CSS}>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="P"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="pulse"
                      labelId="pulse-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>

                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="I"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="impression"
                      labelId="impression-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="LN"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="lymph_node"
                      labelId="lymph_node-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Cyan"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="cyan"
                      labelId="cyan-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Oed"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="oed"
                      labelId="loed-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Thyroid"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="thyroid"
                      labelId="thyroid-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Clubbing"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="clubbing"
                      labelId="clubbing-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet1 &&
                        phyExamStatusSet1?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>

                  <Grid xs={6} sm={1.7}>
                    <InputRF
                      disabled={isFinal || isEdit == false}
                      label="Pulse Rate"
                      fullWidth
                      name="pulse_rate"
                      variant="outlined"
                      size="sm"
                      type="number"
                      endDecorator={"bpm"}
                    />
                  </Grid>

                  <Grid xs={5} sm={3.4}>
                    <InputRF
                      disabled={isFinal || isEdit == false}
                      label="BP (syst./dias.)"
                      fullWidth
                      name="bp"
                      variant="outlined"
                      size="sm"
                    />
                  </Grid>
                  <Grid sm={0}></Grid>

                  <Grid
                    xs={2}
                    sm={1.7}
                    display="flex"
                    alignItems={"center"}
                    justifyContent="flex-end"
                  >
                    <FormLabelAT
                      sx={{
                        fontSize: "14px",
                      }}
                    >
                      CVS :
                    </FormLabelAT>
                  </Grid>

                  <Grid xs={1.8} sm={1.7} display="flex">
                    <CheckboxRF
                      sx={{
                        justifyContent: "center",
                      }}
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      name="cvs_s1"
                      label="S1"
                    ></CheckboxRF>
                  </Grid>

                  <Grid sm={1.5} display="flex">
                    <CheckboxRF
                      sx={{
                        justifyContent: "center",
                      }}
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      name="cvs_s2"
                      label="S2"
                    ></CheckboxRF>
                  </Grid>

                  <Grid xs={6} sm={1.7}>
                    <InputRF
                      disabled={isFinal || isEdit == false}
                      label="CVS M"
                      fullWidth
                      name="cvs_m"
                      variant="outlined"
                      size="sm"
                      type="number"
                    />
                  </Grid>

                  <Grid xs={6} sm={3.1}>
                    <InputRF
                      disabled={isFinal || isEdit == false}
                      label="Chest"
                      fullWidth
                      name="chest"
                      variant="outlined"
                      size="sm"
                    />
                  </Grid>

                  <Grid xs={12} sm={2}>
                    <InputRF
                      disabled={isFinal || isEdit == false}
                      label="HMF"
                      fullWidth
                      name="hmf"
                      variant="outlined"
                      size="sm"
                    />
                  </Grid>

                  <Grid
                    xs={12}
                    sm={1.7}
                    display="flex"
                    alignItems={"flex-end"}
                    sx={{
                      justifyContent: { xs: "left", md: "flex-end" },
                    }}
                  >
                    <FormLabelAT
                      sx={{
                        fontSize: "14px",
                      }}
                    >
                      Abdomen :{" "}
                    </FormLabelAT>
                  </Grid>
                  <Grid xs={4} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Abdomen L"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="abdomen_l"
                      labelId="abdomen_l-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet2 &&
                        phyExamStatusSet2?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={4} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Abdomen S"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="abdomen_s"
                      labelId="abdomen_s-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet2 &&
                        phyExamStatusSet2?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={4} sm={1.7}>
                    <SelectRF
                      fullWidth
                      label="Abdomen AST"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="abdomen_ast"
                      labelId="abdomen_ast-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet3 &&
                        phyExamStatusSet3?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                </Grid>
              </LayoutSet1>
            </Grid>
          )}

          <Grid xs={12} container sx={containerSpacing1CSS}>
            {column?.lib_box_2?.column_visibility && (
              <Grid xs={12} md={8}>
                <LayoutSet1
                  title={column?.lib_box_2?.column_display_name_1}
                  subtitle={column?.lib_box_2?.column_display_name_2}
                >
                  <Grid
                    container
                    spacing={1}
                    justifyContent={"space-between"}
                    paddingBottom={1}
                  >
                    <Grid sm={12} width={"100%"}>
                      <Grid
                        container
                        spacing={1}
                        width={"100%"}
                        about="Pradum1111"
                      >
                        <Grid display="flex" sm={2.5}>
                          <FormLabelAT
                            sx={{
                              display: "flex",
                              alignItems: "end",
                              justifyContent: "flex-end",
                              fontSize: "16px",
                            }}
                          >
                            I/II-Pupil :
                          </FormLabelAT>
                        </Grid>
                        <Grid xs={4.2} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label="LR"
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="cn_lr"
                            labelId="cn_lr-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>
                        <Grid xs={4.2} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label="AR"
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="cn_ar"
                            labelId="cn_ar-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>
                      </Grid>

                      <Stack
                        flexDirection={"row"}
                        sx={{
                          marginBottom: "10px",
                        }}
                      >
                        <Typography
                          display="flex"
                          alignItems="center"
                          fontWeight={500}
                          justifyContent={"flex-start"}
                          sx={{
                            marginRight: "10px",
                          }}
                        >
                          Fundus :
                        </Typography>
                        <CheckboxRF
                          size="sm"
                          name="cn_fundus"
                          label=""
                        ></CheckboxRF>
                      </Stack>
                      <Stack
                        flexDirection={"column"}
                        sx={{
                          paddingLeft: { xs: "25px", sm: "43px" },
                        }}
                      >
                        <InputRF
                          disabled={isFinal || isEdit == false}
                          label=" VII :"
                          fullWidth
                          name="cn_fundus_vii"
                          variant="outlined"
                          size="sm"
                        />
                        <InputRF
                          disabled={isFinal || isEdit == false}
                          label=" VIII :"
                          fullWidth
                          name="cn_fundus_viii"
                          variant="outlined"
                          size="sm"
                        />
                        <InputRF
                          disabled={isFinal || isEdit == false}
                          label=" IX/X/XI/XII :"
                          fullWidth
                          name="cn_fundus_ix"
                          variant="outlined"
                          size="sm"
                        />
                      </Stack>

                      <Grid container spacing={1}>
                        <Grid sm={2.5} display="flex">
                          <Typography
                            display="flex"
                            alignItems="end"
                            justifyContent={"flex-start"}
                          >
                            III/IV/VI-EOM {" :"}
                          </Typography>
                        </Grid>

                        <Grid xs={12} spacing={1} sm={9.5} container>
                          <Grid xs={4} sm={4}>
                            <SelectRF
                              fullWidth
                              label="P"
                              disabled={isFinal || isEdit == false}
                              size="sm"
                              variant="outlined"
                              name="cn_p"
                              labelId="cn_p-select"
                            >
                              <Option value={0}> -- Select -- </Option>
                              {phyExamStatusSet1 &&
                                phyExamStatusSet1?.map((itm: IQuickCode) => (
                                  <Option key={itm?.value} value={itm?.value}>
                                    {itm?.description}
                                  </Option>
                                ))}
                            </SelectRF>
                          </Grid>
                          <Grid xs={4} sm={4}>
                            <SelectRF
                              fullWidth
                              label="S"
                              disabled={isFinal || isEdit == false}
                              size="sm"
                              variant="outlined"
                              name="cn_s"
                              labelId="cn_s-select"
                            >
                              <Option value={0}> -- Select -- </Option>
                              {phyExamStatusSet1 &&
                                phyExamStatusSet1?.map((itm: IQuickCode) => (
                                  <Option key={itm?.value} value={itm?.value}>
                                    {itm?.description}
                                  </Option>
                                ))}
                            </SelectRF>
                          </Grid>
                          <Grid xs={4} sm={4}>
                            <SelectRF
                              fullWidth
                              label="C"
                              disabled={isFinal || isEdit == false}
                              size="sm"
                              variant="outlined"
                              name="cn_c"
                              labelId="cn_c-select"
                            >
                              <Option value={0}> -- Select -- </Option>
                              {phyExamStatusSet1 &&
                                phyExamStatusSet1?.map((itm: IQuickCode) => (
                                  <Option key={itm?.value} value={itm?.value}>
                                    {itm?.description}
                                  </Option>
                                ))}
                            </SelectRF>
                          </Grid>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>
                </LayoutSet1>
              </Grid>
            )}

            <Grid xs={12} md={4} width={"100%"}>
              <Grid container width={"100%"} height={"100%"}>
                {column?.lib_box_3?.column_visibility && (
                  <Grid
                    xs={12}
                    sx={{
                      width: "100%",
                    }}
                  >
                    <LayoutSet1
                      title={column?.lib_box_3?.column_display_name_1}
                      subtitle={column?.lib_box_3?.column_display_name_2}
                      toolbar={
                        <Grid container xs={12}>
                          <Grid xs={4} sm={3}>
                            <FormLabelAT> Motor : </FormLabelAT>
                          </Grid>
                          <Grid xs={4} sm={4.5}>
                            <FormLabelAT> UL </FormLabelAT>
                          </Grid>
                          <Grid xs={4} sm={4.5}>
                            <FormLabelAT> LL </FormLabelAT>
                          </Grid>
                        </Grid>
                      }
                      toolbarSx={{ width: "100%" }}
                    >
                      <Grid container columnSpacing={2} rowSpacing={2}>
                        <Grid
                          xs={2.5}
                          sm={3}
                          display="flex"
                          alignItems={"center"}
                        >
                          <FormLabelAT
                            sx={{
                              fontSize: "14px",
                            }}
                          >
                            {" "}
                            Bulk :{" "}
                          </FormLabelAT>
                        </Grid>

                        <Grid xs={4.75} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label=""
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="motor_bulk_ul"
                            labelId="motor_bulk_ul-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>

                        <Grid xs={4.75} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label=""
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="motor_bulk_ll"
                            labelId="motor_bulk_ll-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>

                        <Grid
                          xs={2.5}
                          sm={3}
                          display="flex"
                          alignItems={"center"}
                        >
                          <FormLabelAT
                            sx={{
                              fontSize: "14px",
                            }}
                          >
                            {" "}
                            Tone :
                          </FormLabelAT>
                        </Grid>
                        <Grid xs={4.75} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label=""
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="motor_tone_ul"
                            labelId="motor_tone_ul-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>
                        <Grid xs={4.75} sm={4.5}>
                          <SelectRF
                            fullWidth
                            label=""
                            disabled={isFinal || isEdit == false}
                            size="sm"
                            variant="outlined"
                            name="motor_tone_ll"
                            labelId="motor_tone_ll-select"
                          >
                            <Option value={0}> -- Select -- </Option>
                            {phyExamStatusSet1 &&
                              phyExamStatusSet1?.map((itm: IQuickCode) => (
                                <Option key={itm?.value} value={itm?.value}>
                                  {itm?.description}
                                </Option>
                              ))}
                          </SelectRF>
                        </Grid>
                      </Grid>
                    </LayoutSet1>
                  </Grid>
                )}

                {column?.lib_box_4?.column_visibility && (
                  <Grid
                    xs={12}
                    pt={1}
                    sx={{
                      width: "100%",
                    }}
                  >
                    <LayoutSet1
                      title={column?.lib_box_4?.column_display_name_1}
                      subtitle={column?.lib_box_4?.column_display_name_2}
                    >
                      <Grid sm={12}>
                        <SelectRF
                          fullWidth
                          label="Sensory J/PS"
                          disabled={isFinal || isEdit == false}
                          size="sm"
                          variant="outlined"
                          name="j_ps"
                          labelId="j_ps-select"
                        >
                          <Option value={0}> -- Select -- </Option>
                          {phyExamStatusSet6 &&
                            phyExamStatusSet6?.map((itm: IQuickCode) => (
                              <Option key={itm?.value} value={itm?.value}>
                                {itm?.description}
                              </Option>
                            ))}
                        </SelectRF>
                      </Grid>
                      <Grid sm={12}>
                        <SelectRF
                          fullWidth
                          label="Sensory Pain / Temp"
                          disabled={isFinal || isEdit == false}
                          size="sm"
                          variant="outlined"
                          name="pain_temp"
                          labelId="pain_temp-select"
                        >
                          <Option value={0}> -- Select -- </Option>
                          {phyExamStatusSet6 &&
                            phyExamStatusSet6?.map((itm: IQuickCode) => (
                              <Option key={itm?.value} value={itm?.value}>
                                {itm?.description}
                              </Option>
                            ))}
                        </SelectRF>
                      </Grid>
                    </LayoutSet1>
                  </Grid>
                )}
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        <Grid container spacing={1} mt={1}>
          {column?.lib_box_5?.column_visibility && (
            <Grid sm={4}>
              <LayoutSet1
                title={column?.lib_box_5?.column_display_name_1}
                subtitle={column?.lib_box_5?.column_display_name_2}
                toolbar={
                  <Grid container xs={12}>
                    <Grid xs={4}>
                      <FormLabelAT
                        sx={{
                          fontSize: "14px",
                        }}
                      >
                        Power
                      </FormLabelAT>
                    </Grid>

                    <Grid
                      xs={4}
                      sx={{
                        fontSize: "14px",
                      }}
                    >
                      <FormLabelAT> UL </FormLabelAT>
                    </Grid>
                    <Grid
                      xs={4}
                      sx={{
                        fontSize: "14px",
                      }}
                    >
                      <FormLabelAT> LL </FormLabelAT>
                    </Grid>
                  </Grid>
                }
                toolbarSx={{
                  width: "100%",
                }}
              >
                <Grid container columnSpacing={0} rowSpacing={0}>
                  <Grid
                    container
                    px={1}
                    columnSpacing={0.5}
                    mt={0.5}
                    borderRadius="2%"
                    border={"1px solid rgb(0 0 0 / 15%)"}
                    sx={{
                      padding: "4px",
                    }}
                    width={"100%"}
                  >
                    <Grid xs={2} sm={4} display="flex" alignItems={"center"}>
                      RT
                    </Grid>

                    <Grid
                      xs={5}
                      sm={4}
                      sx={{
                        display: "flex",
                        gap: "5px",
                        flexDirection: "column",
                      }}
                    >
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="P"
                        name="power_rt_p_ul"
                        variant="outlined"
                        size="sm"
                      />
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="D"
                        name="power_rt_d_ul"
                        variant="outlined"
                        size="sm"
                        sx={{
                          marginTop: "10px",
                        }}
                      />
                    </Grid>

                    <Grid
                      xs={5}
                      sm={4}
                      sx={{
                        display: "flex",
                        gap: "5px",
                        flexDirection: "column",
                      }}
                    >
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="P"
                        name="power_rt_p_ll"
                        variant="outlined"
                        size="sm"
                        sx={{
                          marginTop: "10px",
                        }}
                      />
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="D"
                        name="power_rt_d_ll"
                        variant="outlined"
                        size="sm"
                      />
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    borderRadius="2%"
                    columnSpacing={0.5}
                    mt={0.5}
                    border={"1px solid rgb(0 0 0 / 15%)"}
                    sx={{
                      padding: "4px",
                    }}
                    width={"100%"}
                  >
                    <Grid xs={2} sm={4} display="flex" alignItems={"center"}>
                      LT
                    </Grid>
                    <Grid
                      xs={5}
                      sm={4}
                      sx={{
                        display: "flex",
                        gap: "5px",
                        flexDirection: "column",
                      }}
                    >
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="P"
                        name="power_lt_p_ul"
                        variant="outlined"
                        size="sm"
                      />
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="D"
                        name="power_lt_d_ul"
                        variant="outlined"
                        size="sm"
                      />
                    </Grid>
                    <Grid
                      xs={5}
                      sm={4}
                      sx={{
                        display: "flex",
                        gap: "5px",
                        flexDirection: "column",
                      }}
                    >
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="P"
                        name="power_lt_p_ll"
                        variant="outlined"
                        size="sm"
                      />
                      <InputRF
                        disabled={isFinal || isEdit == false}
                        label="D"
                        name="power_lt_d_ll"
                        variant="outlined"
                        size="sm"
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </LayoutSet1>
            </Grid>
          )}

          <Grid
            sm={8}
            sx={{
              height: "100%",
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "column",
            }}
          >
            {column?.lib_box_6?.column_visibility && (
              <LayoutSet1
                title={column?.lib_box_6?.column_display_name_1}
                subtitle={column?.lib_box_6?.column_display_name_2}
                sx={{
                  height: "150px",
                }}
                toolbar={
                  <Grid container>
                    <Grid xs={2} sm={1}>
                      <FormLabelAT>DTR</FormLabelAT>
                    </Grid>
                    <Grid xs={2} sm={2.2}>
                      <FormLabelAT> BJ </FormLabelAT>
                    </Grid>
                    <Grid xs={2} sm={2.2}>
                      <FormLabelAT> SJ </FormLabelAT>
                    </Grid>
                    <Grid xs={2} sm={2.2}>
                      <FormLabelAT> TJ </FormLabelAT>
                    </Grid>
                    <Grid xs={2} sm={2.2}>
                      <FormLabelAT> KJ </FormLabelAT>
                    </Grid>
                    <Grid xs={2} sm={2.2}>
                      <FormLabelAT> AJ </FormLabelAT>
                    </Grid>
                  </Grid>
                }
                toolbarSx={{
                  width: "100%",
                }}
              >
                <Grid container columnSpacing={1} rowSpacing={2.5}>
                  <Grid xs={2} sm={1} display="flex" alignItems={"center"}>
                    <FormLabelAT>RT</FormLabelAT>
                  </Grid>
                  <Grid xs={5} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_bj_rt"
                      labelId="dtr_bj_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={5} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_sj_rt"
                      labelId="dtr_sj_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_tj_rt"
                      labelId="dtr_tj_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_kj_rt"
                      labelId="dtr_kj_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_aj_rt"
                      labelId="dtr_aj_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>

                  <Grid sm={1} display="flex" alignItems={"center"}>
                    <FormLabelAT>LT</FormLabelAT>
                  </Grid>

                  <Grid xs={5} sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_bj_lt"
                      labelId="dtr_bj_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_sj_lt"
                      labelId="dtr_sj_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_tj_lt"
                      labelId="dtr_tj_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_kj_lt"
                      labelId="dtr_kj_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid sm={2.2}>
                    <SelectRF
                      fullWidth
                      label=""
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="dtr_aj_lt"
                      labelId="dtr_aj_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet4 &&
                        phyExamStatusSet4?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                </Grid>
              </LayoutSet1>
            )}

            {column?.lib_box_7?.column_visibility && (
              <LayoutSet1
                title={column?.lib_box_7?.column_display_name_1}
                subtitle={column?.lib_box_7?.column_display_name_2}
                sx={{ mt: 2, height: "auto" }}
              >
                <Grid container spacing={1}>
                  <Grid xs={6}>
                    <SelectRF
                      fullWidth
                      label="RT"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="plantar_rt"
                      labelId="plantar_rt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet5 &&
                        phyExamStatusSet5?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                  <Grid xs={6}>
                    <SelectRF
                      fullWidth
                      label="LT"
                      disabled={isFinal || isEdit == false}
                      size="sm"
                      variant="outlined"
                      name="plantar_lt"
                      labelId="plantar_lt-select"
                    >
                      <Option value={0}> -- Select -- </Option>
                      {phyExamStatusSet5 &&
                        phyExamStatusSet5?.map((itm: IQuickCode) => (
                          <Option key={itm?.value} value={itm?.value}>
                            {itm?.description}
                          </Option>
                        ))}
                    </SelectRF>
                  </Grid>
                </Grid>
              </LayoutSet1>
            )}
          </Grid>
        </Grid>

        <Grid container spacing={1}>
          <Grid xs={12} md={4}>
            <SelectRF
              fullWidth
              label="Gait"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="gait"
              labelId="gait_select"
            >
              <Option value={0}> -- Select -- </Option>
              {phyExamStatusSet7 &&
                phyExamStatusSet7?.map((itm: IQuickCode) => (
                  <Option key={itm?.value} value={itm?.value}>
                    {itm?.description}
                  </Option>
                ))}
            </SelectRF>
          </Grid>
          <Grid xs={12} md={4}>
            <SelectRF
              fullWidth
              label="Romberg's"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="romberg"
              labelId="romberg-select"
            >
              <Option value={0}> -- Select -- </Option>
              {phyExamStatusSet3 &&
                phyExamStatusSet3?.map((itm: IQuickCode) => (
                  <Option key={itm?.value} value={itm?.value}>
                    {itm?.description}
                  </Option>
                ))}
            </SelectRF>
          </Grid>
          <Grid xs={12} md={4}>
            <SelectRF
              fullWidth
              label="Coordionation"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="coordionation"
              labelId="coordionation-select"
            >
              <Option value={0}> -- Select -- </Option>
              {phyExamStatusSet3 &&
                phyExamStatusSet3?.map((itm: IQuickCode) => (
                  <Option key={itm?.value} value={itm?.value}>
                    {itm?.description}
                  </Option>
                ))}
            </SelectRF>
          </Grid>
          <Grid xs={12} md={4}>
            <SelectRF
              fullWidth
              label="Neck Rrigidity"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="neck_rrigidity"
              labelId="neck_rrigidity-select"
            >
              <Option value={0}> -- Select -- </Option>
              {phyExamStatusSet6 &&
                phyExamStatusSet6?.map((itm: IQuickCode) => (
                  <Option key={itm?.value} value={itm?.value}>
                    {itm?.description}
                  </Option>
                ))}
            </SelectRF>
          </Grid>
          <Grid xs={12} md={4}>
            <SelectRF
              fullWidth
              label="Peripheral Nerve"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="peripheral_nerve"
              labelId="peripheral_nerve-select"
            >
              <Option value={0}> -- Select -- </Option>
              {phyExamStatusSet9 &&
                phyExamStatusSet9?.map((itm: IQuickCode) => (
                  <Option key={itm?.value} value={itm?.value}>
                    {itm?.description}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid xs={12} md={4}>
            <TextAreaRF
              label="Specific Findings"
              disabled={isFinal || isEdit == false}
              size="sm"
              variant="outlined"
              name="specific_finding"
              sx={{
                minHeight: "unset",
                height: "24px",
                paddingBottom: 0,
                paddingTop: "2px",
              }}
            ></TextAreaRF>
          </Grid>

          <Grid xs={12} display="flex" alignItems={"center"} container>
            <Grid md={0.5}>
              <Typography pr={1}>EPS </Typography>
            </Grid>

            <Grid about="child" md={11.5} container spacing={1.5}>
              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={
                    epsSelected.includes("tremor")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "tremor")}
                  size="sm"
                  aria-label="left aligned"
                >
                  Tremor
                </Button>

                <SelectRF
                  fullWidth
                  label="Tremor"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="tremor_val"
                  labelId="tremor_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  sx={
                    epsSelected.includes("rigeity")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "rigeity")}
                  variant="outlined"
                  fullWidth
                  //   color="secondary"
                  size="sm"
                  aria-label="left aligned"
                >
                  Rigeity
                </Button>
                <SelectRF
                  fullWidth
                  label="Rigeity"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="rigeity_val"
                  labelId="rigeity_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  sx={
                    epsSelected.includes("freezing")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "freezing")}
                  variant="outlined"
                  fullWidth
                  // color="secondary"
                  size="sm"
                  aria-label="left aligned"
                >
                  Freezing
                </Button>
                <SelectRF
                  fullWidth
                  label="Freezing"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="freezing_val"
                  labelId="freezing_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  sx={
                    epsSelected.includes("bradykinisia")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "bradykinisia")}
                  variant="outlined"
                  fullWidth
                  //  color="secondary"
                  size="sm"
                  aria-label="left aligned"
                >
                  Bradykinisia
                </Button>
                <SelectRF
                  fullWidth
                  label="Bradykinisia"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="bradykinisia_val"
                  labelId="bradykinisia_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  sx={
                    epsSelected.includes("postrual")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "postrual")}
                  variant="outlined"
                  fullWidth
                  // color="secondary"
                  size="sm"
                  aria-label="left aligned"
                >
                  Postrual Instability
                </Button>
                <SelectRF
                  fullWidth
                  label="Postrual Instability"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="postrual_val"
                  labelId="postrual_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
              <Grid xs={6} sm={2} sx={css1}>
                <Button
                  sx={
                    epsSelected.includes("flexed")
                      ? selectedButtonCSS
                      : undefined
                  }
                  onClick={(evt) => handleOnEpsClick(evt, "flexed")}
                  variant="outlined"
                  fullWidth
                  //color="secondary"
                  size="sm"
                  aria-label="left aligned"
                >
                  Flexed Posturing
                </Button>
                <SelectRF
                  fullWidth
                  label="Flexed Posturing"
                  disabled={isFinal || isEdit == false}
                  size="sm"
                  variant="outlined"
                  name="flexed_val"
                  labelId="flexed_val-select"
                >
                  <Option value={0}> -- Select -- </Option>
                  {phyExamStatusSet4 &&
                    phyExamStatusSet4?.map((itm: IQuickCode) => (
                      <Option key={itm?.value} value={itm?.value}>
                        {itm?.description}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </FormProvider>
    </React.Fragment>
  );
};

export default memo(EPrescriptionPhyExamBox);
EPrescriptionPhyExamBox.displayName = "EPrescriptionPhyExamBox";
