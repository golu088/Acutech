import * as React from "react";
import {
  List,
  ListItem,
  Checkbox,
  Button,
  Input,
  IconButton,
  Box,
  Typography,
} from "@mui/joy";
import { DndProvider, useDrag, useDrop, DropTargetMonitor } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import DeleteForeverRoundedIcon from "@mui/icons-material/DeleteForeverRounded";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { useQuery } from "@tanstack/react-query";
import { ISegmentTabs } from "./hcs_ot_process_day_section";


interface ChecklistItem {
  text: string;
  completed: boolean;
  checklist_master_id?: number | null;
  ot_use_check_list_id?: number;
  sequence_no?: number;
  checked_list_master_id?: number;
}
interface IChecklistMaster {
  checklist_master_id: number;
  checklist_label: string;
  checklist_code: string;
  category_code: string;
  status: boolean;
  ot_use_check_list_id?: number;
  is_pre_checklist:boolean;
  is_wip_checklist:boolean;
  is_post_checklist:boolean;
}

interface DraggableItemProps {
  item: ChecklistItem;
  index: number;
  moveItem: (fromIndex: number, toIndex: number) => void;
  toggleItem: (index: number) => void;
  removeItem: (index: number) => void;
}

const ItemType = "CHECKLIST_ITEM";

