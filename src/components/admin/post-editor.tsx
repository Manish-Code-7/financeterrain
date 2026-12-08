"use client";

import { useActionState, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import clsx from "clsx";
import { editorExtensions } from "@/lib/editor-extensions";
import { slugify } from "@/lib/slug";
import { savePost, type PostFormState } from "@/app/admin/(panel)/blog/actions";
import { Button, Card, CardHeader, Field, inputClass } from "./ui";

type PostValues = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  coverUrl: string;
  seoTitle: string;
  seoDesc: string;
  noindex: boolean;
  status: "DRAFT" | "PUBLISHED";
  content: object;
};

const CATEGORIES = ["SBL", "SBR", "APM", "Exam tips", "News"];

export function PostEditor({ post }: { post: PostValues | null }) {
  const [state, action, pending] = useActionState<PostFormState, FormData>(savePost, {});
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [seoTitle, setSeoTitle] = useState(post?.seoTitle ?? "");
  const [seoDesc, setSeoDesc] = useState(post?.seoDesc ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [contentJson, setContentJson] = useState(JSON.stringify(post?.content ?? { type: "doc", content: [] }));

  const editor = useEditor({
    extensions: [...editorExtensions, Placeholder.configure({ placeholder: "Start writing your article…" })],
    content: post?.content ?? "",
    immediatelyRender: false,
    editorProps: { attributes: { class: "prose-min min-h-[420px] px-6 py-5 text-[17px] outline-none" } },
    onUpdate: ({ editor }) => setContentJson(JSON.stringify(editor.getJSON())),
  });

  const effectiveSlug = slugTouched ? slug : slugify(title);

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="content" value={contentJson} />

      <div className="min-w-0 space-y-4">
        <input
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Article title"
          required
          className="font-display w-full bg-transparent text-5xl outline-none placeholder:text-muted/40"
        />
        <Card className="overflow-hidden">
          {editor && <Toolbar editor={editor} />}
          <EditorContent editor={editor} />
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader title="Publish" />
          <div className="space-y-4 p-5">
            <Field label="Status">
              <select name="status" defaultValue={post?.status ?? "DRAFT"} className={inputClass}>
                <option value="DRAFT">Draft (hidden)</option>
                <option value="PUBLISHED">Published</option>
              </select>
            </Field>
            {state.error && <p className="text-sm text-red-700">{state.error}</p>}
            {state.savedAt && !state.error && <p className="text-sm text-accent">Saved ✓</p>}
            <Button disabled={pending} className="w-full">{pending ? "Saving…" : "Save"}</Button>
            {post?.status === "PUBLISHED" && (
              <a href={`/blog/${post.slug}`} target="_blank" className="block text-center text-sm text-muted hover:text-foreground">View live post ↗</a>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Details" />
          <div className="space-y-4 p-5">
            <Field label="URL" hint={`financeterrain.com/blog/${effectiveSlug || "…"}`}>
              <input
                name="slug"
                value={effectiveSlug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value));
                }}
                className={inputClass}
              />
            </Field>
            <Field label="Category">
              <select name="category" defaultValue={post?.category ?? "SBL"} className={inputClass}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Excerpt" hint={`Shown on the blog list. ${excerpt.length}/400`}>
              <textarea name="excerpt" rows={3} maxLength={400} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={inputClass} />
            </Field>
            <Field label="Cover image URL" hint="Optional. Image uploads come in a later update.">
              <input name="coverUrl" type="url" defaultValue={post?.coverUrl ?? ""} placeholder="https://…" className={inputClass} />
            </Field>
          </div>
        </Card>

        <Card>
          <CardHeader title="SEO" description="How the post appears on Google" />
          <div className="space-y-4 p-5">
            <Field label="SEO title" hint={`${(seoTitle || title).length}/60 recommended`}>
              <input name="seoTitle" value={seoTitle} maxLength={70} onChange={(e) => setSeoTitle(e.target.value)} placeholder={title} className={inputClass} />
            </Field>
            <Field label="Meta description" hint={`${(seoDesc || excerpt).length}/155 recommended`}>
              <textarea name="seoDesc" rows={3} maxLength={170} value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} placeholder={excerpt} className={inputClass} />
            </Field>
            <div className="rounded-xl bg-subtle p-3">
              <p className="truncate text-xs text-muted">financeterrain.com › blog › {effectiveSlug}</p>
              <p className="mt-0.5 truncate text-sm text-[#1a0dab]">{seoTitle || title || "Article title"}</p>
              <p className="mt-0.5 line-clamp-2 text-xs text-muted">{seoDesc || excerpt || "Meta description…"}</p>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="noindex" defaultChecked={post?.noindex} /> Hide from Google (noindex)
            </label>
          </div>
        </Card>
      </div>
    </form>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
    }),
  });

  const setLink = () => {
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Link URL", prev ?? "https://");
    if (url === null) return;
    if (url === "") return editor.chain().focus().unsetLink().run();
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };
  const addImage = () => {
    const url = window.prompt("Image URL (https://…)");
    if (url) editor.chain().focus().setImage({ src: url }).run();
  };

  const b = (active: boolean) => clsx("rounded-lg px-2.5 py-1.5 text-sm transition-colors", active ? "bg-foreground text-background" : "hover:bg-subtle");

  return (
    <div className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-line bg-background/95 p-2 backdrop-blur">
      <button type="button" className={b(s.h2)} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
      <button type="button" className={b(s.h3)} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>H3</button>
      <span className="mx-1 w-px bg-line" />
      <button type="button" className={clsx(b(s.bold), "font-bold")} onClick={() => editor.chain().focus().toggleBold().run()}>B</button>
      <button type="button" className={clsx(b(s.italic), "italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>I</button>
      <button type="button" className={b(s.link)} onClick={setLink}>Link</button>
      <span className="mx-1 w-px bg-line" />
      <button type="button" className={b(s.bullet)} onClick={() => editor.chain().focus().toggleBulletList().run()}>• List</button>
      <button type="button" className={b(s.ordered)} onClick={() => editor.chain().focus().toggleOrderedList().run()}>1. List</button>
      <button type="button" className={b(s.quote)} onClick={() => editor.chain().focus().toggleBlockquote().run()}>Quote</button>
      <button type="button" className={b(false)} onClick={addImage}>Image</button>
      <span className="mx-1 w-px bg-line" />
      <button type="button" className={b(false)} onClick={() => editor.chain().focus().undo().run()}>Undo</button>
      <button type="button" className={b(false)} onClick={() => editor.chain().focus().redo().run()}>Redo</button>
    </div>
  );
}
