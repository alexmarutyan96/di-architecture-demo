export interface UserProfile {
  name: string;
  email: string;
  role: string;
}

export interface useUserProfileInterface {
  (): {
    user: UserProfile;
    isLoading: boolean;
  };
}
