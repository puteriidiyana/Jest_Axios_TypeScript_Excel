import { api } from "../client/apiClient";

describe("POST /users", () => {
  it("should create a user successfully", async () => {
    const payload = { name: "faiz" };

    const res = await api.post("/users", payload);

    expect(res.status).toBe(201);
    expect(res.data).toHaveProperty("id");
    expect(res.data).toHaveProperty("name", "faiz");
  });
});
