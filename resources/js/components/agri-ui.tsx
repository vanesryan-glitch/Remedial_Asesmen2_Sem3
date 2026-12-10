export const fieldClass =
    'border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 w-full rounded-md border px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50';

export function ErrorText({ message }: { message?: string }) {
    return message ? (
        <p className="text-destructive mt-1 text-sm">{message}</p>
    ) : null;
}

export function Spinner() {
    return (
        <span className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
    );
}