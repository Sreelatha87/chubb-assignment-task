const testUsers = {
  claimant: {
    email: process.env.E2E_CLAIMANT_EMAIL || 'claimant@demo.com',
    password: process.env.E2E_CLAIMANT_PASSWORD || 'Claimant123!',
  },
  admin: {
    email: process.env.E2E_ADMIN_EMAIL || 'admin@demo.com',
    password: process.env.E2E_ADMIN_PASSWORD || 'Admin123!',
  },
  invalid: {
    email: 'missing-user@example.com',
    password: 'InvalidPassword123!',
  },
};

export { testUsers };
