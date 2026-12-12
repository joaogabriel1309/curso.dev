import orchestrator from "test/orchestrator.js";

beforeAll(async () => {
  await orchestrator.waitForAllServices();
});

describe("POST /api/v1/status", () => {
  describe("Usuário anônimo", () => {
    test("deve retornar o erro 405 quando o método HTTP não é permitido", async () => {
      const res = await fetch("http://localhost:3000/api/v1/status", {
        method: "POST",
      });
      expect(res.status).toBe(405);

      const responseBody = await res.json();
      expect(responseBody).toEqual({
        name: "MethodNotAllowedError",
        message: "Method Not Allowed",
        statusCode: 405,
      });
    });
  });
});
