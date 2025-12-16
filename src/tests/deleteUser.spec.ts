import { api } from "../client/apiClient";

describe("DELETE /users", () => {
  it("should delete a user successfully", async () => {
    const res = await api.delete("/users/1");

    expect(res.status).toBe(200);
  });
});
