import { render, screen } from '@testing-library/react';
import AdminDashboard from '@/app/admin/dashboard';

describe('Admin Dashboard', () => {
  it('renders the heading', () => {
    render(<AdminDashboard />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Admin Login Page');
  });

  it('renders the credential prompt', () => {
    render(<AdminDashboard />);
    expect(screen.getByText('Please enter your credentials to log in.')).toBeInTheDocument();
  });
});
