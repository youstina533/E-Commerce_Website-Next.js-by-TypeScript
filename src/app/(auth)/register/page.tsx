import WelcomeText from "../../_components/WelcomeText/WelcomeText";
import RegisterForm from "../../_components/RegsiterForm/RegisterForm";
import WebsiteFeatures from "../../_components/WebsiteFeatures/WebsiteFeatures"

export default function page() {
  return (
    <>
      <main className="min-h-screen bg-white flex py-3 px-3 w-[90%] mx-auto">
        <div className=" w-full grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <WelcomeText />
          <RegisterForm />
        </div>
    </main>
    <WebsiteFeatures/>
    </>
  )
}
