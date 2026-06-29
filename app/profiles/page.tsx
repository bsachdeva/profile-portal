import dynamic from "next/dynamic";

const ProfilesPage = dynamic(() => import("@/components/ProfilesPage"), { ssr: false });

export default function ProfilesRoute() {
  return <ProfilesPage />;
}
