class ApiResponse{
    constructor(statusCode, message="Operation successful", data){
        this.statusCode = statusCode
        this.message = message
        this.data = data
        this.success = statusCode >= 200 && statusCode < 300    
    }
}