exports.success = (statusCode, data = null, message = "") => {
    return {
        status: true,
        statusCode,
        data,
        message,
    };
};

exports.error = (statusCode, message = "", data = null) => {
    return {
        status: false,
        statusCode,
        data,
        message,
    };
};
