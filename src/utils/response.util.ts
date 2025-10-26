export interface BaseResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: any;
    metadata?: {
        timestamp: string;
        path?: string;
    };
}

export class ResponseUtil {
    static success<T>(data: T, message: string = 'Operation successful'): BaseResponse<T> {
        return {
            success: true,
            message,
            data,
            metadata: {
                timestamp: new Date().toISOString()
            }
        };
    }

    static error(message: string = 'Operation failed', error?: any): BaseResponse {
        return {
            success: false,
            message,
            error,
            metadata: {
                timestamp: new Date().toISOString()
            }
        };
    }
}
