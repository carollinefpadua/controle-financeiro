function errorHandler(error, req, res, next) {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;
  const message = error.message || 'Erro interno do servidor';

  return res.status(status).json({ erro: message });
}

module.exports = errorHandler;
