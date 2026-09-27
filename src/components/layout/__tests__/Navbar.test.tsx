import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Navbar } from '../Navbar';
import { describe, it, expect, vi, beforeEach } from 'vitest';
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

// Mock dynamic imports
vi.mock('next/dynamic', () => ({
  default: () => {
    return (props: { isOpen?: boolean; onClose?: () => void; isAdmin?: boolean; [key: string]: unknown }) => {
      const { isOpen, onClose, isAdmin, ...domProps } = props;
      return (
        <div
          data-testid="dynamic-component"
          data-is-open={isOpen ? 'true' : 'false'}
          data-is-admin={isAdmin ? 'true' : 'false'}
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

let mockUser: unknown = null;

vi.mock('@/lib/supabase-browser', () => ({
  createClient: () => ({
    auth: {
      getUser: vi.fn().mockImplementation(() => Promise.resolve({ data: { user: mockUser } })),
      onAuthStateChange: vi.fn().mockReturnValue({
        data: { subscription: { unsubscribe: vi.fn() } },
      }),
    },
  }),
}));

describe('Navbar Component', () => {
  beforeEach(() => {
    mockUser = null;
  });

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
    expect(screen.queryAllByTestId('dynamic-component')).toHaveLength(0);

    const hamburgerBtn = screen.getByLabelText('Open menu');
    fireEvent.click(hamburgerBtn);

    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents).toHaveLength(1);
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'true');
  });

  it('opens search overlay on search click', () => {
    render(<Navbar />);
    expect(screen.queryAllByTestId('dynamic-component')).toHaveLength(0);

    const searchBtn = screen.getByLabelText('Search');
    fireEvent.click(searchBtn);

    const updatedComponents = screen.getAllByTestId('dynamic-component');
    expect(updatedComponents).toHaveLength(1);
    expect(updatedComponents[0]).toHaveAttribute('data-is-open', 'true');
  });

  it('does not render Admin Dashboard button when user is not an admin', async () => {
    mockUser = { id: 'cust1', app_metadata: {}, user_metadata: {} };
    render(<Navbar />);
    expect(screen.queryByLabelText('Admin Dashboard')).not.toBeInTheDocument();
  });

  it('renders Admin Dashboard button linking to /admin when user is an admin', async () => {
    mockUser = {
      id: 'admin1',
      app_metadata: { is_admin: true },
      user_metadata: {},
    };
    render(<Navbar />);
    await waitFor(() => {
      const adminBtn = screen.getByLabelText('Admin Dashboard');
      expect(adminBtn).toBeInTheDocument();
      expect(adminBtn).toHaveAttribute('href', '/admin');
    });
  });
});
