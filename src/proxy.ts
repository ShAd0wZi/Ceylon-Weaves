import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { isUserAdmin } from '@/lib/auth-utils';

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isLoginRoute = pathname === '/login';
  const isAdminRoute = pathname.startsWith('/admin');
  const isAccountRoute = pathname.startsWith('/account');

  // If already logged in and visiting /login, redirect directly to dashboard or account
  if (isLoginRoute && user) {
    if (isUserAdmin(user)) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.redirect(new URL('/account', request.url));
  }

  if (isAdminRoute || isAccountRoute) {
    if (!user) {
      // Not logged in, redirect to login with redirect param
      const loginUrl = new URL('/login', request.url);

      // 🛡️ Sentinel: Secure Redirect Query Parameters
      // While pathname from nextUrl is safe (it's the internal app path), ensure we are explicitly
      // only appending safe relative paths to the redirect query parameter.
      const redirectPath = pathname.startsWith('/') && !pathname.startsWith('//') ? pathname : '/';

      if (isAdminRoute) {
        loginUrl.searchParams.set('redirect', redirectPath);
      }
      return NextResponse.redirect(loginUrl);
    }

    if (isAdminRoute) {
      const isAdmin = isUserAdmin(user);
      
      if (!isAdmin) {
        // Logged in but not an admin, redirect to home
        const homeUrl = new URL('/', request.url);
        return NextResponse.redirect(homeUrl);
      }
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/webhooks|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
