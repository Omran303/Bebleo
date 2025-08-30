'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { BookOpenIcon, PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner h-8 w-8 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <BookOpenIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">Bebleo</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link href="/dashboard" className="text-primary-600 font-medium">
                Dashboard
              </Link>
              <Link href="/dashboard/books" className="text-gray-600 hover:text-gray-900">
                Books
              </Link>
              <Link href="/dashboard/notes" className="text-gray-600 hover:text-gray-900">
                Notes
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {user.email}
              </span>
              <button
                onClick={handleSignOut}
                className="btn btn-outline btn-sm"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back!
          </h1>
          <p className="text-gray-600">
            Continue your reading journey and capture new insights.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link href="/dashboard/books/new" className="card p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="bg-primary-100 p-3 rounded-lg">
                <PlusIcon className="h-6 w-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Add New Book</h3>
                <p className="text-gray-600">Start tracking a new book</p>
              </div>
            </div>
          </Link>

          <Link href="/dashboard/books" className="card p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="bg-success-100 p-3 rounded-lg">
                <BookOpenIcon className="h-6 w-6 text-success-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">My Books</h3>
                <p className="text-gray-600">View your book collection</p>
              </div>
            </div>
          </Link>

          <Link href="/dashboard/search" className="card p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className="bg-warning-100 p-3 rounded-lg">
                <MagnifyingGlassIcon className="h-6 w-6 text-warning-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Search</h3>
                <p className="text-gray-600">Find books and notes</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">0</div>
              <div className="text-sm text-gray-600">Total Books</div>
            </div>
          </div>
          <div className="card p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-warning-600 mb-2">0</div>
              <div className="text-sm text-gray-600">Currently Reading</div>
            </div>
          </div>
          <div className="card p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-success-600 mb-2">0</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
          <div className="card p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-600 mb-2">0</div>
              <div className="text-sm text-gray-600">Total Notes</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Recent Activity</h2>
            <p className="card-description">Your latest books and notes</p>
          </div>
          <div className="card-content">
            <div className="text-center py-12">
              <BookOpenIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No books yet</h3>
              <p className="text-gray-600 mb-4">
                Start by adding your first book to begin tracking your reading journey.
              </p>
              <Link href="/dashboard/books/new" className="btn btn-primary">
                Add Your First Book
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
