const ICONS: Record<string, string> = {
  save: "save",
  edit: "edit",
  delete: "delete",
  add: "add",
  search: "search",
  filter: "filter_list",
  refresh: "refresh",
  download: "download",
  upload: "upload",
  print: "print",
  close: "close",
  menu: "menu",
  settings: "settings",
  user: "person",
  calendar: "calendar_today",
  dashboard: "dashboard",
  view: "visibility",
  more: "more_vert",
  check: "check",
  warning: "warning",
  error: "error"
};

export function akIconLigature(name: string | null | undefined): string {
  if (!name) return "";
  return ICONS[name] ?? name;
}
