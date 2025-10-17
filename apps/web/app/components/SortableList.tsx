import { useEffect, useState } from "react";
import clsx from "clsx";
import { DndContext, closestCenter, useSensors, MouseSensor, useSensor, TouchSensor } from "@dnd-kit/core";
import { arrayMove, SortableContext, useSortable } from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { CSS } from "@dnd-kit/utilities";
import { useNonce } from "~/hooks/useNonce";

export interface SortableItemProps {
    className?: string;
    itemClass?: string;
    item: { id: string; component: React.ReactNode };
}

export const SortableItem = ({ item, className, itemClass }: SortableItemProps) => {
    const nonce = useNonce();
    const { isDragging, setActivatorNodeRef, attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: item.id,
    });
    return (
        <div
            ref={setNodeRef}
            className={clsx(" relative", className, isDragging ? "z-50" : "z-0")}
            nonce={nonce}
            style={{
                touchAction: "none",
                transform: CSS.Transform.toString(transform),
                transition,
            }}
        >
            <div
                ref={setActivatorNodeRef}
                className={clsx("mdi mdi-drag", itemClass)}
                nonce={nonce}
                style={{
                    cursor: isDragging ? "grabbing" : "grab",
                }}
                {...attributes}
                {...listeners}
            >
                {item.component}
            </div>
        </div>
    );
};

export interface SortableListProps {
    items: { id: string; component: React.ReactNode }[];
    onChange: (items: { id: string; component: React.ReactNode }[]) => void;
    className?: string;
}

export const SortableList = ({ className = "", items: _items, onChange }: SortableListProps) => {
    const [items, setItems] = useState(_items);

    useEffect(() => {
        setItems(_items);
    }, [_items]);

    const handleChange = (newItems: { id: string; component: React.ReactNode }[]) => {
        setItems(newItems);
        onChange(newItems);
    };

    const mouseSensor = useSensor(MouseSensor, {
        // Require the mouse to move by 10 pixels before activating
        activationConstraint: {
            distance: 10,
        },
    });

    const touchSensor = useSensor(TouchSensor, {
        activationConstraint: {
            distance: 10,
        },
    });

    const sensors = useSensors(mouseSensor, touchSensor);

    return (
        <div className={className}>
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                modifiers={[restrictToVerticalAxis]}
                onDragEnd={(event) => {
                    const { active, over } = event;
                    if (over == null || active.id === over.id) {
                        return;
                    }
                    const oldIndex = items.findIndex((item) => item.id === active.id);
                    const newIndex = items.findIndex((item) => item.id === over.id);
                    const newItems = arrayMove(items, oldIndex, newIndex);
                    handleChange(newItems);
                }}
            >
                <SortableContext items={items}>
                    {items.map((item) => (
                        <SortableItem key={item.id} item={item} />
                    ))}
                </SortableContext>
            </DndContext>
        </div>
    );
};
