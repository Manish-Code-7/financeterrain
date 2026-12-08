// Shared TipTap schema: used by the admin editor (client) and HTML rendering (server).
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

export const editorExtensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    link: { openOnClick: false, autolink: true, HTMLAttributes: { rel: "noopener noreferrer" } },
  }),
  Image.configure({ HTMLAttributes: { loading: "lazy" } }),
];
