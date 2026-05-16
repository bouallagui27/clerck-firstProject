import Navbar from './components/navbar'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex flex-col justify-center items-center min-h-screen gap-4">
        <h1 className="text-4xl font-bold">مرحباً 👋</h1>
        <p className="text-gray-500">سجل دخول للوصول للـ Dashboard</p>
      </main>
    </>
  )
}