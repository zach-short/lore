import { useMemo } from "react";

import { useAuth, useProfile } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";

import { useFriends } from "./use-friends";

import type { Member } from "@/lib/lore";
import type { Profile } from "@/lib/supabase";

export type CrewMembers = {
  members: Member[];
  pendingProfiles: Profile[];
  isPending: boolean;
};

export function useCrewMembers(payloadMembers: Member[]): CrewMembers {
  const { session } = useAuth();
  const profileQuery = useProfile();
  const friendsQuery = useFriends();

  return useMemo(() => {
    if (!isSupabaseConfigured || session === null) {
      return { members: payloadMembers, pendingProfiles: [], isPending: false };
    }
    const isPending = profileQuery.isPending || friendsQuery.isPending;
    if (isPending) {
      return { members: [], pendingProfiles: [], isPending: true };
    }
    const crewProfiles: Profile[] = [
      ...(profileQuery.data ? [profileQuery.data] : []),
      ...(friendsQuery.data?.friends ?? []),
    ];
    const crewUsernames = new Set(
      crewProfiles.map((p) => p.letterboxd_username.toLowerCase()),
    );
    const members = payloadMembers.filter((m) =>
      crewUsernames.has(m.username.toLowerCase()),
    );
    const scoredUsernames = new Set(members.map((m) => m.username.toLowerCase()));
    const pendingProfiles = crewProfiles.filter(
      (p) => !scoredUsernames.has(p.letterboxd_username.toLowerCase()),
    );
    return { members, pendingProfiles, isPending: false };
  }, [
    session,
    payloadMembers,
    profileQuery.isPending,
    profileQuery.data,
    friendsQuery.isPending,
    friendsQuery.data,
  ]);
}
