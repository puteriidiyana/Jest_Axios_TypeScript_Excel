export function randomEmail(): string {
  const random = Math.floor(Math.random() * 10000);
  return `testuser${random}@example.com`;
}
