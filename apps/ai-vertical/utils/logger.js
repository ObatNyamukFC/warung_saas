function write(level, scope, message, details) {
  const suffix = details ? ` ${JSON.stringify(details)}` : '';
  console[level](`[${scope}] ${message}${suffix}`);
}

export const logger = {
  info(scope, message, details) {
    write('log', scope, message, details);
  },

  warn(scope, message, details) {
    write('warn', scope, message, details);
  },

  error(scope, message, details) {
    write('error', scope, message, details);
  }
};
