import { renderHook, act } from '@testing-library/react';
import { useThemePreference } from '@/hooks/useThemePreference';

const STORAGE_KEY = 'theme-preference';

beforeEach(() => {
  localStorage.clear();
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })),
  });
});

describe('useThemePreference', () => {
  it('defaults to light theme when no stored value', () => {
    const { result } = renderHook(() => useThemePreference());
    expect(result.current.theme).toBe('light');
  });

  it('reads stored theme from localStorage', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');
    const { result } = renderHook(() => useThemePreference());
    expect(result.current.theme).toBe('dark');
  });

  it('toggleTheme switches light to dark', () => {
    const { result } = renderHook(() => useThemePreference());
    act(() => result.current.toggleTheme());
    expect(result.current.theme).toBe('dark');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
  });

  it('toggleTheme switches dark to light', () => {
    localStorage.setItem(STORAGE_KEY, 'dark');
    const { result } = renderHook(() => useThemePreference());
    act(() => result.current.toggleTheme());
    expect(result.current.theme).toBe('light');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('light');
  });

  it('setTheme updates the value directly', () => {
    const { result } = renderHook(() => useThemePreference());
    act(() => result.current.setTheme('dark'));
    expect(result.current.theme).toBe('dark');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('dark');
  });

  it('persists theme to localStorage on change', () => {
    const { result } = renderHook(() => useThemePreference());
    act(() => result.current.toggleTheme());
    act(() => result.current.toggleTheme());
    expect(localStorage.getItem(STORAGE_KEY)).toBe('light');
  });
});
