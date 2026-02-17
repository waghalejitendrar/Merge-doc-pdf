import { render, screen } from '@testing-library/react';
import Home from '@/app/admin/page';

describe('Admin Home Page', () => {
  it('renders the heading', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Admin Home Page');
  });

  it('renders the description text', () => {
    render(<Home />);
    expect(screen.getByText('This is the admin page.')).toBeInTheDocument();
  });
});
