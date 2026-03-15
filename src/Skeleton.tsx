import Skeleton from "@mui/material/Skeleton";

export function SkeletonPostCard() {
  return (
    <div className="mt-4 p-4 max-sm:p-0 max-sm:pb-4 border-border-color bg-post-bg -z-1 rounded-lg shadow-md lg:w-2/3 max-sm:w-[90%] sm:w-5/6 mx-auto text-secondary-text transition duration-300">
      <div className="flex items-center gap-2 max-sm:pt-4 max-sm:px-4">
        <Skeleton variant="circular" width={32} height={32} />
        <div className="flex-1">
          <Skeleton width="40%" />
        </div>
      </div>

      <div className="max-sm:px-4 mt-4">
        <Skeleton width="60%" height={24} />
        <Skeleton width="100%" height={16} className="mt-2" />
        <Skeleton width="90%" height={16} className="mt-1" />
      </div>

      <div className="mt-4">
        <Skeleton width={120} height={24} />
      </div>
    </div>
  );
}

export function ProfileCard() {
  return (
    <div className="mt-4 p-4 bg-post-bg border dark:border-0 rounded-lg shadow-md xl:w-2/3 lg:w-2/3 max-sm:w-[95%] max-sm:gap-10 mx-auto flex items-center sm:w-[95%] sm:gap-20 ">
      <Skeleton variant="circular" width={128} height={128} />
      <div className="flex-1">
        <Skeleton width="60%" />
        <Skeleton width="40%" />
        <Skeleton width="40%" />
      </div>
    </div>
  );
}

export default function SkeletonChildren() {
  return (
    <div className="grid grid-cols-1 gap-8">
      <SkeletonPostCard />
      <SkeletonPostCard />
    </div>
  );
}
