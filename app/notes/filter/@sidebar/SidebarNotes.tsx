import Link from 'next/link';
import { getTags } from '@/lib/api';
import css from './SidebarNotes.module.css';

const NotesSidebar = async () => {
  const tags = await getTags();

  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/all`} className={css.menuLink}>
          All notes
        </Link>
      </li>
      {tags.map(tag => (
        <li className={css.menuItem} key={tag.id}>
          <Link href={`/notes/filter/${tag.id}`} className={css.menuLink}>
            {tag.name}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NotesSidebar;
