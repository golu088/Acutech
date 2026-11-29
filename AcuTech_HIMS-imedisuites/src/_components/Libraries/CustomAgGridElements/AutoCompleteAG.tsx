//@ts-nocheck
'use client';

import { Autocomplete } from '@mui/joy';
import { CustomCellEditorProps } from 'ag-grid-react';
import React from 'react';

const AGAutoCompleteEditor = React.memo(
  ({
    value,
    onValueChange,
    stopEditing,
    colDef,
    node,
  }: CustomCellEditorProps) => {
    const [inputValue, setInputValue] = React.useState('');
    const [open, setOpen] = React.useState(true);

    const options = React.useMemo(() => {
      const editorChildren = colDef?.cellEditorParams?.children;

      if (Array.isArray(editorChildren) && editorChildren.length > 0) {
        return editorChildren;
      }

      const childOptionSelector =
        colDef?.cellRendererParams?.child_option;

      if (
        childOptionSelector &&
        node?.data?.[childOptionSelector]
      ) {
        return node.data[childOptionSelector];
      }

      return [];
    }, [
      colDef?.cellEditorParams?.children,
      colDef?.cellRendererParams?.child_option,
      node?.data,
    ]);

    const getOptionLabel = React.useCallback(
      (option: any) => {
        if (!option) return '';

        const labelSelector =
          colDef?.cellRendererParams?.labelSelector;

        return labelSelector
          ? option?.[labelSelector] ?? ''
          : String(option);
      },
      [colDef?.cellRendererParams?.labelSelector]
    );

    const handleChange = React.useCallback(
      (_event: any, newValue: any) => {
        onValueChange(newValue);
        setOpen(false);

        queueMicrotask(() => {
          stopEditing?.();
        });
      },
      [onValueChange, stopEditing]
    );

    return (
      <Autocomplete
        autoFocus
        open={open}
        size="sm"
        value={value ?? null}
        options={options}
        placeholder={colDef?.cellRendererParams?.placeholder}
        getOptionLabel={getOptionLabel}
        renderOption={(props, option, { index }) => (
          <li {...props} style={{
            ...props.style,
            borderBottom:
              index < options?.length - 1
                ? '1px solid #ddd'
                : 'none',
            padding: '8px 10px',
          }}>
            <div>
              <div>{option?.employee_name ?? ''}</div>
              <div >
                {option?.designation_code ?? ''}
              </div>
            </div>
          </li>
        )}
        sx={{ width: '100%' }}
        inputValue={inputValue}
        onInputChange={(_, newInputValue) => {
          setInputValue(newInputValue);
        }}
        onChange={handleChange}
      />
    );
  }
);

AGAutoCompleteEditor.displayName = 'AGAutoCompleteEditor';

export default AGAutoCompleteEditor;