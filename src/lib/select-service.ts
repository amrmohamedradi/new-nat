// Lets any button on the page preset the inquiry form without coupling components:
// the form listens for these events.

export const SELECT_SERVICE_EVENT = "nat:select-service";
export const SELECT_START_EVENT = "nat:select-start";

// Anchor on the form panel itself, so buttons land on the fields rather than the section intro.
export const INQUIRY_ANCHOR = "inquiry";

export function selectService(serviceId: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: serviceId }));
}

/** "call" (discovery call) or "email" (reply by email first); see contact.ts startOptions. */
export function selectStart(option: string) {
  window.dispatchEvent(new CustomEvent<string>(SELECT_START_EVENT, { detail: option }));
}
