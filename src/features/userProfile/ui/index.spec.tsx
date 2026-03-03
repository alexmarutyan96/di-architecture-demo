import { render, screen } from "@testing-library/react";
import { UserProfileEntityDI } from "./index";
import {
  genTestPropsComponent,
  last,
} from "../../../util/test/checkPropsPropagate";
import { injectPropsToHook } from "../../../util/test/injectPropsToHook";
import { useUserProfileInterface, UserProfile } from "../model/types";
import { condsReplace, diSubstitute } from "../../../util/di/logic";
import { useUserProfileFeature } from "../model/index.feature";

describe("UserProfile Entity: UserProfileEntity", () => {
  const UserProfileEntityTest = injectPropsToHook<useUserProfileInterface>(
    (useUserProfile) =>
      diSubstitute(
        UserProfileEntityDI({
          useUserProfile: useUserProfileFeature,
          UserProfileLayout: () => <div>Mock Layout</div>,
        }),
        condsReplace(useUserProfileFeature, useUserProfile)
      )
  );

  it("should propagate user data to layout", () => {
    const testUser: UserProfile = {
      name: "Test User",
      email: "test@example.com",
      role: "Tester",
    };

    const { propsList, Component: MockLayout } = genTestPropsComponent<{
      user: UserProfile;
      isLoading: boolean;
    }>((props) => <div>{props.user.name}</div>);

    const UserProfileWithMock = UserProfileEntityDI({
      useUserProfile: () => ({
        user: testUser,
        isLoading: false,
      }),
      UserProfileLayout: MockLayout,
    });

    render(<UserProfileWithMock />);

    expect(last(propsList.current)?.user).toEqual(testUser);
  });

  it("should propagate loading state to layout", () => {
    const { propsList, Component: MockLayout } = genTestPropsComponent<any>(
      () => <div>Loading...</div>
    );

    const UserProfileWithMock = UserProfileEntityDI({
      useUserProfile: () => ({
        user: { name: "", email: "", role: "" },
        isLoading: true,
      }),
      UserProfileLayout: MockLayout,
    });

    render(<UserProfileWithMock />);

    expect(last(propsList.current)?.isLoading).toBe(true);
  });

  it("should call the hook on render", () => {
    const mockHook = jest.fn().mockReturnValue({
      user: { name: "", email: "", role: "" },
      isLoading: false,
    });

    const UserProfileEntityMock = UserProfileEntityDI({
      useUserProfile: mockHook,
      UserProfileLayout: () => <div>Test</div>,
    });

    render(<UserProfileEntityMock />);
    expect(mockHook).toHaveBeenCalled();
  });
});
