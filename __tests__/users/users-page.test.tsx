import { render, screen } from '@testing-library/react';
import Home from '@/app/users/page';

// Mock next/link to render a simple anchor tag
jest.mock('next/link', () => {
  return ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  );
});

describe('Users Page', () => {
  it('renders the Admin Home link', () => {
    render(<Home />);
    const link = screen.getByText('Admin Home');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/admin');
  });

  it('renders the User Home link', () => {
    render(<Home />);
    const link = screen.getByText('User Home');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/users');
  });

  it('renders the Shopping Home link', () => {
    render(<Home />);
    const link = screen.getByText('Shopping Home');
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/shopping');
  });
});
