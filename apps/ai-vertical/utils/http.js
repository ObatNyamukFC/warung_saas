export function asyncHandler(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

export function sendSuccess(res, data = null, meta = {}) {
  res.json({
    success: true,
    ...(data === null ? {} : { data }),
    ...meta
  });
}

export function sendError(res, statusCode, message, meta = {}) {
  res.status(statusCode).json({
    success: false,
    error: message,
    ...meta
  });
}
