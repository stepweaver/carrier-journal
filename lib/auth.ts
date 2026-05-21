export function verifyAdminPin(pin: string): boolean {
  const expected = process.env.ADMIN_PIN;
  if (!expected) {
    console.warn("ADMIN_PIN is not set; debrief access is blocked.");
    return false;
  }
  return pin === expected;
}
