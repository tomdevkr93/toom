import { PropsWithChildren } from "react";

export default function Container({ children }: PropsWithChildren) {
  return (
    <div className="max-w-[1920px] w-full mx-auto px-4 py-4 xl:px-20">
      {children}
    </div>
  );
}
