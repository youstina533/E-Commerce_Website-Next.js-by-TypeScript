import WebsiteFeatures  from '@/app/_components/WebsiteFeatures/WebsiteFeatures';
import LoginForm from '@/app/_components/LoginForm/LoginForm';
import LoginWelcome from '@/app/_components/LoginWelcome/LoginWelcome';

export default function page() {
  return (
    <>
      <main className="min-h-screen bg-white flex items-center justify-center py-6  w-[95%]">

        <div className="w-full gap-7 grid grid-cols-1 md:grid-cols-2 items-center">

          <LoginWelcome />

          <LoginForm />

        </div>
      </main>
      <WebsiteFeatures/>
    </>
  )
}
