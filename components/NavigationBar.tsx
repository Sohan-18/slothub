'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/providers/CustomAuthProvider';

export default function NavigationBar() {
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const userRole = user?.role || '';
  
  return (
    <header className="bg-primary-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">SlotHub</Link>
        <nav className="flex items-center space-x-4">
          <Link 
            href="/resources" 
            className={`px-4 py-2 hover:underline ${pathname === '/resources' ? 'font-bold' : ''}`}
          >
            Resources
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link 
                href="/dashboard"
                className={`px-4 py-2 hover:underline ${pathname.startsWith('/dashboard') ? 'font-bold' : ''}`}
              >
                Dashboard
              </Link>
              
              {userRole === 'ADMIN' && (
                <Link 
                  href="/dashboard/admin"
                  className={`px-4 py-2 hover:underline ${pathname.startsWith('/dashboard/admin') ? 'font-bold' : ''}`}
                >
                  Admin
                </Link>
              )}
              
              <button 
                onClick={() => {
                  logout();
                  window.location.href = '/';
                }}
                className="px-4 py-2 hover:underline"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                href="/auth/login"
                className={`px-4 py-2 hover:underline ${pathname === '/auth/login' ? 'font-bold' : ''}`}
              >
                Login
              </Link>
              <Link 
                href="/auth/register"
                className={`px-4 py-2 hover:underline ${pathname === '/auth/register' ? 'font-bold' : ''}`}
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
