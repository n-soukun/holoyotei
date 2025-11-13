export const ErrorStatusCode = [400, 401, 403, 404, 405, 500] as const;
export type ErrorStatusCode = (typeof ErrorStatusCode)[number];

export const ErrorResponses: {
    [key in ErrorStatusCode]: {
        status: "error";
        message: string;
    };
} = {
    400: {
        status: "error",
        message: "Bad Request",
    },
    401: {
        status: "error",
        message: "Unauthorized",
    },
    403: {
        status: "error",
        message: "Forbidden",
    },
    404: {
        status: "error",
        message: "Not Found",
    },
    405: {
        status: "error",
        message: "Method Not Allowed",
    },
    500: {
        status: "error",
        message: "Internal Server Error",
    },
};

export const createErrorResponse = (status: ErrorStatusCode) => {
    return Response.json(ErrorResponses[status], { status });
};
