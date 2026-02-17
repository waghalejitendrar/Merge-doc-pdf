import { render, screen } from '@testing-library/react';

const mockProducts = [
  { id: 1, title: 'Fake Product A' },
  { id: 2, title: 'Fake Product B' },
];

// Mock fetch globally
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(mockProducts),
  })
) as jest.Mock;

// The shopping page is an async server component. We test it by calling it
// as an async function and rendering its output.
import Home from '@/app/shopping/page';

describe('Shopping Page', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('fetches products from FakeStore API and renders them', async () => {
    const jsx = await Home();
    render(jsx);

    expect(global.fetch).toHaveBeenCalledWith('https://fakestoreapi.com/products');
    expect(screen.getByText('shopping Page')).toBeInTheDocument();
    expect(screen.getByText('This is the shopping page.')).toBeInTheDocument();
    expect(screen.getByText('Fake Product A')).toBeInTheDocument();
    expect(screen.getByText('Fake Product B')).toBeInTheDocument();
  });
});
