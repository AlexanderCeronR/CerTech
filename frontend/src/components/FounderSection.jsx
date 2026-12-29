import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider.jsx';
import { stack, githubUrl } from '../data/site.js';
import portrait from '../assets/alexander-ceron-960.webp';
import portraitSmall from '../assets/alexander-ceron-480.webp';
import './FounderSection.css';

export default function FounderSection() {
  const { t } = useI18n();
  return <section className="founder-section" id="nosotros" aria-labelledby="founder-heading">
    <div className="container founder-layout">
      <figure className="founder-portrait">
        <img src={portrait} srcSet={`${portraitSmall} 480w, ${portrait} 960w`} sizes="(max-width: 680px) 82vw, 340px" width="960" height="1280" loading="lazy" decoding="async" alt={t('founder.alt')} />
      </figure>
      <div className="founder-copy">
        <p className="eyebrow">{t('founder.eyebrow')}</p>
        <h2 id="founder-heading">{t('founder.heading')}</h2>
        <div className="founder-identity"><h3>{t('founder.name')}</h3><p>{t('founder.role')}</p></div>
        <p className="founder-introduction">{t('founder.introduction')}</p>
        <div className="founder-actions"><a className="button button-primary" href="#contacto">{t('actions.talkProject')} <ArrowRight size={17} aria-hidden="true" /></a><a className="button button-quiet" href={githubUrl} target="_blank" rel="noopener noreferrer">{t('actions.github')} <ArrowUpRight size={17} aria-hidden="true" /></a></div>
      </div>
    </div>
    <div className="container stack">
      <h3>{t('stack.title')}</h3>
      <dl>{stack.map(({ key, items }) => <div key={key}><dt>{t(`stack.${key}`)}</dt>{items.map(item => <dd key={item}>{item}</dd>)}</div>)}</dl>
    </div>
  </section>;
}
