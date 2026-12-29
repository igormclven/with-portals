export const PORTAL_TARGETS = {
  modal: "modal-root",
  toast: "toast-root",
  bubbling: "bubble-root",
} as const;

export type PortalTargetName = keyof typeof PORTAL_TARGETS;
