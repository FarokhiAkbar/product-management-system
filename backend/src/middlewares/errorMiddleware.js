const { sendError } = require('../utils/responseHandler');

const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error(`[Error] ${err.message}`, err.stack);
  } else {
    console.error(`[Error] ${err.message}`);
  }
  
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const errors = err.errors.map(e => e.message).join(', ');
    return sendError(res, 400, `Validation Error: ${errors}`);
  }
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return sendError(res, 400, 'Malformed JSON payload');
  }

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Internal Server Error';
  
  return sendError(res, statusCode, message);
};

module.exports = errorHandler;
