// Fictional example tests.
import { PickupSchedule, SLOT_CAPACITY } from "./pickup.js";

test("a slot is never oversold", async () => {
  const schedule = new PickupSchedule(fakeDb());
  const results = await Promise.allSettled(Array.from({ length: SLOT_CAPACITY + 3 }, () => schedule.reserve("sat-0900")));
  expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(SLOT_CAPACITY);
});
