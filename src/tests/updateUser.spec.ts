import { api } from "../client/apiClient";

describe("PUT /users", () => {
  it("should update a user successfully", async () => {
    const payload = { name: "neo", email: "neo@zion.com" };

    const res = await api.put("/users/1", payload);

    expect(res.status).toBe(200);
    expect(res.data).toHaveProperty("name", "neo");
    expect(res.data).toHaveProperty("email", "neo@zion.com");
  });
});
