import { href } from '../lib/useRoute';
import ProgressBar from './ProgressBar';
import { usePersonProgress } from './usePersonProgress';

export default function PersonCard({ person }) {
  const { done, total, deep } = usePersonProgress(person.id);
  const left = total - done;
  return (
    <a className="person-card" data-theme={person.theme} href={href(person.id)}>
      <p className="eyebrow">{person.label}</p>
      <h3 className="person-card__title">{person.title}</h3>
      <p className="person-card__status">{left === 0 ? 'All caught up.' : `${left} left today`}</p>
      <ProgressBar done={done} total={total} label={`${person.label} progress today`} />
      {deep.total > 0 && (
        <p className="person-card__deep">
          Deep clean {deep.done}/{deep.total}
        </p>
      )}
      <span className="person-card__cta">Open list →</span>
    </a>
  );
}