const DraggableItem: React.FC<DraggableItemProps> = ({
  item,
  index,
  moveItem,
  toggleItem,
  removeItem,
}) => {
  const dragRef = React.useRef<HTMLDivElement>(null);
  const dropRef = React.useRef<HTMLDivElement>(null);

  const [, connectDrag] = useDrag({
    type: ItemType,
    item: { index },
  });

  const [, connectDrop] = useDrop({
    accept: ItemType,
    hover: (draggedItem: { index: number }, monitor: DropTargetMonitor) => {
      if (draggedItem.index !== index) {
        moveItem(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  React.useEffect(() => {
    if (dragRef.current && dropRef.current) {
      connectDrag(dragRef.current);
      connectDrop(dropRef.current);
    }
  }, [connectDrag, connectDrop]);

  return (
    <Box
      ref={dropRef}
      sx={{
        display: "flex",
        alignItems: "center",
        padding: "4px",

        borderRadius: "4px",
        marginBottom: "4px",
        //backgroundColor: "#fff",

        transition: "background-color 0.3s",
        "&:hover": {
          //boxShadow: "1px 1px 1px rgba(171, 168, 168, 0.51)", // Subtle hover shadow
          color: "rgba(105, 101, 101, 0.98)",
          ".remove-button": {
            display: "inline-block",
          },
        },

        // "&:hover": {
        //   backgroundColor: "#f5f5f5",
        //   ".remove-button": {
        //     display: "inline-block",
        //   },
        // },
      }}
      className="checklist-item"
    >
      <Box
        ref={dragRef}
        style={{ display: "flex", alignItems: "center", flexGrow: 1 }}
      >
        <Checkbox
          checked={item.completed}
          onChange={() => toggleItem(index)}
          size="sm"
          style={{ marginRight: "8px" }}
        />
        <Typography
          sx={{
            flexGrow: 1,
            marginLeft: "8px",
            borderRadius: "7px",
            fontSize: "12px",
          }}
        >
          {item.text}
        </Typography>
      </Box>
      <IconButton
        variant="outlined"
        //className="remove-button"
        // sx={{ display: "none" }}
        onClick={() => removeItem(index)}
      >
        <DeleteForeverRoundedIcon />
      </IconButton>
    </Box>
  );
};
export type Iprops = {
  NOTELIST: ChecklistItem[];
  columnRules?: ISegmentTabs;
};
const defaultValue = {};
const Hcs_ot_process_day_during_ot_notes_segment = React.forwardRef(
  (props: Iprops, ref) => {
    const [items, setItems] = React.useState<ChecklistItem[]>([]);
    const [newItem, setNewItem] = React.useState<string>("");
    const inputRef = React.useRef<HTMLInputElement>(null);
    console.log("items", items);
    const formMethods = useForm({
      defaultValues: defaultValue,
    });
    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      formState: { isValid: fromIsValid },
    } = formMethods;

    const { data: checkList } = useQuery({
      queryKey: ["OT_CHECKLIST"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetCommonValueEP("OT_CHECKLIST", true);
      },
    });
    console.log("checkList", checkList);

    // React.useEffect(() => {
    //   const checkListMaster = checkList?.data?.map(
    //     (item: IChecklistMaster) => ({
    //       text: item.checklist_label,
    //       completed: false,
    //       checklist_master_id: item?.checklist_master_id,
    //     })
    //   );

    //   if (checkListMaster) {
    //     setItems(checkListMaster);
    //   }
    // }, [checkList?.data, props?.NOTELIST]);

    React.useEffect(() => {
      if (!checkList?.data) return;
      debugger;

      // Create initial checklist from master data
      let checkListMaster = checkList?.data?.filter((item: IChecklistMaster) => item?.is_wip_checklist === true)?.map((item: IChecklistMaster) => {
        const matched = props?.NOTELIST?.find(
          (note: ChecklistItem) =>
            note.checked_list_master_id === item.checklist_master_id
        );

        return {
          text: item.checklist_label,
          completed: !!matched, // true if found in NOTELIST
          checklist_master_id: item.checklist_master_id,
          ot_use_check_list_id: matched?.ot_use_check_list_id,
        };
      });

      const extraNotes = props?.NOTELIST?.filter((note: ChecklistItem) => {
        // Keep only notes with null checklist_master_id
        return note.checked_list_master_id === null;
      })?.map((note: ChecklistItem) => ({
        text: note.text,
        completed: true,
        ot_use_check_list_id: note.ot_use_check_list_id,
        checklist_master_id: note.checked_list_master_id,
      }));

      if (extraNotes?.length) {
        checkListMaster = [...checkListMaster, ...extraNotes];
      }

      setItems(checkListMaster);
    }, [checkList?.data, props?.NOTELIST]);

    const addItem = () => {
      if (newItem.trim()) {
        setItems([
          ...items,
          { text: newItem, completed: false, checklist_master_id: null },
        ]);
        setNewItem("");
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        addItem();
      }
    };

    const handleBlur = () => {
      addItem();
    };

    React.useEffect(() => {
      const inputElement = inputRef.current;
      if (inputElement) {
        inputElement.addEventListener("blur", handleBlur);
      }
      return () => {
        if (inputElement) {
          inputElement.removeEventListener("blur", handleBlur);
        }
      };
    }, [newItem]);

    const toggleItem = (index: number) => {
      const updatedItems = items.map((item, i) =>
        i === index ? { ...item, completed: !item.completed } : item
      );
      setItems(updatedItems);
    };

    const removeItem = (index: number) => {
      setItems(items.filter((_, i) => i !== index));
    };

    const moveItem = (fromIndex: number, toIndex: number) => {
      const updatedItems = Array.from(items);
      const [movedItem] = updatedItems.splice(fromIndex, 1);
      updatedItems.splice(toIndex, 0, movedItem);
      setItems(updatedItems);
    };
    React.useImperativeHandle(ref, () => ({
      getData: async () => {
        var param = null;
        //const checkItems = items.filter((item) => item.completed);
        await handleSubmit(
          (param1) => {
            param = {
              ...param1,
              notes: items,
            };
          },
          (param: any) => {
            toast.error(param[Object.keys(param)[0]].message);
          }
        )();
        //}
        return param;
      },
    }));
    return (
      <DndProvider backend={HTML5Backend}>
        <div>
          <style>
            {`
            .checklist-item:hover {
              background-color: #f5f5f5;
            }
          `}
          </style>
          <List>
            {items.map((item, index) => (
              <DraggableItem
                key={index}
                index={index}
                item={item}
                moveItem={moveItem}
                toggleItem={toggleItem}
                removeItem={removeItem}
              />
            ))}
            {/* {props?.columnRules?.columns?.txt_check_list?.column_visibility && (
              <ListItem
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px",
                  border: "1px solid #e0e0e0",
                  borderRadius: "4px",
                  marginBottom: "8px",
                  backgroundColor: "#fff",
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                  transition: "background-color 0.3s",
                }}
                className="checklist-item"
              >
                <Input
                  ref={inputRef}
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add new item"
                  fullWidth
                  style={{ marginRight: "8px" }}
                />
                <Button variant="outlined" onClick={addItem}>
                  Add
                </Button>
              </ListItem>
            )} */}
          </List>
        </div>
      </DndProvider>
    );
  }
);

export default React.memo(Hcs_ot_process_day_during_ot_notes_segment);

Hcs_ot_process_day_during_ot_notes_segment.displayName =
  "Hcs_ot_process_day_during_ot_notes_segment";
