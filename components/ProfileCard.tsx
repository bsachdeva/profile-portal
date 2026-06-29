"use client";
import type { Profile } from "@/types";

export function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <article className="card">
      <h3>{profile.name}</h3>
      <p>{profile.title}</p>
      <p>{profile.email}</p>
      <p>{profile.role}</p>
      <p>{profile.isOnline ? "🟢 Online" : "⚪ Offline"}</p>
      <p>{profile.isPremium ? "⭐ Premium member" : "Standard member"}</p>
    </article>
  );
}
