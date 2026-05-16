import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gray-900 text-white">
      <Link href="/" className="text-xl font-bold">
        MyApp
      </Link>

      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">
              Login
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black">
              Register
            </button>
          </SignUpButton>
        </SignedOut>

        <SignedIn>
          <Link href="/dashboard" className="hover:text-blue-400">
            Dashboard
          </Link>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  )
}