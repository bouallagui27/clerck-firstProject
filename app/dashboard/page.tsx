import { auth, currentUser } from '@clerk/nextjs/server'
import Navbar from '../components/navbar'

export default async function Dashboard() {
  const { userId } = await auth()
  const user = await currentUser()

  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen gap-4">
        <h1 className="text-3xl font-bold">
          مرحباً {user?.firstName} 👋
        </h1>
        <p className="text-gray-500">
          User ID: {userId}
        </p>
        <div className="bg-green-100 text-green-800 px-6 py-3 rounded-lg">
          ✅ أنت داخل الـ Dashboard المحمي
        </div>
      </main>
    </>
  )
}