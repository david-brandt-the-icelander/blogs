// PickupSchedule: which slots exist and how full they are. Fictional example code.
import { SlotFullError } from "./orders.js";

export const SLOT_CAPACITY = 8;
export const CUTOFF_HOUR = 20;

export class PickupSchedule {
  constructor(db) { this.db = db; }
  async reserve(slot) { /* inside a transaction: throw SlotFullError when SLOT_CAPACITY orders hold the slot */ }
  async release(slot) { /* give the place back */ }
  isOpen(day, now) { /* false after CUTOFF_HOUR on the evening before */ }
}
