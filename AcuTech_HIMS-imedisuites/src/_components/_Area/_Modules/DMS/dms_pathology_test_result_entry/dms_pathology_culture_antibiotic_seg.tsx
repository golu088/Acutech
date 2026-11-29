"use client";
import SelectRF from "@acutech_lib/SelectRF";
import { Button, Option, Sheet, Table } from "@mui/joy";
import * as React from "react";
import {
  CultureTestLine,
  IAntibiotic,
} from "./Idms_pathology_test_result_entry_sec";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
interface IProps {
  culture_antibiotic: CultureTestLine[];
  disabled?: boolean;
  index: number;
  dIndex: number;
  disable: boolean;
}
export interface IAntibioticData {
  culture_antibiotic: CultureTestLine[];
}
const Dms_pathology_culture_anibiotic_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue = {};
  const formMethods = useForm<IAntibioticData>({
    defaultValues: defaultValue,
  });
  const { watch, setValue, control, handleSubmit } = formMethods;
  const { fields: culture_antibiotic, append, prepend } = useFieldArray({
    control,
    name: "culture_antibiotic",
  });
  React.useEffect(() => {
    if (props.culture_antibiotic) {
      setValue("culture_antibiotic", props.culture_antibiotic);
    }
  }, [props.culture_antibiotic]);
  console.log("culture_antibiotic", culture_antibiotic);
  const { data: antibioticList } = useQuery({
    queryKey: ["ANTIBIOTIC_RESULT_VALUE"],
    queryFn: async () => {
      return await GetQuickCodesEP("ANTIBIOTIC_RESULT_VALUE", true, 5, 1);
    },
  });
  // const samapleData = antibioticList?.data;
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: CultureTestLine[] = [];
      await handleSubmit((param: IAntibioticData) => {
        const vDiease = param.culture_antibiotic;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return params;
    },
  }));

  return (
    <Sheet sx={{ overflowX: "auto", maxHeight: "350px" }}>
      <Table
        stickyHeader
        className="list_table"
        size="sm"
        aria-label="striped table"
        // stripe={"odd"}
        borderAxis="both"
      >
        <thead>
          <tr>
            <th
              style={{
                backgroundColor: "var(--Main-Header-Background)",
                color: "white",
                zIndex: 1,
              }}
            >
              Antibiotics
            </th>
            <th
              style={{
                backgroundColor: "var(--Main-Header-Background)",
                color: "white",
                zIndex: 1,
              }}
            >
              Result
            </th>
          </tr>
        </thead>
        <tbody>
          {culture_antibiotic?.map((item, index) => (
            <tr key={item?.id}>
              <td>{item.anti_medicine_list_name}</td>
              <td>
                {
                  <SelectRF
                    name={`commonResultList.${props?.index}.details.${props?.dIndex}.lines.${index}.result_value`}
                    disabled={props?.disable}
                  >
                    {antibioticList?.data?.map(
                      (
                        data: { code: string; value: string },
                        index: number
                      ) => (
                        <Option
                          key={data?.code}
                          value={encodeURIComponent(data?.code)}
                        >
                          {data?.value}
                        </Option>
                      )
                    )}
                  </SelectRF>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Sheet>
  );
};
export default React.memo(Dms_pathology_culture_anibiotic_seg);
Dms_pathology_culture_anibiotic_seg.displayName =
  "Dms_pathology_culture_anibiotic_seg";
