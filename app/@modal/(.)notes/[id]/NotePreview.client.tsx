'use client';

import Modal from '@/components/Modal/Modal';

type Props = {
  title: string;
  content: string;
};

export default function NotePreviewClient({ title, content }: Props) {
  return (
    <Modal>
      <h2>{title}</h2>
      <p>{content}</p>
    </Modal>
  );
}
