import { useState, type ReactNode } from "react";
import { useSound } from "@/hooks/use-sound";
import { swooshSound } from "@/lib/swoosh";

type ProfileRootProps = {
  children: ReactNode;
};

function Root({ children }: ProfileRootProps) {
  return (
    <div className="flex items-center gap-6 max-[359px]:gap-4 mb-6 w-full">{children}</div>
  );
}

type ProfileAvatarProps = {
  src: string;
  alt: string;
};

function Avatar({ src, alt }: ProfileAvatarProps) {
  // Count turns instead of toggling a class so repeat taps keep spinning on.
  const [turns, setTurns] = useState(0);
  const [play] = useSound(swooshSound, { playbackRate: 0.8, interrupt: true });

  const spin = () => {
    setTurns((current) => current + 1);
    play();
  };

  return (
    <button
      type="button"
      onClick={spin}
      aria-label={`Spin ${alt}'s photo`}
      className="shrink-0 cursor-pointer touch-manipulation rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <img
        src={src}
        alt=""
        draggable={false}
        style={{ transform: `rotate(${turns * 360}deg)` }}
        className="w-20 h-20 rounded-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none"
      />
    </button>
  );
}

type ProfileContentProps = {
  children: ReactNode;
};

function Content({ children }: ProfileContentProps) {
  return <div className="flex-1">{children}</div>;
}

type ProfileTitleProps = {
  children: ReactNode;
  action?: ReactNode;
};

function Title({ children, action }: ProfileTitleProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h1 className="text-xl max-[359px]:text-lg md:text-2xl font-bold">{children}</h1>
      {action}
    </div>
  );
}

type ProfileSubtitleProps = {
  children: ReactNode;
};

function Subtitle({ children }: ProfileSubtitleProps) {
  return <p className="text-foreground text-sm">{children}</p>;
}

export const Profile = {
  Root,
  Avatar,
  Content,
  Title,
  Subtitle,
};
