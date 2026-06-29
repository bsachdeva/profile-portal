"use client";
import { useEffect, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { ProfileCard } from "@/components/ProfileCard";
import type { Profile } from "@/types";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function ProfilesPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiUrl}/api/profiles`)
      .then((res) => res.json())
      .then((data) => setProfiles(data.profiles || []))
      .finally(() => setLoading(false));
  }, []);

  const visible = profiles.filter((profile) => profile.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main>
      <NavBar />
      <div className="container">
        <h1>User Profiles</h1>
        <input className="input" aria-label="Search profiles" placeholder="Search by name" value={search} onChange={(event) => setSearch(event.target.value)} />
        {loading ? <p>Loading profiles...</p> : null}
        <div className="grid" style={{ marginTop: "1.5rem" }}>
          {visible.map((profile) => (
            <ProfileCard key={profile._id} profile={profile} />
          ))}
        </div>
      </div>
    </main>
  );
}
