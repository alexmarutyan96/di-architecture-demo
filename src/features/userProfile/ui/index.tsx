import React from 'react';
import { di } from '../../../util/di/logic';
import { useUserProfileInterface, UserProfile } from '../model/types';

interface UserProfileLayoutProps {
  user: UserProfile;
  isLoading: boolean;
}

export const UserProfileEntityDI = di(({
  useUserProfile,
  UserProfileLayout
}: {
  useUserProfile: useUserProfileInterface;
  UserProfileLayout: React.FC<UserProfileLayoutProps>;
}) =>
  function UserProfileEntity() {
    const { user, isLoading } = useUserProfile();

    return (
      <UserProfileLayout
        user={user}
        isLoading={isLoading}
      />
    );
  }
);
