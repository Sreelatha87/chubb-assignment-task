import { describe, expect, it } from 'vitest';
import {
  getValidTransitions,
  STATUS_LABELS,
  VALID_TRANSITIONS,
} from './claim-status-transitions';

describe('claim status transitions', () => {
  it.each([
    ['SUBMITTED', ['UNDER_REVIEW', 'REJECTED']],
    ['UNDER_REVIEW', ['APPROVED', 'REJECTED', 'SUBMITTED']],
    ['APPROVED', ['CLOSED']],
    ['REJECTED', ['CLOSED']],
    ['CLOSED', []],
  ] as const)('offers only valid transitions from %s', (status, expected) => {
    expect(getValidTransitions(status)).toEqual(expected);
  });

  it('contains a readable label for every claim status', () => {
    expect(Object.keys(VALID_TRANSITIONS).sort()).toEqual(
      Object.keys(STATUS_LABELS).sort()
    );
  });

  it('does not infer transitions for an unknown status', () => {
    expect(getValidTransitions('UNKNOWN' as never)).toEqual([]);
  });
});
