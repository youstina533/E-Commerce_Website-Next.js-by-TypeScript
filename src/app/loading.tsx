import { BounceLoader } from "react-spinners";
export default function Loading() {
  return (
    <div className="flex h-screen items-center justify-center">
      <BounceLoader color="#31d83c" size={120} speedMultiplier={0.95} />
    </div>
  );
}