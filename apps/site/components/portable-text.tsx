import type { PortableTextComponents } from "next-sanity";

export const portableTextComponents: PortableTextComponents = {
  block: {
    blockquote: ({ children }) => (
      <div className="mb-4 text-[1.25rem] text-black/50 [&>:last-child]:mb-0">
        {children}
      </div>
    ),
  },
};
