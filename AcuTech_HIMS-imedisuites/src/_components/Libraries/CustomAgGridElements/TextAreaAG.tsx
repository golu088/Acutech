//@ts-nocheck
'use client';

import React from 'react';
import { CustomCellEditorProps } from 'ag-grid-react';

const KEY_BACKSPACE = 'Backspace';
const KEY_DELETE = 'Delete';

const TextAreaAG = ({
  value,
  initialValue,
  eventKey,
  onValueChange,
}: CustomCellEditorProps) => {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const startValue = React.useMemo(() => {
    if (eventKey === KEY_BACKSPACE || eventKey === KEY_DELETE) {
      return '';
    }

    return initialValue ?? value ?? '';
  }, [eventKey, initialValue, value]);

  const [currentValue, setCurrentValue] = React.useState(startValue);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus();
    });

    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    onValueChange(currentValue);
  }, [currentValue, onValueChange]);

  return (
    <textarea
      ref={textareaRef}
      className="simple-input-editor"
      value={currentValue}
      rows={4}
      onChange={(e) => setCurrentValue(e.target.value)}
      style={{
        width: '100%',
        resize: 'vertical',
        padding: '4px',
      }}
    />
  );
};

TextAreaAG.displayName = 'TextAreaAG';

export default React.memo(TextAreaAG);