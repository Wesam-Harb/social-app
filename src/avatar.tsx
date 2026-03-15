import { useState } from "react";
import PersonIcon from "@mui/icons-material/Person";

interface AvatarProps {
  src: string | null | undefined;
  name: string;
  size?: string; // e.g., "w-10 h-10"
}

export default function Avatar({ src, name, size = "w-10 h-10" }: AvatarProps) {
  const [hasError, setHasError] = useState(false);

  // 1. Logic to check if the source is valid
  // (We check if it's a string and starts with http to avoid [object Object] errors)
  const isValidSrc = src && typeof src === "string" && src.startsWith("http");

  return (
    <div
      className={`${size} rounded-full overflow-hidden flex items-center justify-center bg-gray-200 shrink-0`}
    >
      {isValidSrc && !hasError ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          // 2. If the URL is dead (404), this triggers:
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-main-text text-white font-bold uppercase text-sm">
          <PersonIcon
            sx={{ fontSize: Number(size.slice(2, 4)) == 32 ? 72 : 24 }}
          />
        </div>
      )}
    </div>
  );
}
