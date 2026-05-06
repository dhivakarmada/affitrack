export class ApiResponse {
    constructor(
        public success: boolean,
        public message: string,
        public data: any = null
    ) { }

    static success(data: any, message: string = "Success") {
        return new ApiResponse(true, message, data);
    }

    static error(message: string) {
        return {
            success: false,
            error: message
        };
    }
}
