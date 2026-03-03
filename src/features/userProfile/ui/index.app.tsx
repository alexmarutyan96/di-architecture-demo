import { UserProfileEntityDI } from "./index";
import { useUserProfileFeature } from "../model/index.feature";
import { UserProfileLayout } from "./UserProfileLayout";

export const UserProfileEntityApp = UserProfileEntityDI({
  useUserProfile: useUserProfileFeature,
  UserProfileLayout: UserProfileLayout,
});
