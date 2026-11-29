import { Button, Input, Stack } from '@mui/joy';
import { SxProps } from '@mui/joy/styles/types';
import React from 'react';
import { FormProvider, useFieldArray, useForm, useWatch } from 'react-hook-form';

interface IProps {
    boxCounts?: number;
    maxBoxCounts?: number;
    value?: string;
    boxSx?: SxProps;
    onChange?: (value: string) => void;
    disabled?: boolean;
}

interface IDefault {
    boxes: { value: string }[];
}

const buildBoxes = (value: string, boxCounts: number): { value: string }[] => {
    const parts = value ? value.split(',') : [];
    const len = Math.max(boxCounts, parts.length + 1);
    return [
        ...parts.map((v) => ({ value: v })),
        ...new Array(len - parts.length).fill({ value: '' }),
    ].slice(0, Math.max(len, boxCounts));
};

const InputBoxes = ({
    boxCounts = 4,
    maxBoxCounts = 7,
    value = '',
    onChange,
    boxSx,
    disabled,
}: IProps) => {
    const isUpdatingFromParent = React.useRef(false);
    const prevCommaSeparated = React.useRef<string>('');

    const formMethods = useForm<IDefault>({
        mode: 'onBlur',
        defaultValues: {
            boxes: buildBoxes(value, boxCounts),
        },
    });

    const { setValue, control, register } = formMethods;

    const { fields: boxList, insert: boxInsert } = useFieldArray<IDefault>({
        control,
        name: 'boxes',
    });

    const boxesWatch = useWatch({ control, name: 'boxes' });

    React.useEffect(() => {
        const filtered = (value || '').split(',').filter((v) => v.trim() !== '');
        const incomingStr = filtered.join(',');

        if (incomingStr === prevCommaSeparated.current) return;

        isUpdatingFromParent.current = true;
        setValue('boxes', buildBoxes(value, boxCounts));
    }, [value, boxCounts, setValue]);

    React.useEffect(() => {
        if (isUpdatingFromParent.current) {
            isUpdatingFromParent.current = false;
            return;
        }

        const filtered = boxesWatch.filter((item) => item.value.trim() !== '');
        const newStr = filtered.map((item) => item.value).join(',');

        if (newStr === prevCommaSeparated.current) return;

        prevCommaSeparated.current = newStr;
        onChange?.(newStr);
    }, [boxesWatch, onChange]);

    return (
        <Stack direction="row">
            {boxList.map((x, index) => {
                const vRegister = register(`boxes.${index}.value`);
                return (
                    <Input
                        key={x.id}
                        autoFocus={false}
                        {...vRegister}
                        sx={{
                            width: '35px',
                            display: 'flex',
                            justifyContent: 'center',
                            textAlign: 'center',
                            ...boxSx,
                        }}
                        disabled={disabled}
                        onChange={(e) => {
                            vRegister.onChange(e);
                            if (
                                boxList.length < maxBoxCounts &&
                                index + 1 === boxList.length &&
                                e.target.value.trim() !== ''
                            ) {
                                boxInsert(boxList.length, { value: '' });
                            }
                        }}
                    />
                );
            })}
        </Stack>
    );
};

export default React.memo(InputBoxes);
InputBoxes.displayName = 'InputBoxes';