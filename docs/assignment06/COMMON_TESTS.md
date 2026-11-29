# Assignment 06 — Common Test Suite

Both implementations must use identical inputs,
fictional room data, and availability rules.

Default current time: 08:00.

| ID | Room | Start | End | Expected result | React | Appsmith |
|---|---|---|---|---|---|---|
| T01 | 101 | 12:00 | 13:00 | Available | Pending | Pending |
| T02 | 101 | 10:30 | 11:30 | Overlapping booking | Pending | Pending |
| T03 | 103 | 12:00 | 13:00 | Room blocked | Pending | Pending |
| T04 | 101 | 12:00 | 12:00 | Invalid interval | Pending | Pending |
| T05 | 101 | 11:30 | 13:31 | Duration exceeds 120 min | Pending | Pending |
| T06 | 101 | 07:00 | 07:30 | Start before now | Pending | Pending |
| T07 | 101 | 11:00 | 12:00 | Available | Pending | Pending |
| T08 | 101 | 12:00 | 13:00 | Repeated checks, unchanged bookings | Pending | Pending |
| T09 | 101 | 12:00 | 14:00 | Available | Pending | Pending |
| T10 | 101 | 13:00 | 12:00 | Invalid interval | Pending | Pending |
| T11 | 101 | 10:75 | 13:00 | Validation error | Pending | Pending |
| T12 | 101 | empty | 13:00 | Validation error | Pending | Pending |

## Testing Rules

- Use the same room data in both implementations.
- Execute T08 three times and verify that bookings remain unchanged.
- Record actual observed results after execution.
- Compare actual results against expected results.
- Mark each test as Pass, Fail, or Not Tested.
- Simulated results must not be counted as passed tests.
- If a UI prevents malformed input, document the prevention
  and verify the underlying validation separately.
