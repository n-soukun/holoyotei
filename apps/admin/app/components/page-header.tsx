import clsx from "clsx";
import { bg } from "zod/v4/locales";

export function PageHeader({
  title,
  description,
  iconUrl,
  thumbnail,
  bgUrl,
}: {
  title: string;
  description?: string;
  iconUrl?: string;
  thumbnail?: string;
  bgUrl?: string;
}) {
  return (
    <div
      className={clsx(
        " relative py-8 px-4",
        bgUrl ? "bg-cover bg-center bg-no-repeat" : "bg-muted border-y"
      )}
      style={
        bgUrl
          ? {
              backgroundImage: `url(${bgUrl.toString()})`,
            }
          : undefined
      }
    >
      {bgUrl && (
        <div className="absolute inset-0 bg-white/75 dark:bg-black/75" />
      )}
      <div className="container mx-auto z-10 relative">
        <div className="flex items-center gap-4">
          {iconUrl && (
            <img
              src={iconUrl}
              alt="Icon"
              className="h-16 w-16 rounded-md object-cover"
            />
          )}
          {thumbnail && (
            <div className=" aspect-video bg-black h-32 rounded-md overflow-hidden">
              <img
                src={thumbnail}
                alt="Thumbnail"
                className=" w-full h-full object-contain"
              />
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
