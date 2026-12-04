import { allServices } from "@/data/services";

/** Case studies list services by id (or plain text); show the service's title when it is an id. */
export function serviceLabel(value: string) {
  return allServices.find((s) => s.id === value)?.title ?? value;
}
