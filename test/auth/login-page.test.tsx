import LoginPage from "@/app/login/page";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("Login Page", () => {
  it("renders login form", () => {
    render(<LoginPage />);

    expect(screen.getByRole("heading", { name: /task/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Password/i)).toBeInTheDocument();
  });

  it("shows validation errors", async () => {
    render(<LoginPage />);
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText(/email/i), "yuna@gmail.com");
    await user.type(screen.getByPlaceholderText(/password/i), "12345678");

    expect(await screen.findByText(/Email is incorrect/i)).toBeInTheDocument();
    expect(
      await screen.findByText(/Password is incorrect/i),
    ).toBeInTheDocument();
  });

  it("fills demo credentials", () => {
    render(<LoginPage />);

    fireEvent.click(screen.getByText(/Use Demo Account/i));

    expect(screen.getByDisplayValue("demo@taskflow.com")).toBeInTheDocument();
    expect(screen.getByDisplayValue("123456")).toBeInTheDocument();
  });
});
