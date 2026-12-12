import handler from "pages/api/v1/status/index.js";
import database from "infra/database.js";

jest.mock("infra/database.js", () => ({
  __esModule: true,
  default: { query: jest.fn() },
}));

function createMockResponse() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe("onErrorHandler de /api/v1/status", () => {
  test("deve retornar o erro 500 quando ocorre um erro interno", async () => {
    database.query.mockRejectedValue(
      new Error("Erro interno do banco de dados"),
    );

    const req = { method: "GET", url: "/api/v1/status" };
    const res = createMockResponse();

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      name: "InternalServerError",
      message: "Um erro interno não esperado aconteceu",
      action: "Entre em contado com o suport",
      status_code: 500,
    });
  });
});
