class AdminPage {
  constructor(page) {
    this.page = page;
    this.dashboardHeading = page.getByRole('heading', { name: 'Admin Dashboard' });
    this.claimsHeading = page.getByRole('heading', { name: 'Claims Management' });
  }

  async openClaimsManagement() {
    await this.page.goto('/admin/claims');
  }
}

export { AdminPage };
