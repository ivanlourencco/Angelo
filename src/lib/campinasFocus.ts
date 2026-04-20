export const CAMPINAS_FOCUS_EVENT = 'campinas-focus';

export function dispatchCampinasFocus() {
  window.dispatchEvent(new CustomEvent(CAMPINAS_FOCUS_EVENT));
}
