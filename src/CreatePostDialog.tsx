import { useState, useEffect } from "react";
import React from "react";
import blankImage from "./assets/White_Pixel_1x1.jpg"; // A tiny blank image for image delete
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Slide,
} from "@mui/material";

import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

import { TransitionProps } from "@mui/material/transitions";

import { PostData } from "./types/postType";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<any>;
  isLoading: boolean;
  postToEdit?: PostData | null;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function CreatePostDialog({
  open,
  onClose,
  onSubmit,
  isLoading,
  postToEdit,
}: Props) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("body", body);
    if (isEditMode) {
      formData.append("_method", "PUT");

      if (image instanceof File) {
        // Case A: New real image selected
        formData.append("image", image);
      } else if (!previewUrl) {
        // Case B: User clicked 'Remove'.
        // We create the dummy file ONLY for the request.
        try {
          const response = await fetch(blankImage);
          const blob = await response.blob();
          const dummyFile = new File([blob], "deleted.jpg", {
            type: "image/jpeg",
          });
          formData.append("image", dummyFile);
          // Note: We do NOT set 'image' state here,
          // so the UI doesn't try to show a preview.
        } catch (e) {
          console.error("Error creating dummy file", e);
        }
      }
    } else {
      if (image instanceof File) formData.append("image", image);
    }
    if (body.trim() === "") {
      setError("The body is required");
      return;
    }

    const result = await onSubmit(formData);

    if (result?.success) {
      // close on success
      setPreviewUrl(null);
      setImage(null);
      setError(null);
      onClose();
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  useEffect(() => {
    if (postToEdit && open) {
      setTitle(postToEdit.title ? postToEdit.title : "");
      setBody(postToEdit.body ? postToEdit.body : "");

      if (postToEdit.image) {
        setPreviewUrl(postToEdit.image);
      } else {
        setPreviewUrl(null); // Reset if no valid image exists
      }
    } else if (!postToEdit && open) {
      // Clear for "Create" mode
      setTitle("");
      setBody("");
      setImage(null);
      setPreviewUrl(null);
    }
  }, [postToEdit, open]);

  const isEditMode = Boolean(postToEdit);
  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        className: "rounded-2xl shadow-2xl", // Modern rounded corners
      }}
      sx={{
        "& .MuiPaper-root": {
          background: "rgb(var(--post-bg))",
        },
      }}
    >
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <DialogTitle
          sx={{ p: 0 }}
          className="text-xl font-bold dark:text-secondary-text text-gray-700"
        >
          {isEditMode ? "Edit Post" : "Create New Post"}
        </DialogTitle>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          ✕
        </button>
      </div>

      <DialogContent className="space-y-6 pt-6 ">
        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-sm font-semibold dark:text-secondary-text text-gray-700">
            Post Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="What's on your mind?"
            className="w-full px-4 py-3 rounded-xl text-secondary-text dark:bg-[#1D2126] dark:border-0 border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:bg-main-bg transition-all"
          />
        </div>

        {/* Body Input */}
        <div className="space-y-1">
          <label className="text-sm font-semibold dark:text-secondary-text text-gray-700">
            Content
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            placeholder="Share your thoughts with the world..."
            className="w-full px-4 py-3 text-secondary-text rounded-xl border dark:bg-[#1D2126] dark:border-0 border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:bg-main-bg resize-none transition-all"
          />
          {error != null ? (
            <p className="text-red-500">
              <span className="mr-1">
                <ErrorOutlineIcon />
              </span>
              {error}
            </p>
          ) : (
            ""
          )}
        </div>

        {/* File Upload Area */}
        <div className="space-y-1">
          <label className="text-sm font-semibold dark:text-secondary-text text-gray-700">
            Post Image
          </label>

          {!previewUrl ? (
            /* Upload Box */
            <div className="relative border-2 border-dashed dark:border-main-text border-gray-200 rounded-xl p-6 hover:bg-gray-50 dark:hover:bg-[#1D2126] transition-colors group">
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleImageChange}
              />
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-300 group-hover:text-blue-400 transition-colors"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="mt-1 text-sm text-gray-500">
                  Click to upload an image
                </p>
              </div>
            </div>
          ) : (
            /* Image Preview Mode */
            <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-inner bg-gray-50">
              <img
                src={previewUrl}
                alt="Preview"
                className="w-full  object-cover"
              />
              {/* Remove Button */}
              <button
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors shadow-md"
                title="Remove Image"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </DialogContent>

      <DialogActions className="p-6 pt-2">
        <Button
          onClick={onClose}
          className="text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg px-6"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isLoading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg px-8 py-2 normal-case shadow-lg shadow-blue-200"
        >
          {isEditMode ? "Save Changes" : "Post Now"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
