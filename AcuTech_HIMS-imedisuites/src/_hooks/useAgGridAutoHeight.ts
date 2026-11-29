//Use Only When Aggrid Height Can't Be Set.
import * as React from "react";
import { AgGridReact } from "ag-grid-react";

interface UseAgGridAutoHeightProps<T = any> {
  containerRef: React.RefObject<HTMLDivElement | null>;
  gridRef?: React.RefObject<AgGridReact<T> | null>;
  minHeight?: number;
  maxHeight?: number | string;
  extraHeight?: number;
}

export const useAgGridAutoHeight = <T,>({
  containerRef,
  minHeight = 100,
  maxHeight = 310,
  extraHeight = 20,
}: UseAgGridAutoHeightProps<T>) => {

  const updateAgGridContainerHeight = React.useCallback(() => {
    const resolvedMaxHeight =
      typeof maxHeight === "string"
        ? (parseFloat(maxHeight) / 100) * window.innerHeight
        : maxHeight;
    requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      const body = container.querySelector(
        ".ag-center-cols-container"
      ) as HTMLElement | null;

      if (!body) return;

      const headerHeight =
        (
          container.querySelector(".ag-header") as HTMLElement | null
        )?.getBoundingClientRect().height ?? 25;

      const bodyHeight = body.scrollHeight;

      container.style.height = `${Math.max(minHeight, Math.min(bodyHeight, resolvedMaxHeight)) +
        headerHeight +
        extraHeight
        }px`;
    });
  }, [containerRef, minHeight, maxHeight, extraHeight]);

  return { updateAgGridContainerHeight };
};