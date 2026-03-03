import { render, screen } from "@testing-library/react";
import { UserProfileLayout } from "./UserProfileLayout";

describe("UserProfile Layout Component", () => {
  const mockUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Developer",
  };

  it("should display loading state when isLoading is true", () => {
    render(<UserProfileLayout user={mockUser} isLoading={true} />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("should display user name when loaded", () => {
    render(<UserProfileLayout user={mockUser} isLoading={false} />);
    expect(screen.getByText("John Doe")).toBeInTheDocument();
  });

  it("should display user email when loaded", () => {
    render(<UserProfileLayout user={mockUser} isLoading={false} />);
    expect(screen.getByText("john.doe@example.com")).toBeInTheDocument();
  });

  it("should display user role when loaded", () => {
    render(<UserProfileLayout user={mockUser} isLoading={false} />);
    expect(screen.getByText("Developer")).toBeInTheDocument();
  });

  it("should display title correctly", () => {
    render(<UserProfileLayout user={mockUser} isLoading={false} />);
    expect(screen.getByText("User Profile Entity")).toBeInTheDocument();
  });

  it("should not display user data when loading", () => {
    render(<UserProfileLayout user={mockUser} isLoading={true} />);
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  });
});
