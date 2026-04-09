declare module 'next/navigation' {
    // Minimal typing for useSearchParams used in hooks
    export function useSearchParams(): URLSearchParams;

    // Minimal typing for notFound and redirect helpers
    export function notFound(): never;
    export function redirect(url: string | URL, status?: number): never;
}
