/*
 * @Author: Pradum Kumar
 * @Date: 2024-07-26 11:25:21
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-07-26 12:30:21
 */

import * as React from "react";
import { FixedSizeList, ListChildComponentProps } from "react-window";
import { Popper } from "@mui/base/Popper";
import AutocompleteListbox from "@mui/joy/AutocompleteListbox";
import AutocompleteOption from "@mui/joy/AutocompleteOption";

export interface IVirtualProps {
  props: Omit<React.HTMLAttributes<HTMLLIElement>, "color">;
  options: any;
  style: React.CSSProperties;
  renderOption: React.ReactNode;
}

type IListBox = {
  anchorEl: any;
  open: boolean;
  modifiers: any[];
  item_size: number;
  renderRow: React.ComponentType<ListChildComponentProps>;
} & React.HTMLAttributes<HTMLElement>;

const OuterElementContext = React.createContext({});
interface OutoorListBoxChildProps {
  ref: React.Ref<HTMLDivElement>;
}

const OutoorListBoxChild = ({ ref, ...props }: OutoorListBoxChildProps) => {
  const outerProps = React.useContext(OuterElementContext);
  return (
    <AutocompleteListbox
      {...props}
      {...outerProps}
      component="div"
      ref={ref}
      sx={{
        "& ul": {
          padding: 0,
          margin: 0,
          flexShrink: 0,
        },
        "--ListItem-paddingX": "0.25rem",
        "--ListItemDecorator-size": "2rem",
        "--variant-plainHoverBg": "var(--Highlighter-Hover-Active-Background) !important",
        "& ul > li.MuiAutocompleteOption-root": {
          "&:nth-child(odd)": {
            backgroundColor: "transparent",
          },
          "&:nth-child(even)": {
            backgroundColor: "#ECFAFE",
          },
          "&:hover": {
            backgroundColor: "var(--variant-plainHoverBg) !important",
            fontWeight: 500
          },
        },
      }}
    />
  );
};

const OuterElementType = React.memo(OutoorListBoxChild);

const RenderRow = React.memo(
  ({ data, index, style }: ListChildComponentProps) => {
    const dataSet: IVirtualProps = data[index];
    const inlineStyle: React.CSSProperties = {
      ...style,
      fontSize: "var(--joy-fontSize-sm,13px)",

      ...dataSet.style,
    };

    return (
      <AutocompleteOption {...dataSet.props} style={inlineStyle}>
        {dataSet.renderOption}
      </AutocompleteOption>
    );
  }
);

const ListboxComponent = ({
  ref,
  children,
  anchorEl,
  open,
  modifiers,
  item_size = 30,
  ...other
}: IListBox & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  const itemData: Array<any> = [];
  (children as [
    Array<{ children: Array<React.ReactElement> | undefined }>
  ])[0].forEach((item) => {
    if (item) {
      itemData.push(item);
      itemData.push(...(item.children || []));
    }
  });

  const itemCount = itemData.length;

  return (
    <Popper
      ref={ref}
      className="patient-search-rf"
      anchorEl={anchorEl}
      open={open}
      modifiers={modifiers}
      disablePortal={false}
      style={{
        zIndex: 1300,
      }}
    >
      <OuterElementContext.Provider value={other}>
        <FixedSizeList
          itemData={itemData}
          height={item_size * 8}
          width="100%"
          outerElementType={OuterElementType}
          innerElementType="ul"
          itemSize={item_size}
          overscanCount={5}
          itemCount={itemCount}
        >
          {RenderRow}
        </FixedSizeList>
      </OuterElementContext.Provider>
    </Popper>
  );
};

export default React.memo(ListboxComponent);
ListboxComponent.displayName = "ListboxComponent";
OutoorListBoxChild.displayName = "OutoorListBoxChild";
RenderRow.displayName = "RenderRow";
