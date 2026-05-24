export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path) {
  if (!path || path.startsWith("http")) return path;
  return `${basePath}${path}`;
}
