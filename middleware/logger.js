// Request Logger Middleware
// Logs each request with method, endpoint, and date/time
const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const endpoint = req.originalUrl;
    
    console.log(`[${timestamp}] ${method} ${endpoint}`);
    
    next();
};

module.exports = requestLogger;
