declare module 'next/navigation' {
    // Minimal typing for useSearchParams used in shared hooks and portal
    export function useSearchParams(): URLSearchParams;

    // Minimal typing for notFound and redirect helpers used in route handlers
    export function notFound(): never;
    export function redirect(url: string | URL, status?: number): never;
}
