import { api } from "../client/apiClient";

describe("GET /users", () => {
  it("should get a user by ID", async () => {
    const res = await api.get("/users/1");

    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("id", 1);
    expect(res.data).toHaveProperty("name");
  });

  it("should return 404 if user not found", async () => {
    const res = await api.get("/users/99999").catch((err) => err.response);

    expect(res.status).toBe(404);
  });
});
