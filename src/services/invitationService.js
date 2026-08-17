import { initialInvitations } from "../data/invitations";
import { STORAGE_KEYS } from "../utils/constants";

export function getInvitations() {
  const saved = localStorage.getItem(STORAGE_KEYS.INVITATIONS);

  if (saved) return JSON.parse(saved);

  localStorage.setItem(
    STORAGE_KEYS.INVITATIONS,
    JSON.stringify(initialInvitations),
  );

  return initialInvitations;
}

export async function inviteMember(member) {
  const current = getInvitations();

  const invitation = {
    id: Date.now(),
    name: member.name.trim(),
    email: member.email.trim(),
    status: "Pending",
  };

  const updated = [...current, invitation];
  localStorage.setItem(STORAGE_KEYS.INVITATIONS, JSON.stringify(updated));

  return invitation;
}
