"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import {
  Avatar,
  Box,
  Button,
  Grid,
  ListItemDecorator,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  CultureTestDetail,
  IAntibiotic,
  ICultureBillingDetail,
  ICultureResultLine,
  ICultureTest,
} from "./Idms_pathology_test_result_entry_sec";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetCultureStrainEP } from "@acutech_WEP_GLOBAL/DMS/dms_culture_strainsWEB/dms_culture_strainsWEB";
import { GetCultureIsolateOrganismEP } from "@acutech_WEP_GLOBAL/DMS/dms_culture_isolate_organismWEB/dms_culture_isolate_organismWEB";
interface IresultsData {
  culture_result_lines: ICultureResultLine[];
  culture_antibiotic: IAntibiotic[];
  description?: string;
  remarks: string;
  instruction_type: string;
}
interface IProps {
  culture_result: CultureTestDetail;
  disabled?: boolean;
  index: number;
  dIndex: number;
  disable: boolean;
  // edit: boolean;
}

export interface ICultureLinesData {
  cultural: CultureTestDetail[];
}
const defaultValue = {};
const Dms_pathology_test_result_type_culture_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<ICultureLinesData>({
    defaultValues: defaultValue,
  });
  const { watch, setValue, control, handleSubmit } = formMethods;
  const {
    isLoading: iscultureResultLoading,
    error: cultureResultError,
    data: cultureResult,
    isFetching: iscultureResultFetching,
  } = useQuery({
    queryKey: ["CULTURE_TEMPLATE_FORMAT"],
    queryFn: async () => {
      return await GetQuickCodesEP("CULTURE_TEMPLATE_FORMAT", true, 5, 1);
    },
  });
  const { data: solidData } = useQuery({
    queryKey: ["CULTURE_SOLID_MEDIA"],
    queryFn: async () => {
      return await GetQuickCodesEP("CULTURE_SOLID_MEDIA", true, 5, 1);
    },
  });

  const { data: liquidData } = useQuery({
    queryKey: ["CULTURE_LIQUID_MEDIA"],
    queryFn: async () => {
      return await GetQuickCodesEP("CULTURE_LIQUID_MEDIA", true, 5, 1);
    },
  });
  const { data: isolatedData } = useQuery({
    queryKey: ["CultureIsolateOrganism"],
    queryFn: async () => {
      return await GetCultureIsolateOrganismEP(4, true);
    },
  });

  const { data: stainData } = useQuery({
    queryKey: ["GetCultureStrain"],
    queryFn: async () => {
      return await GetCultureStrainEP(true);
    },
  });

  const pathoName = [
    {
      name: "Dr.Mittal",
      label: "Dr.Vivek Mittal",
      department_name: "Dermatologist",
      doctor_code: "0001",
    },
    {
      name: "Dr.Mathur",
      label: "Dr.Bablu Mathur",
      department_name: "Neurologist",
      doctor_code: "0032",
    },
    {
      name: "Dr.Bisht",
      label: "Dr.Nirmal Singh Bisht",
      department_name: "Orthopedist",
      doctor_code: "0021",
    },
    {
      name: "Dr.Rawat",
      label: "Dr.Aman Rawat",
      department_name: "Urologist",
      doctor_code: "0012",
    },
    {
      name: "Dr.Joshi",
      label: "Dr.Joshi",
      department_name: "Anesthesiologist",
      doctor_code: "0002",
    },
  ];
  const ModeofGrowth = [
    {
      id: 1,
      label: "Growth",
      code: "growth",
    },
    {
      id: 2,
      label: "NO Growth",
      code: "no_growth",
    },
  ];
  const Result = cultureResult?.data;

  const [showDept, setShowDept] = React.useState(0);
  React.useEffect(() => {
    if (showDept === 0) {
      setTimeout(() => {
        setShowDept(1);
      }, 4000);
    }
    if (showDept === 1) {
      setTimeout(() => {
        setShowDept(0);
      }, 4000);
    }
  }, [showDept]);
  const { fields: cultural, append, prepend } = useFieldArray({
    control,
    name: "cultural",
  });

  console.log("cultural", cultural);
  const data = props?.culture_result;

  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12} sm={6} md={6}>
        {data.is_colony_count === true && (
          <InputRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.colony_count_default_value`}
            label={data.colony_count_label}
            disabled={props?.disable}
          />
        )}

        {data.is_report_type === true && (
          <InputRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.report_type_default_value`}
            label={data.report_type_label}
            disabled={props?.disable}
          />
        )}

        {data.is_gram_strain === true && (
          <SelectRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.gram_strain_default_value`}
            label={data.gram_strain_label}
            disabled={props?.disable}
          >
            {stainData?.data?.map(
              (
                data: {
                  strain_id: number;
                  strain_code: string;
                  strain_name: string;
                },
                index: number
              ) => (
                <Option key={data?.strain_id} value={data?.strain_id}>
                  {data.strain_name}
                </Option>
              )
            )}
          </SelectRF>
        )}

        {data.is_organism_isolated === true && (
          <SelectRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.organism_isolated_default_value`}
            label={data.organism_isolated_label}
            disabled={props?.disable}
          >
            {isolatedData?.data?.map(
              (
                data: {
                  cultre_orga_isolated_id: number;
                  culture_orga_isolated_code: string;
                  culture_orga_isolated_name: string;
                  strain_id: number;
                  Description: string;
                },
                index: number
              ) => (
                <Option
                  key={data?.cultre_orga_isolated_id}
                  value={data?.cultre_orga_isolated_id}
                >
                  {data?.Description}
                </Option>
              )
            )}
          </SelectRF>
        )}
        {data.is_solid_media === true && (
          <SelectRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.solid_media_default_value`}
            label={data.solid_media_label}
            disabled={props?.disable}
          >
            {solidData?.data?.map(
              (data: { value: string; code: string }, index: number) => (
                <Option key={data?.code} value={data.code}>
                  {data.value}
                </Option>
              )
            )}
          </SelectRF>
        )}
        {data.is_liquid_media === true && (
          <SelectRF
            name={`commonResultList.${props?.index}.details.${props?.dIndex}.liquid_media_default_value`}
            label={data.liquid_media_label}
            disabled={props?.disable}
          >
            {liquidData?.data?.map(
              (data: { value: string; code: string }, index: number) => (
                <Option key={data?.code} value={data.code}>
                  {data.value}
                </Option>
              )
            )}
          </SelectRF>
        )}
      </Grid>

      <Grid xs={12} sm={12} md={12}>
        {data?.is_report_type === true && (
          <React.Fragment>
            <SelectRF
              name={`commonResultList.${props?.index}.details.${props?.dIndex}.result_value`}
              label={"Result"}
              disabled={props?.disable}
            >
              {Result?.map(
                (data: { code: string; value: string }, index: number) => (
                  <Option
                    key={data?.code}
                    value={data.value}
                    sx={{ maxWidth: 390 }}
                  >
                    {data.value}
                  </Option>
                )
              )}
            </SelectRF>
            <TextAreaRF
              readOnly
              label=""
              // value={watchedCultural.map(item => item.default_value).join(', ')}
              name={`commonResultList.${props?.index}.details.${props?.dIndex}.result_value`}
              disabled={true}
            ></TextAreaRF>
          </React.Fragment>
        )}
      </Grid>
    </Grid>
  );
};
export default React.memo(Dms_pathology_test_result_type_culture_seg);
Dms_pathology_test_result_type_culture_seg.displayName =
  "Dms_pathology_test_result_type_culture_seg";
