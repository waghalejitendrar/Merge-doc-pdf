import { render, screen, fireEvent } from '@testing-library/react';
import UserLoginPage from '@/app/users/login';

// Mock the oauth module
jest.mock('@/lib/oauth', () => ({
  generateAuthorizationUrl: jest.fn(() => 'https://oauth.example.com/auth?test=1'),
}));

// Mock sessionStorage
const mockSetItem = jest.fn();
Object.defineProperty(window, 'sessionStorage', {
  value: {
    setItem: mockSetItem,
    getItem: jest.fn(),
    removeItem: jest.fn(),
  },
  writable: true,
});

describe('User Login Page', () => {
  beforeEach(() => {
    mockSetItem.mockClear();
    // Mock window.location using delete + reassign
    delete (window as any).location;
    (window as any).location = { href: '' };
  });

  it('renders the login heading', () => {
    render(<UserLoginPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('User Login');
  });

  it('renders the sign-in button', () => {
    render(<UserLoginPage />);
    expect(screen.getByRole('button')).toHaveTextContent('Sign in with OAuth Provider');
  });

  it('renders the OAuth description', () => {
    render(<UserLoginPage />);
    expect(screen.getByText('Please sign in with your OAuth provider')).toBeInTheDocument();
  });

  it('button click triggers OAuth flow', () => {
    render(<UserLoginPage />);
    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(mockSetItem).toHaveBeenCalledWith('oauth_state', expect.any(String));
  });

  it('does not display error initially', () => {
    render(<UserLoginPage />);
    expect(screen.queryByText('Authentication failed')).not.toBeInTheDocument();
  });
});
