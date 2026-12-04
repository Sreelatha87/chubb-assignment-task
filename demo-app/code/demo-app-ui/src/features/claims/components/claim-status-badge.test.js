import { createElement } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ClaimStatusBadge } from './claim-status-badge';

describe('ClaimStatusBadge', () => {
  it('shows the user-facing status label', () => {
    render(createElement(ClaimStatusBadge, { status: 'UNDER_REVIEW' }));
    expect(screen.getByRole('status', { name: 'Claim status: Under Review' }))
      .toHaveTextContent('Under Review');
  });

  it('shows Unknown instead of crashing for an unsupported status', () => {
    render(createElement(ClaimStatusBadge, { status: 'UNKNOWN' }));
    expect(screen.getByRole('status', { name: 'Claim status: Unknown' }))
      .toHaveTextContent('Unknown');
  });
});
