import { InternalServerError, MethodNotAllowedError } from "infra/erros.js";

function onNoMatchHandler(req, res) {
  const publicErrorObject = new MethodNotAllowedError();
  res.status(publicErrorObject.statusCode).json(publicErrorObject.toJSON());
}

function onErrorHandler(err, req, res) {
  const publicErrorObject = new InternalServerError({
    cause: err,
    statusCode: err.statusCode,
  });
  res.status(publicErrorObject.statusCode).json(publicErrorObject.toJSON());
}

const controller = {
  errorHandlers: {
    onNoMatch: onNoMatchHandler,
    onError: onErrorHandler,
  },
};

export default controller;
