"use client";

import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
    message?: string;
}

export function LoadingSpinner({
    message = "Loading...",
}: LoadingSpinnerProps) {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-16">
            <Loader2 className="h-12 w-12 animate-spin text-gray-600" />
            <p className="text-lg text-gray-600 font-serif">{message}</p>
        </div>
    );
}
