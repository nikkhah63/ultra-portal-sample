import type { ReactNode } from "react";
import { useForm, FormProvider } from "react-hook-form";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";

type FormProps = {
  children?: ReactNode;
  renderLoading?: ReactNode;
  className?: string;
  defaultValues?: Record<any, any>;
  isLoading?: boolean;
  submitLoading?: boolean;
  submitHide?: boolean;
  submitText?: string;
  submitDisable?: boolean;
  cancelText?: string;
  cancelHide?: boolean;
  typeMainButton?: "button" | "submit" | "reset";
  onSubmit?: (values?: Record<any, any>) => void;
  onCancel?: () => void;
};

export const Form = (props: FormProps) => {
  const {
    children,
    renderLoading,
    className,
    defaultValues,
    isLoading,
    submitLoading,
    submitDisable = false,
    submitText = "Create",
    submitHide = false,
    cancelText = "Cancel",
    cancelHide = false,
    typeMainButton = "submit",
    onSubmit,
    onCancel,
  } = props;

  const methods = useForm<any>({
    defaultValues,
  });

  const onFormSubmit = (values: Record<any, any> = {}) => {
    onSubmit?.(values);
  };

  const handleCancel = () => {
    onCancel?.();
  };

  if (isLoading) {
    if (renderLoading) return renderLoading;
    return (
      <div className="flex flex-col">
        <div className="w-full pt-10">
          <Skeleton className="h-10" />
        </div>
        <div className="flex justify-end gap-4 pt-7">
          <Skeleton className="h-10 w-72" />
        </div>
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onFormSubmit)} className={className}>
        {children}
        <div className="w-full flex justify-end gap-4">
          {!cancelHide && (
            <Button
              loading={submitLoading}
              type="button"
              variant="outlined"
              onClick={handleCancel}
            >
              {cancelText}
            </Button>
          )}
          {!submitHide && (
            <Button
              type={typeMainButton}
              variant="contained"
              loading={submitLoading}
              disabled={submitDisable || submitLoading}
            >
              {submitText}
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
};
