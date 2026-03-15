//MUI Components
import CommentIcon from "@mui/icons-material/Comment";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { Menu, MenuItem, ListItemIcon, Divider } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

//React
import { useState } from "react";
import { PostData } from "./types/postType";

import Avatar from "./avatar";
import { Link } from "react-router";

interface PostProps {
  post: PostData;
  onEditClick: () => void; // The prop from Main
  onDelete: () => void; // New prop for delete action
}

export default function Post({ post, onEditClick, onDelete }: PostProps) {
  //menu
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openList = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget); // Set the clicked image as the anchor
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [isBroken, setIsBroken] = useState(false);
  const src = post.image;

  function getAspectRatio(img: any) {
    img = new Image();
    img.src = src;
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    return width === 1 && height === 1;
  }

  return (
    <div className="mt-4 p-4 max-sm:p-0 max-sm:w-[90%] max-sm:pb-4 border-border-color bg-post-bg z-0 rounded-lg shadow-md lg:w-2/3 sm:w-5/6 mx-auto hover:shadow-[0_0_10px_rgba(0,59,117,0.6)] hover:border-main-text text-secondary-text transition duration-300">
      <div className="post-card">
        <div className="flex items-center gap-2 max-sm:pt-4 max-sm:px-4">
          <Link
            to={`/profile/${post.author.id}`}
            className="flex items-center gap-2"
          >
            <Avatar
              src={post.author.profile_image}
              name={post.author.name}
              size="w-8 h-8"
            />
            <h2 dir="auto">{post.author.name}</h2>
          </Link>
          <span className="ml-auto text-sm">{post.created_at}</span>
          {post.author.id === Number(window.localStorage.getItem("id")) ? (
            <span className="ml-4" onClick={handleClick}>
              <MoreVertIcon className="cursor-pointer hover:bg-gray-300 dark:hover:bg-[#1D2126] rounded-full" />
            </span>
          ) : null}

          {/* user post menu (edit or delete) */}
          <Menu
            anchorEl={anchorEl}
            open={openList}
            onClose={handleClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            sx={{
              "& .MuiPaper-root": {
                background: "var(--menu-bg)",
                color: "var(--secondary-text)",
              },
            }}
          >
            <MenuItem
              onClick={() => {
                onEditClick();
                handleClose();
              }}
            >
              <ListItemIcon>
                <Edit fontSize="small" sx={{ color: "var(--main-text)" }} />
              </ListItemIcon>
              Edit post
            </MenuItem>

            <Divider />

            <MenuItem
              onClick={() => {
                onDelete(); // Call the delete function from the hook
                handleClose();
              }}
              sx={{ color: "var(--secondary-text)" }}
            >
              <ListItemIcon>
                <Delete fontSize="small" sx={{ color: "red" }} />
              </ListItemIcon>
              Delete post
            </MenuItem>
          </Menu>
        </div>
        <Link to={`/post/${post.id}`}>
          <div>
            <div className="max-sm:px-4">
              <h3 dir="auto" className="my-2 w-fit font-bold text-md">
                {post.title}
              </h3>
              <p dir="auto" className="my-2 w-fit">
                {post.body}
              </p>
            </div>
            {post.image && !isBroken ? (
              <img
                src={src}
                alt={post.title}
                className={`${getAspectRatio(src) ? "" : "w-full"}  h-auto`}
                onError={() => setIsBroken(true)}
              />
            ) : null}
            <p className="text-main-text font-semibold mt-2">
              {post.comments_count} <CommentIcon />
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
