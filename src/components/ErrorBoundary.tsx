import React, { useState, useEffect, ReactNode } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "../../components/ui/button";

interface Props {
  children?: ReactNode;
}

export default function ErrorBoundary({ children }: Props) {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      setHasError(true);
      setError(event.error);
    };

    window.addEventListener("error", errorHandler);
    return () => window.removeEventListener("error", errorHandler);
  }, []);

  if (hasError) {
    let errorMessage = "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.";
    
    try {
      if (error?.message) {
        const parsed = JSON.parse(error.message);
        if (parsed.error) {
          errorMessage = `خطأ في قاعدة البيانات: ${parsed.error}`;
        }
      }
    } catch (e) {
      // Not a JSON error
    }

    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center" dir="rtl">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertTriangle className="h-10 w-10" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-slate-900 dark:text-slate-100">عذراً، حدث خطأ ما</h2>
        <p className="mb-8 max-w-md text-muted-foreground">
          {errorMessage}
        </p>
        <Button 
          onClick={() => window.location.reload()}
          className="bg-emerald-600 hover:bg-emerald-700"
        >
          <RefreshCcw className="ml-2 h-4 w-4" />
          إعادة تحميل الصفحة
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}

