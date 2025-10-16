import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice.js";
const Header = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Customers", href: "/" },
  ];

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 min-w-full border-b shadow-md bg-background z-50 flex items-center justify-between px-4">
      <div className="flex h-16 items-center justify-between">
        <nav className="flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      {isAuthenticated ? (
        <div className="flex items-center space-x-6">
          <a href={`/register`} className="text-blue-600 hover:underline">
            {user?.email || "User"}
          </a>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Logout
          </button>
        </div>
      ) : (
        <nav className="flex items-center space-x-6">
          <a
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Login
          </a>
          <a
            href="/register"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Register
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
