import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';
import { describe, it, expect, vi } from 'vitest';
import { ReactNode } from 'react';

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

// Mock Next.js router/link
vi.mock('next/link', () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string; [key: string]: unknown }) => {
    return <a href={href} {...props}>{children}</a>;
  },
}));

// Mock Next.js navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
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

// Mock usePathname
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

// Mock CartIcon
vi.mock('../CartIcon', () => ({
  CartIcon: () => <div data-testid="cart-icon">Cart Icon</div>,
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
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
    // Initially not rendered
    expect(screen.queryAllByTestId('dynamic-component')).toHaveLength(0);

    // Click hamburger menu
    const hamburgerBtn = screen.getByLabelText('Open menu');
    fireEvent.click(hamburgerBtn);

    // After click, MobileMenu should be rendered and open
    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents).toHaveLength(1);
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'true');
  });

  it('opens search overlay on search click', () => {
    render(<Navbar />);
    // Initially not rendered
    expect(screen.queryAllByTestId('dynamic-component')).toHaveLength(0);

    // Click search icon
    const searchBtn = screen.getByLabelText('Search');
    fireEvent.click(searchBtn);

    // After click, SearchOverlay should be rendered and open
    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents).toHaveLength(1);
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'true');
  });
});
