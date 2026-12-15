import ProfileInformation from "../_components/ProfileInformation/ProfileInformation";
import ChangePassword from "../_components/ChangePassword/ChangePassword";

export default function page() {
  return (
    <main className="min-h-screen bg-gray-50 p-5 md:p-8">

      <div>
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-gray-900">
            Account Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Update your profile information and change your password
          </p>
        </div>

        <div className="space-y-5">
          <ProfileInformation />
          <ChangePassword />
        </div>
      </div>

    </main>
  );
}
