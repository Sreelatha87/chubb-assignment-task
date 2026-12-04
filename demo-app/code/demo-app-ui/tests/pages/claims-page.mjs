class ClaimsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'My Claims' });
    this.newClaimButton = page.getByRole('button', { name: 'Submit New Claim' });
    this.newClaimHeading = page.getByRole('heading', { name: 'Submit New Claim' });
  }

  async openNewClaimForm() {
    await this.newClaimButton.click();
  }
}

export { ClaimsPage };
