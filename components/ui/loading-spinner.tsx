import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  text?: string;
}

export function LoadingSpinner({
  size = "md",
  className,
  text,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div className={cn("flex items-center justify-center", className)}>
      <Loader2
        className={cn("animate-spin text-google-blue", sizeClasses[size])}
      />
      {text && (
        <span className="ml-2 text-sm text-google-text-secondary">{text}</span>
      )}
    </div>
  );
}

interface LoadingPageProps {
  title?: string;
  description?: string;
  size?: "sm" | "md" | "lg";
}

export function LoadingPage({
  title = "Učitavanje...",
  description = "Molimo pričekajte trenutak",
  size = "lg",
}: LoadingPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center space-y-4">
        <LoadingSpinner size={size} className="mx-auto" />
        <div>
          <h2 className="text-lg font-medium text-google-text-primary">
            {title}
          </h2>
          <p className="text-sm text-google-text-secondary mt-1">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

interface LoadingCardProps {
  title?: string;
  lines?: number;
  className?: string;
}

export function LoadingCard({ title, lines = 3, className }: LoadingCardProps) {
  return (
    <div
      className={cn(
        "bg-white border border-google-border rounded-xl p-6",
        className,
      )}
    >
      {title && (
        <div className="h-6 bg-gray-200 rounded animate-pulse mb-4 w-1/3"></div>
      )}
      <div className="space-y-3">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-4 bg-gray-200 rounded animate-pulse",
              i === lines - 1 ? "w-3/4" : "w-full",
            )}
          ></div>
        ))}
      </div>
    </div>
  );
}

interface LoadingTableProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function LoadingTable({
  rows = 5,
  columns = 4,
  className,
}: LoadingTableProps) {
  return (
    <div
      className={cn(
        "bg-white border border-google-border rounded-xl overflow-hidden",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-google-border">
            <tr>
              {Array.from({ length: columns }).map((_, i) => (
                <th key={i} className="px-4 py-3">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-20"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-google-border">
            {Array.from({ length: rows }).map((_, rowIndex) => (
              <tr key={rowIndex}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <td key={colIndex} className="px-4 py-3">
                    <div
                      className={cn(
                        "h-4 bg-gray-200 rounded animate-pulse",
                        colIndex === 0
                          ? "w-24"
                          : colIndex === columns - 1
                            ? "w-16"
                            : "w-32",
                      )}
                    ></div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LoadingSpinner;
