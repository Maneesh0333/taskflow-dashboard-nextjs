import { useAuthStore } from "@/store/useAuthStore";


describe("Auth Store", () => {
  beforeEach(() => {
    useAuthStore.setState({
      isAuthenticated: false,
      user: null,
    });
  });

  it("should login user", () => {
    const { login } = useAuthStore.getState();

    login({ email: "demo@taskflow.com", password: "123456" });

    const state = useAuthStore.getState();

    expect(state.isAuthenticated).toBe(true);
    expect(state.user?.email).toBe("demo@taskflow.com");
  });

  it("should logout user", () => {
    const { logout } = useAuthStore.getState();

    logout();

    const state = useAuthStore.getState();

    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBe(null);
  });
});