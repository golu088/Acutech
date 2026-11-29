//@ts-nocheck
//@ts-ignore

/*
 * @Author: Pradum Kumar 
 * @Date: 2024-04-18 16:43:25 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-05-13 15:48:25
 */

import * as  React from "react";
import { Controller, UseControllerProps, useFormContext } from "react-hook-form";
import Input, { InputProps, InputPropsVariantOverrides } from "@mui/joy/Input";
import { FormControl, FormHelperText, FormLabel, FormHelperTextProps, Select, Option, SelectOption, ListItemDecorator, ListDivider, Avatar, Stack, Divider, Tooltip, Typography, Box } from "@mui/joy";
import { LocalPhone } from "@mui/icons-material";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useQuery } from "@tanstack/react-query";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { inputEndDecorator2CSS, inputStartDecorator1CSS } from "@acutech_appearance/customStyle";

type phoneType = "PHONE" | "WHATSAPP" | "BOTH";

export interface IPhoneInput {
  type: phoneType;
  value: string | null;
  dialingCode: string | null;
}

function PhoneInputRF({
  ...props
}: InputProps & UseControllerProps & FormHelperTextProps &
  {
    label?: string | null | undefined, helperText?: string, disabled?: boolean,
  } &
  { render?: any; } & { variant?: InputPropsVariantOverrides; } & { isRequired?: boolean }) {

  const { name, control, rules, onBlur } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  const iconSize = '15px';

  const endDecoderLogoList = [
    { value: 'PHONE', src: <LocalPhone sx={{ fontSize: '12px' }}></LocalPhone> },
    { value: 'WHATSAPP', src: <WhatsAppIcon sx={{ fontSize: '12px' }}></WhatsAppIcon> },
    {
      value: 'BOTH', src:
        <Stack direction={'row'} spacing={0.3} >
          <LocalPhone sx={{ fontSize: '12px' }} sx={{ fontSize: '12px' }}></LocalPhone>
          <Divider orientation="vertical"></Divider>
          <WhatsAppIcon sx={{ fontSize: '12px' }}></WhatsAppIcon>
        </Stack>
    },
  ];

  const { isLoading: isCountryLoading, data: countryList } = useQuery({
    queryKey: ['phoneInputRFCountryList'],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetCountriesEP(0, true, 5, 1)
  });


  const renderValue = (option: SelectOption<string> | null) => {
    if (!option) {
      return null;
    }
    return (
      <React.Fragment>

        {endDecoderLogoList.find((o) => o.value === option.value)?.src}

        {option?.label}
      </React.Fragment>
    );
  };

  function renderValueLabel(option: SelectOption<string> | null) {
    if (!option) {
      return null;
    }

    const country = countryList.data?.find((x: { dialing_code: string, }) => x.dialing_code == option.value);
    const src = getFlagIconByCountryCode(country?.country_code);


    return (
      <React.Fragment>
        {src && src != "" && (
          <ListItemDecorator sx={{ minWidth: '26px' }}>
            <Avatar sx={{
              width: iconSize,
              height: iconSize
            }} size="sm" src={src} />
          </ListItemDecorator>
        )}
        {option.label}
      </React.Fragment>
    );
  }

  const getFlagIconByCountryCode = (countryCode: string): string | null => {

    if (countryCode === "INDIA") {
      return ("/logo/india_logo_circle1.svg");
    } else if (countryCode === "USA") {
      return ("/logo/usa_logo_circle1.svg");
    }
    return null;
  };

  return (
    <Controller
      render={({ field, fieldState }) => {
        let vDialingCode = field.value?.dialingCode;
        //  console.log("vDialingCode", vDialingCode)
        if (vDialingCode && vDialingCode.includes("+")) {
          vDialingCode = encodeURIComponent(field?.value?.dialingCode);
          field.onChange({ ...field?.value, dialingCode: vDialingCode });
          //  console.log("vDialingCode1", vDialingCode)
        } else if (!vDialingCode) {
          vDialingCode = encodeURIComponent("+91")

        }
        return (
          <FormControl size="sm" sx={{
            "--FormLabel-margin": "0 0 0.02rem 0",
            "--variant-softBg": Boolean(props.isRequired) ? '#f6e2bfe8' : undefined

          }} error={props.error ? Boolean(props.error) : Boolean(fieldState.error)}>
            <FormLabel>{props.label} {Boolean(props.isRequired) ? <Typography component={"span"}
              sx={{
                color: "var(--FormLabel-asteriskColor)", p: 0, m: 0, lineHeight: "0.75"
              }}>*</Typography> : ''}</FormLabel>
            <Tooltip arrow title={fieldState.error?.message || props.helperText || props.title} color="danger" placement="top" variant="soft">

              <Input variant="outlined"
                placeholder={props.label as string | undefined}
                {...props}
                rules={undefined}
                {...field}
                ref={undefined}
                value={field?.value?.value}
                size="sm"
                sx={{
                  padding: '0px', minWidth: '200px', borderColor: (Boolean(props.isRequired) && Boolean(fieldState.error)) ? 'var(--joy-palette-danger-outlinedBorder)' : Boolean(props.isRequired) ? '#f0d1bc' : undefined,
                  background: (Boolean(props.isRequired) && Boolean(props.disabled)) ? undefined : Boolean(props.isRequired) ? '#fff3def0' : undefined,

                }}
                onChange={(e) => {
                  field.onChange({ ...field?.value, value: e.currentTarget.value });
                }}
                slotProps={{
                  input: {
                    ref: field.ref,
                    sx: {
                      backgroundRepeat: Boolean(fieldState.error) ? "no-repeat" : undefined,
                      backgroundSize: Boolean(fieldState.error) ? "calc(.75em + .375rem) calc(.75em + .375rem)" : undefined,
                      backgroundPosition: Boolean(fieldState.error) ? "right center" : undefined,
                      backgroundImage: Boolean(fieldState.error) ? 'url("../images/exclamation.svg")' : undefined,


                    }

                  },

                }}
                startDecorator={
                  <Select
                    onChange={(e, value) => {
                      field.onChange({ ...field?.value, dialingCode: value });
                    }}
                    value={vDialingCode}
                    sx={inputStartDecorator1CSS}
                    size="sm"
                    variant="soft"
                    renderValue={renderValueLabel}>
                    {
                      !isCountryLoading && (countryList.data) ? countryList?.data.map((data: any) => {

                        const src = getFlagIconByCountryCode(data?.country_code);

                        return (
                          <Option key={data?.country_id} value={encodeURIComponent(data?.dialing_code?.toString())}>
                            {src && src != "" && (
                              <ListItemDecorator>
                                <Avatar
                                  sx={{
                                    width: iconSize,
                                    height: iconSize
                                  }}
                                  size="sm" src={src} />
                              </ListItemDecorator>
                            )}
                            {` ${data?.dialing_code}`}
                          </Option>
                        );
                      }
                      ) : null
                    }
                    disabled={props.disabled}
                  </Select>
                }
                endDecorator={
                  <Select
                    size="sm"
                    variant="soft"
                    onChange={(e, value) => {
                      field.onChange({ ...field?.value, type: value });
                    }}
                    value={field?.value?.type}
                    sx={inputEndDecorator2CSS}
                    renderValue={renderValue}>
                    {endDecoderLogoList.map((option, index) => (
                      <div key={option.value}>
                        <Option value={option.value} >

                          {option.src}

                        </Option>
                      </div>
                    ))}
                    disabled={props.disabled}
                  </Select>

                }
                disabled={props.disabled}
                onBlur={(e) => {
                  field.onBlur();
                  onBlur && onBlur(e);
                }}
              ></Input>
            </Tooltip>
            {/* {props.error ? Boolean(props.error) : Boolean(fieldState.error) &&
            <FormHelperText>
              {fieldState.error?.message || props.helperText}
            </FormHelperText>
          } */}

          </FormControl>

        )
      }}
      name={name}
      rules={rules}
      control={ctrl}

    />
  );
}

export default React.memo(PhoneInputRF);
PhoneInputRF.displayName = "PhoneInputRF";
