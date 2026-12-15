import MyAccountCard from "../_components/MyAccountCard/MyAccountCard";

export default function ProfileLayout({ children } : {children: React.ReactNode}) {
  return (
    <div className="min-h-screen bg-[#f9fafb] px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 lg:flex-row">
        <MyAccountCard />
        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
