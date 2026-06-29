import { render, screen } from "@testing-library/react";

import { ProfileCard } from "@/components/ProfileCard";

test("renders profile card with role and online status", () => {
  const profile = { _id: "1", name: "Jane Doe", email: "jane@example.com", title: "Engineer", role: "vip", isOnline: true, isPremium: false };
  render(<ProfileCard profile={profile} />);
  expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  expect(screen.getByText(/🟢 Online/i)).toBeInTheDocument();
});
