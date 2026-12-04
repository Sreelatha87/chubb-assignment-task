import { describe, expect, it } from 'vitest';
import { claimSubmissionSchema, step1Schema, step2Schema } from './claim-schemas';

const today = new Date();

describe('claim submission validation', () => {
  it('accepts boundary values', () => {
    expect(step1Schema.safeParse({
      incidentDate: today,
      incidentLocation: '123 Main Street',
      claimAmount: 1000000,
    }).success).toBe(true);
  });

  it('rejects a future incident date', () => {
    const future = new Date(today);
    future.setDate(future.getDate() + 1);

    expect(step1Schema.safeParse({
      incidentDate: future,
      incidentLocation: '123 Main Street',
      claimAmount: 500,
    }).success).toBe(false);
  });

  it.each([0, -1, 1000000.01])('rejects invalid amount %s', (claimAmount) => {
    expect(step1Schema.safeParse({
      incidentDate: today,
      incidentLocation: '123 Main Street',
      claimAmount,
    }).success).toBe(false);
  });

  it('rejects short location and short description', () => {
    expect(step1Schema.safeParse({
      incidentDate: today,
      incidentLocation: '123',
      claimAmount: 500,
    }).success).toBe(false);
    expect(step2Schema.safeParse({ description: 'too short' }).success).toBe(false);
  });

  it('requires all fields for the complete claim', () => {
    expect(claimSubmissionSchema.safeParse({
      incidentDate: today,
      incidentLocation: '123 Main Street',
      claimAmount: 500,
      description: 'Water damage from a burst pipe',
    }).success).toBe(true);
  });
});
