export const uniqueEmail = (prefix = "test"): string => {
  const timestamp = Date.now();
  return `${prefix}.${timestamp}@example.com`;
};
