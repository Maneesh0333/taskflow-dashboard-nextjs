"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SelectDropDown } from "./selectDropDown";
import { Field, FieldLabel } from "./ui/field";
import { InputGroup, InputGroupInput } from "./ui/input-group";
import { DatePickerInput } from "./date-picker-input";
import { Label } from "./ui/label";
import { Task } from "@/store/useTaskStore";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

type Props = {
  trigger: React.ReactNode;
  title: string;
  onSubmit: (task: Task) => void;
  initialData?: Task;
};

type FormData = {
  title: string;
  description: string;
  status: "todo" | "in-progress" | "completed";
  dueDate: string;
};

const schema = yup.object({
  title: yup.string().required("Title is required").max(20, "Max 20 Character."),
  description: yup.string().required("Description is required").max(30, "Max 30 Character."),
  status: yup
    .mixed<"todo" | "in-progress" | "completed">()
    .oneOf(["todo", "in-progress", "completed"])
    .required(),
  dueDate: yup.string().required("Due date is required"),
});

export function TaskModal({ trigger, title, onSubmit, initialData }: Props) {
  const [open, setOpen] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      status: "todo",
      dueDate: "",
    },
  });

  useEffect(() => {
    if (initialData && open) {
      reset({
        title: initialData.title,
        description: initialData.description,
        status: initialData.status,
        dueDate: initialData.dueDate,
      });
    }
  }, [initialData, open, reset]);

  useEffect(() => {
    if (!open) {
      reset({
        title: "",
        description: "",
        status: "todo",
        dueDate: "",
      });
    }
  }, [open, reset]);

  const onFormSubmit = (data: FormData) => {
    onSubmit({
      id: initialData?.id || crypto.randomUUID(),
      ...data,
    });

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onFormSubmit)}
          className="flex flex-col gap-4 mt-4"
        >
          {/* TITLE */}
          <Field>
            <FieldLabel>Title *</FieldLabel>
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <InputGroup>
                  <InputGroupInput {...field} placeholder="Enter task title" />
                </InputGroup>
              )}
            />
            {errors.title && (
              <p className="text-red-500 text-xs">{errors.title.message}</p>
            )}
          </Field>

          {/* DESCRIPTION */}
          <Field>
            <FieldLabel>Description *</FieldLabel>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <InputGroup>
                  <InputGroupInput {...field} placeholder="Enter description" />
                </InputGroup>
              )}
            />
            {errors.description && (
              <p className="text-red-500 text-xs">
                {errors.description.message}
              </p>
            )}
          </Field>

          {/* STATUS */}
          <div>
            <Label className="mb-2 block">Status *</Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <SelectDropDown
                  value={field.value}
                  onChange={field.onChange}
                  items={[
                    { label: "To Do", value: "todo" },
                    { label: "In Progress", value: "in-progress" },
                    { label: "Completed", value: "completed" },
                  ]}
                />
              )}
            />
          </div>

          {/* DATE */}
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <DatePickerInput
                selectedDate={field.value}
                onSelect={field.onChange}
              />
            )}
          />
          {errors.dueDate && (
            <p className="text-red-500 text-xs">{errors.dueDate.message}</p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting || !isValid}
              className="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              {initialData ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
