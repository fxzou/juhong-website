export const ADMIN_BASE_PATH = "/juhong-ops";

export function adminPath(path = "") {
  if (!path) return ADMIN_BASE_PATH;

  return `${ADMIN_BASE_PATH}/${path.replace(/^\/+/, "")}`;
}
