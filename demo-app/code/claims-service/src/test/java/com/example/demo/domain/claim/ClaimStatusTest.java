package com.example.demo.domain.claim;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class ClaimStatusTest {

    @Test
    void submittedClaimCanOnlyMoveToUnderReviewOrRejected() {
        assertThat(ClaimStatus.SUBMITTED.canTransitionTo(ClaimStatus.UNDER_REVIEW)).isTrue();
        assertThat(ClaimStatus.SUBMITTED.canTransitionTo(ClaimStatus.REJECTED)).isTrue();
        assertThat(ClaimStatus.SUBMITTED.canTransitionTo(ClaimStatus.APPROVED)).isFalse();
        assertThat(ClaimStatus.SUBMITTED.canTransitionTo(ClaimStatus.CLOSED)).isFalse();
    }

    @Test
    void underReviewClaimCannotCloseDirectly() {
        assertThat(ClaimStatus.UNDER_REVIEW.canTransitionTo(ClaimStatus.APPROVED)).isTrue();
        assertThat(ClaimStatus.UNDER_REVIEW.canTransitionTo(ClaimStatus.REJECTED)).isTrue();
        assertThat(ClaimStatus.UNDER_REVIEW.canTransitionTo(ClaimStatus.SUBMITTED)).isTrue();
        assertThat(ClaimStatus.UNDER_REVIEW.canTransitionTo(ClaimStatus.CLOSED)).isFalse();
    }

    @Test
    void approvedRejectedAndClosedClaimsFollowTerminalRules() {
        assertThat(ClaimStatus.APPROVED.canTransitionTo(ClaimStatus.CLOSED)).isTrue();
        assertThat(ClaimStatus.REJECTED.canTransitionTo(ClaimStatus.CLOSED)).isTrue();
        assertThat(ClaimStatus.CLOSED.canTransitionTo(ClaimStatus.SUBMITTED)).isFalse();
        assertThat(ClaimStatus.CLOSED.canTransitionTo(ClaimStatus.APPROVED)).isFalse();
    }
}
