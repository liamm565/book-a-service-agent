/**
 * Booking picks one service and one open slot, then confirms that pair.
 */

export type Service = { id: string; name: string; minutes: number };
export type Slot = { id: string; label: string; open: boolean };

export type Confirmation = {
  ok: true;
  summary: string;
};

export type BookingError = {
  ok: false;
  reason: string;
};

export function confirm(
  services: Service[],
  slots: Slot[],
  serviceId: string,
  slotId: string
): Confirmation | BookingError {
  const service = services.find((item) => item.id === serviceId);
  const slot = slots.find((item) => item.id === slotId);
  if (!service) return { ok: false, reason: 'unknown_service' };
  if (!slot || !slot.open) return { ok: false, reason: 'slot_closed' };
  return { ok: true, summary: `${service.name} — ${slot.label} (${service.minutes} min)` };
}
