import React from "react";
import { toast as sonnerToast, Toaster as SonnerToaster } from "sonner";
import { AlertCircle, CheckCircle, Info, X, AlertTriangle } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

interface ToastProps {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

const toastVariants = {
  success: {
    icon: CheckCircle,
    iconClass: "text-google-green",
    bgClass: "bg-google-green/10 border-google-green/20",
    titleClass: "text-google-green-900",
    descriptionClass: "text-google-green-700",
  },
  error: {
    icon: AlertCircle,
    iconClass: "text-google-red",
    bgClass: "bg-google-red/10 border-google-red/20",
    titleClass: "text-google-red-900",
    descriptionClass: "text-google-red-700",
  },
  warning: {
    icon: AlertTriangle,
    iconClass: "text-google-yellow",
    bgClass: "bg-google-yellow/10 border-google-yellow/20",
    titleClass: "text-google-yellow-900",
    descriptionClass: "text-google-yellow-700",
  },
  info: {
    icon: Info,
    iconClass: "text-google-blue",
    bgClass: "bg-google-blue/10 border-google-blue/20",
    titleClass: "text-google-blue-900",
    descriptionClass: "text-google-blue-700",
  },
};

function ToastContent({
  type,
  title,
  description,
  action,
  onDismiss,
}: {
  type: keyof typeof toastVariants;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss: () => void;
}) {
  const variant = toastVariants[type];
  const Icon = variant.icon;

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 p-4 rounded-lg border shadow-lg",
        "min-w-[320px] max-w-md",
        variant.bgClass,
        "animate-in slide-in-from-right-2 fade-in-0 duration-300",
      )}
    >
      <Icon className={cn("w-5 h-5 flex-shrink-0 mt-0.5", variant.iconClass)} />

      <div className="flex-1 min-w-0">
        {title && (
          <h4 className={cn("text-sm font-medium mb-1", variant.titleClass)}>
            {title}
          </h4>
        )}
        {description && (
          <p className={cn("text-sm", variant.descriptionClass)}>
            {description}
          </p>
        )}
        {action && (
          <Button
            variant="ghost"
            size="sm"
            onClick={action.onClick}
            className={cn(
              "mt-2 h-auto p-0 text-xs font-medium underline",
              variant.titleClass,
            )}
          >
            {action.label}
          </Button>
        )}
      </div>

      <button
        onClick={onDismiss}
        className={cn(
          "flex-shrink-0 p-1 rounded-md transition-colors",
          "hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-current focus:ring-offset-2",
          variant.iconClass,
        )}
      >
        <X className="w-4 h-4" />
        <span className="sr-only">Zatvori</span>
      </button>
    </div>
  );
}

// Enhanced toast functions
export const toast = {
  success: (title: string, description?: string, options?: ToastProps) => {
    return sonnerToast.custom(
      (t) => (
        <ToastContent
          type="success"
          title={title}
          description={description}
          onDismiss={() => sonnerToast.dismiss(t)}
        />
      ),
      {
        duration: options?.duration || 4000,
        ...options,
      },
    );
  },

  error: (title: string, description?: string, options?: ToastProps) => {
    return sonnerToast.custom(
      (t) => (
        <ToastContent
          type="error"
          title={title}
          description={description}
          onDismiss={() => sonnerToast.dismiss(t)}
        />
      ),
      {
        duration: options?.duration || 6000,
        ...options,
      },
    );
  },

  warning: (title: string, description?: string, options?: ToastProps) => {
    return sonnerToast.custom(
      (t) => (
        <ToastContent
          type="warning"
          title={title}
          description={description}
          onDismiss={() => sonnerToast.dismiss(t)}
        />
      ),
      {
        duration: options?.duration || 5000,
        ...options,
      },
    );
  },

  info: (title: string, description?: string, options?: ToastProps) => {
    return sonnerToast.custom(
      (t) => (
        <ToastContent
          type="info"
          title={title}
          description={description}
          onDismiss={() => sonnerToast.dismiss(t)}
        />
      ),
      {
        duration: options?.duration || 4000,
        ...options,
      },
    );
  },

  // Custom toast with action
  withAction: (
    type: keyof typeof toastVariants,
    title: string,
    description: string,
    action: {
      label: string;
      onClick: () => void;
    },
    options?: ToastProps,
  ) => {
    return sonnerToast.custom(
      (t) => (
        <ToastContent
          type={type}
          title={title}
          description={description}
          action={action}
          onDismiss={() => sonnerToast.dismiss(t)}
        />
      ),
      {
        duration: options?.duration || 8000,
        ...options,
      },
    );
  },
};

// Loading toast
export const loadingToast = (title: string, description?: string) => {
  return sonnerToast.custom(
    (t) => (
      <div
        className={cn(
          "flex items-center gap-3 p-4 rounded-lg border shadow-lg",
          "min-w-[320px] max-w-md bg-google-blue/10 border-google-blue/20",
          "animate-in slide-in-from-right-2 fade-in-0 duration-300",
        )}
      >
        <div className="w-5 h-5 border-2 border-google-blue border-t-transparent rounded-full animate-spin" />
        <div className="flex-1">
          <h4 className="text-sm font-medium text-google-blue-900 mb-1">
            {title}
          </h4>
          {description && (
            <p className="text-sm text-google-blue-700">{description}</p>
          )}
        </div>
      </div>
    ),
    {
      duration: Infinity, // Loading toasts don't auto-dismiss
    },
  );
};

// Progress toast
export const progressToast = (
  title: string,
  progress: number,
  total: number,
) => {
  const percentage = Math.round((progress / total) * 100);

  return sonnerToast.custom(
    (t) => (
      <div
        className={cn(
          "flex items-center gap-3 p-4 rounded-lg border shadow-lg",
          "min-w-[320px] max-w-md bg-google-blue/10 border-google-blue/20",
          "animate-in slide-in-from-right-2 fade-in-0 duration-300",
        )}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-google-blue-900 truncate">
              {title}
            </h4>
            <span className="text-sm text-google-blue-700 ml-2">
              {percentage}%
            </span>
          </div>
          <div className="w-full bg-google-blue/20 rounded-full h-2">
            <div
              className="bg-google-blue h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-xs text-google-blue-700 mt-1">
            {progress} od {total} završeno
          </p>
        </div>
      </div>
    ),
    {
      duration: percentage === 100 ? 2000 : Infinity,
      id: `progress-${title}`, // Use consistent ID for updates
    },
  );
};

// Enhanced Toaster component
export function EnhancedToaster() {
  return (
    <SonnerToaster
      position="top-right"
      expand={false}
      richColors
      closeButton
      toastOptions={{
        style: {
          background: "transparent",
          border: "none",
          padding: 0,
          margin: 0,
          boxShadow: "none",
        },
      }}
    />
  );
}

export default EnhancedToaster;
