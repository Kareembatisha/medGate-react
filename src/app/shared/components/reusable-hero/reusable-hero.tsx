import { useTranslation } from 'react-i18next';
import './reusable-hero.scoped.scss';

export function ReusableHero({ title }: { title: string }) {
  const { t } = useTranslation();
  return (
    <section className="hero-container">
      <div className="text-container">
        <h1 className="title">{t(title)}</h1>
      </div>
    </section>
  );
}
