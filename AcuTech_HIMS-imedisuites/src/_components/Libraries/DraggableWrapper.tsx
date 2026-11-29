//@ts-nocheck
import * as React from "react";

import { useCallback, useState } from 'react';
import type { Identifier, XYCoord } from 'dnd-core';

import { useDrag, useDrop } from 'react-dnd';

//Added handlerName concept by Sandeep on 14 Feb 2024
const style = {
    width: '100%',
};
export interface Item {
    id: number;
    text: string;
}

export interface ContainerState {
    cards: Item[];
}

interface DragItem {
    index: number;
    id: string;
    type: string;

}
export interface IDragItemTypes {
    CARD: string
}
export const ItemTypes: IItemTypes = {
    CARD: 'card',
};

export interface DraggeableWrapperProps {
    id?: any

    index: number
    moveCard: (dragIndex: number, hoverIndex: number, handlerName: string) => void
    handlerName?: string
    itemType: string,
    children: React.ReactNode
}

export const DraggableWrapper: React.FC<DraggeableWrapperProps> = ({ id, handlerName, index, moveCard, itemType, children }) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const [{ handlerId }, drop] = useDrop<
        DragItem,
        void,
        { handlerId: Identifier | null; }
    >({
        accept: itemType,
        collect(monitor) {
            return {
                handlerId: monitor.getHandlerId(),
            };
        },
        hover(item: DragItem, monitor) {
            if (!ref.current) {
                return;
            }
            const dragIndex = item.index;
            const hoverIndex = index;

            // Don't replace items with themselves
            if (dragIndex === hoverIndex) {
                return;
            }

            // Determine rectangle on screen
            const hoverBoundingRect = ref.current?.getBoundingClientRect();

            // Get vertical middle
            const hoverMiddleY =
                (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

            // Determine mouse position
            const clientOffset = monitor.getClientOffset();

            // Get pixels to the top
            const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

            // Only perform the move when the mouse has crossed half of the items height
            // When dragging downwards, only move when the cursor is below 50%
            // When dragging upwards, only move when the cursor is above 50%

            // Dragging downwards
            if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
                return;
            }

            // Dragging upwards
            if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
                return;
            }

            // Time to actually perform the action
            moveCard(dragIndex, hoverIndex, item.handlerName);

            // Note: we're mutating the monitor item here!
            // Generally it's better to avoid mutations,
            // but it's good here for the sake of performance
            // to avoid expensive index searches.
            item.index = hoverIndex;
        },
    });

    const [{ isDragging }, drag] = useDrag({
        type: itemType,
        item: () => {
            return { id, index, handlerName };
        },
        collect: (monitor: any) => ({
            isDragging: monitor.isDragging(),
        }),
    });

    const opacity = isDragging ? 0.4 : 1;
    drag(drop(ref));
    return (
        <div ref={ref} style={{ ...style, opacity }} data-handler-id={handlerId}>
            {children}
        </div>
    );
};