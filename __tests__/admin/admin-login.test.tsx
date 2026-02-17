import { render, screen } from '@testing-library/react';
import AdminLoginPage from '@/app/admin/login';

describe('Admin Login Page', () => {
  it('renders the heading', () => {
    render(<AdminLoginPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Admin Login Page');
  });

  it('renders the credential prompt', () => {
    render(<AdminLoginPage />);
    expect(screen.getByText('Please enter your credentials to log in.')).toBeInTheDocument();
  });
});
