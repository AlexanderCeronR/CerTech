import { ArrowUpRight, Check, ShoppingBag } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider.jsx';
import mora from '../assets/project-mora-1440.webp';
import moraSmall from '../assets/project-mora-760.webp';
import carsystem from '../assets/project-carsystem360-1440.webp';
import carsystemSmall from '../assets/project-carsystem360-760.webp';
import certech from '../assets/project-certech-1440.webp';
import certechSmall from '../assets/project-certech-760.webp';

const screenshots = {
  mora: { large: mora, small: moraSmall },
  carsystem360: { large: carsystem, small: carsystemSmall },
  certech: { large: certech, small: certechSmall },
};

function ProjectArtwork({ project }) {
  const { t } = useI18n();
  const shot = screenshots[project.previewType];
  if (shot) return <img className="project-shot" src={shot.large} srcSet={`${shot.small} 760w, ${shot.large} 1440w`} sizes="(max-width: 900px) 92vw, 660px" width="1440" height="900" loading="lazy" decoding="async" alt={t(`projects.${project.previewType}.preview`)} />;
  return <div className="project-art project-art-infinity" role="img" aria-label={t('projects.infinity.preview')}>
    <span className="infinity-art-mark" aria-hidden="true">∞</span><div className="infinity-art-wordmark">INFINITY <span>APPAREL</span></div>
    <div className="infinity-art-status"><ShoppingBag size={17} /><span>{t('art.infinity.status')}</span><b>{t('art.infinity.soon')}</b><small>{t('art.infinity.signup')}</small></div>
    <span className="project-art-caption">{t('art.observedCaption')}</span>
  </div>;
}
export default function ProjectCard({ project }) {
  const { t } = useI18n();
  const prefix = `projects.${project.previewType}`;
  return <article className={`project-case project-case-${project.previewType}`}>
    <div className="project-frame"><div className="project-frame-bar" aria-hidden="true"><i /><i /><i /></div><ProjectArtwork project={project} /></div>
    <div className="project-case-body">
      <p className="project-category">{t(`${prefix}.category`)}</p>
      <h3>{project.name}</h3><p className="project-description">{t(`${prefix}.description`)}</p>
      <ul className="project-features" aria-label={t('projects.featuresLabel', { name: project.name })}>
        {project.features.map(key => <li key={key}><Check size={16} aria-hidden="true" />{t(`${prefix}.features.${key}`)}</li>)}
      </ul>
      <ul className="tech-list" aria-label={t('projects.stackLabel', { name: project.name })}>{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="project-links">
        {project.external && <a className="button button-dark" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={t('projects.visitLabel', { name: project.name })}>{t('projects.visit')} <ArrowUpRight size={17} aria-hidden="true" /></a>}
        {project.code && <a className="button button-dark" href={project.code} target="_blank" rel="noopener noreferrer" aria-label={t('projects.codeLabel', { name: project.name })}>{t('projects.code')} <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </div>
    </div>
  </article>;
}
