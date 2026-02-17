import { render, screen } from '@testing-library/react';
import ProductDetails from '@/app/shopping/product-details';

const mockProducts = [
  { id: 1, title: 'Test Product One' },
  { id: 2, title: 'Test Product Two' },
  { id: 3, title: 'Test Product Three' },
];

describe('ProductDetails', () => {
  it('renders the heading', () => {
    render(<ProductDetails products={mockProducts} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Product Details Page');
  });

  it('renders a list of product titles', () => {
    render(<ProductDetails products={mockProducts} />);
    expect(screen.getByText('Test Product One')).toBeInTheDocument();
    expect(screen.getByText('Test Product Two')).toBeInTheDocument();
    expect(screen.getByText('Test Product Three')).toBeInTheDocument();
  });

  it('renders the correct number of list items', () => {
    render(<ProductDetails products={mockProducts} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(3);
  });
});
