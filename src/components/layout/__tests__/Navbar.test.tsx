import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';
import { describe, it, expect, vi } from 'vitest';
import { ReactNode } from 'react';

// Mock Next.js router/link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string; [key: string]: unknown }) => {
    return <a href={href} {...props}>{children}</a>;
  },
}));

// Mock dynamic imports
vi.mock('next/dynamic', () => ({
  default: () => {
    return (props: { isOpen?: boolean; onClose?: () => void; [key: string]: unknown }) => {
      const { isOpen, onClose, ...domProps } = props;
      return (
        <div
          data-testid="dynamic-component"
          data-is-open={isOpen ? 'true' : 'false'}
          onClick={onClose}
          {...domProps}
        >
          Dynamic Component
        </div>
      );
    };
  },
}));

// Mock CartIcon
vi.mock('../CartIcon', () => ({
  CartIcon: () => <div data-testid="cart-icon">Cart Icon</div>,
}));

describe('Navbar Component', () => {
  it('renders logo', () => {
    render(<Navbar />);
    expect(screen.getByText('Ceylon')).toBeInTheDocument();
    expect(screen.getByText('Weaves')).toBeInTheDocument();
  });

  it('renders desktop navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText('Shop')).toBeInTheDocument();
    expect(screen.getByText('Our Craft')).toBeInTheDocument();
    expect(screen.getByText('Journal')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('opens mobile menu on hamburger click', () => {
    render(<Navbar />);
    const dynamicComponents = screen.getAllByTestId('dynamic-component');

    // Initially closed
    expect(dynamicComponents[0]).toHaveAttribute('data-is-open', 'false');
    expect(dynamicComponents[1]).toHaveAttribute('data-is-open', 'false');

    // Click hamburger menu
    const hamburgerBtn = screen.getByLabelText('Open menu');
    fireEvent.click(hamburgerBtn);

    // After click, MobileMenu should be open
    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'true');
    expect(updatedComponents[1]).toHaveAttribute('data-is-open', 'false');
  });

  it('opens search overlay on search click', () => {
    render(<Navbar />);
    const dynamicComponents = screen.getAllByTestId('dynamic-component');

    // Initially closed
    expect(dynamicComponents[0]).toHaveAttribute('data-is-open', 'false');
    expect(dynamicComponents[1]).toHaveAttribute('data-is-open', 'false');

    // Click search icon
    const searchBtn = screen.getByLabelText('Search');
    fireEvent.click(searchBtn);

    // After click, SearchOverlay should be open
    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'false');
    expect(updatedComponents[1]).toHaveAttribute('data-is-open', 'true');
  });
});
