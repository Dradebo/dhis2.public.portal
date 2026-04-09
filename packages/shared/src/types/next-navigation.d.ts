declare module 'next/navigation' {
    // Minimal typing for useSearchParams used in shared hooks
    export function useSearchParams(): URLSearchParams;

    // next/navigation also exposes helpers like notFound and redirect which
    // are used in route handlers. Provide minimal typings.
    export function notFound(): never;
    export function redirect(url: string | URL, status?: number): never;
}

