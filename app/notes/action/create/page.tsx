"use client";
import css from "./CreateNote.module.css";
import NoteForm from "@/components/NoteForm/NoteForm";
import { Metadata } from "next";
import { useRouter } from "next/router";

export const metadata: Metadata = {
  title: "Create note",
  description: "Create new note",
  openGraph: {
    title: "Create note",
    description: "Create new note",
    url: "https://notehub.com",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "Create note",
      },
    ],
  },
};

export default function CreateNote() {
  const router = useRouter();
  const handleCancel = () => router.push("/notes/filter/all");

  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm onClose={handleCancel}></NoteForm>
      </div>
    </main>
  );
}
