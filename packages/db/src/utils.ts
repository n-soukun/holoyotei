export function isKnownError(error: unknown): string | false {
    if (error instanceof Error && "code" in error && typeof error.code === "string") {
        return error.code;
    } else {
        return false;
    }
}

export function isNotFound(error: unknown): boolean {
    const result = isKnownError(error);
    if (result == "P2025") {
        return true;
    } else {
        return false;
    }
}
