import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ClaimStatusBadge } from './claim-status-badge';

describe('ClaimStatusBadge', () => {
  it('shows the user-facing status label', () => {
    render(<ClaimStatusBadge status="UNDER_REVIEW" />);
    expect(screen.getByRole('status', { name: 'Claim status: Under Review' }))
      .toHaveTextContent('Under Review');
  });

  it('shows Unknown instead of crashing for an unsupported status', () => {
    render(<ClaimStatusBadge status={'UNKNOWN' as never} />);
    expect(screen.getByRole('status', { name: 'Claim status: Unknown' }))
      .toHaveTextContent('Unknown');
  });
});
