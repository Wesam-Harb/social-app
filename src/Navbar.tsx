import { Menu, MenuItem, ListItemIcon, Divider } from "@mui/material";
import { Logout, Person } from "@mui/icons-material";
import Avatar from "./avatar";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { Link } from "react-router";
interface NavbarProps {
  user: { name: string; image: string } | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openList = Boolean(anchorEl);

  return (
    <nav className="p-2 flex justify-between backdrop-blur-md bg-transparent items-center border-b-2 dark:border-border-color shadow-md sticky text-secondary-text top-0 left-0 w-full z-1000">
      <div className="flex gap-4 items-center">
        <h1 className="text-2xl max-sm:text-sm  text-main-text font-bold m-0">
          Social App
        </h1>
        <Link
          to="/"
          className="dark:text-[#98A4B3] dark:hover:text-white max-sm:text-sm hover:text-gray-800 no-underline"
        >
          Home
        </Link>
      </div>
      <div className="flex items-center relative">
        <ThemeToggle />
        {user && (
          <>
            <div
              onClick={(e) => setAnchorEl(e.currentTarget)}
              className="cursor-pointer rounded-full mr-4"
            >
              <Avatar src={user?.image} name={user?.name || "User"} />
            </div>
            <span className="font-semibold mr-4 max-sm:text-sm">
              {user.name}
            </span>
          </>
        )}

        <Menu
          anchorEl={anchorEl}
          open={openList}
          onClose={() => setAnchorEl(null)}
          sx={{
            "& .MuiPaper-root": {
              background: "var(--menu-bg)",
              color: "var(--secondary-text)",
            },
          }}
        >
          <Link to="/profile" className="no-underline">
            <MenuItem onClick={() => setAnchorEl(null)}>
              <ListItemIcon>
                <Person
                  fontSize="small"
                  sx={{ color: "var(--secondary-text)" }}
                />
              </ListItemIcon>
              Profile
            </MenuItem>
          </Link>
          <Divider />
          <MenuItem onClick={onLogout}>
            <ListItemIcon>
              <Logout fontSize="small" sx={{ color: "red" }} />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>
      </div>
    </nav>
  );
}
