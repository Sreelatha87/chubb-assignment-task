package com.example.demo.domain.claim;

import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class ClaimTest {
    private final UUID claimId = UUID.randomUUID();
    private final UUID userId = UUID.randomUUID();

    @Test
    void createsSubmittedClaimAndRecordsSubmittedEvent() {
        Claim claim = validClaim(LocalDate.now(), "123 Main Street", "Water damage from a burst pipe",
                new BigDecimal("5000"));

        assertThat(claim.getStatus()).isEqualTo(ClaimStatus.SUBMITTED);
        assertThat(claim.getClaimAmount()).isEqualByComparingTo("5000");
        assertThat(claim.getDomainEvents()).hasSize(1);
    }

    @Test
    void rejectsFutureIncidentDate() {
        assertThatThrownBy(() -> validClaim(LocalDate.now().plusDays(1),
                "123 Main Street", "Water damage from a burst pipe", new BigDecimal("500")))
                .isInstanceOf(InvalidClaimException.class)
                .hasMessageContaining("future");
    }

    @Test
    void enforcesDescriptionLength() {
        assertThatThrownBy(() -> validClaim(LocalDate.now(), "123 Main Street",
                "too short", new BigDecimal("500")))
                .isInstanceOf(InvalidClaimException.class)
                .hasMessageContaining("Description");
    }

    @Test
    void enforcesLocationLength() {
        assertThatThrownBy(() -> validClaim(LocalDate.now(), "123",
                "Water damage from a burst pipe", new BigDecimal("500")))
                .isInstanceOf(InvalidClaimException.class)
                .hasMessageContaining("location");
    }

    @Test
    void enforcesClaimAmountBoundaries() {
        assertThatThrownBy(() -> validClaim(LocalDate.now(), "123 Main Street",
                "Water damage from a burst pipe", BigDecimal.ZERO))
                .isInstanceOf(InvalidClaimException.class);

        assertThatThrownBy(() -> validClaim(LocalDate.now(), "123 Main Street",
                "Water damage from a burst pipe", new BigDecimal("1000000.01")))
                .isInstanceOf(InvalidClaimException.class);
    }

    @Test
    void statusUpdateUsesDomainTransitionRuleAndRecordsEvent() {
        Claim claim = validClaim(LocalDate.now(), "123 Main Street",
                "Water damage from a burst pipe", new BigDecimal("500"));
        claim.clearEvents();

        claim.updateStatus(ClaimStatus.UNDER_REVIEW);

        assertThat(claim.getStatus()).isEqualTo(ClaimStatus.UNDER_REVIEW);
        assertThat(claim.getDomainEvents()).hasSize(1);
    }

    @Test
    void rejectsInvalidStatusTransition() {
        Claim claim = validClaim(LocalDate.now(), "123 Main Street",
                "Water damage from a burst pipe", new BigDecimal("500"));
        claim.clearEvents();

        assertThatThrownBy(() -> claim.updateStatus(ClaimStatus.APPROVED))
                .isInstanceOf(InvalidStatusTransitionException.class)
                .hasMessageContaining("SUBMITTED")
                .hasMessageContaining("APPROVED");
    }

    private Claim validClaim(LocalDate date, String location, String description, BigDecimal amount) {
        return new Claim(claimId, userId, date, location, description, amount);
    }
}
