/** Only activate a keyboard-operable row when the row itself has focus. */
export function isRowEnter(event: {
  key: string;
  target: EventTarget;
  currentTarget: EventTarget;
}) {
  return event.key === "Enter" && event.target === event.currentTarget;
}
