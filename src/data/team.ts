import type { ImageMetadata } from 'astro';
import tan from '../assets/team/tan-pham.jpg';
import daan from '../assets/team/daan-van-vloten.jpg';
import stefan from '../assets/team/stefan-johnson.jpg';
import adrian from '../assets/team/adrian-krsko.jpg';
import merel from '../assets/team/merel-koomen.jpg';
import legend from '../assets/team/legend-ford.jpg';
import ricardo from '../assets/team/ricardo-korver.jpg';
import lars from '../assets/team/lars-vroegop.jpg';
import ryan from '../assets/team/ryan-crowley.jpg';
import marco from '../assets/team/marco-van-esch.jpg';
import milo from '../assets/team/milo-van-sluis.jpg';
import kinesisLogo from '../assets/logos/kinesis-films.png';
import reinspireLogo from '../assets/logos/reinspire.svg';

type T = { en: string; nl: string };
export type Member = { name: string; role: T; photo: ImageMetadata; crew: boolean; company?: string; logo?: ImageMetadata; url?: string };

// Source: Knowledge/company/team.md. Stijn Zwaard is hidden on the site by Tân.
export const team: Member[] = [
  { name: 'Tân Pham', role: { en: 'Founder, photographer', nl: 'Oprichter, fotograaf' }, photo: tan, crew: true },
  { name: 'Daan van Vloten', role: { en: 'Cinematographer', nl: 'Cinematograaf' }, photo: daan, crew: true },
  { name: 'Stefan Johnson', role: { en: 'Documentary filmmaker', nl: 'Documentairemaker' }, photo: stefan, crew: true },
  { name: 'Adrián Krško', role: { en: 'Photographer', nl: 'Fotograaf' }, photo: adrian, crew: true },
  { name: 'Merel Koomen', role: { en: 'Photographer', nl: 'Fotograaf' }, photo: merel, crew: true },
  { name: 'Legend Ford', role: { en: 'Content creator', nl: 'Contentmaker' }, photo: legend, crew: true },
  { name: 'Ricardo Korver', role: { en: 'Visual effects artist', nl: 'VFX-artiest' }, photo: ricardo, crew: true },
  { name: 'Lars Vroegop', role: { en: 'Photographer', nl: 'Fotograaf' }, photo: lars, crew: true },
  { name: 'Ryan Crowley', role: { en: 'Videographer and editor', nl: 'Videograaf en editor' }, photo: ryan, crew: true },
  { name: 'Marco van Esch', role: { en: 'Film production partner', nl: 'Partner filmproductie' }, photo: marco, crew: false, company: 'Kinesis Films', url: 'http://kinesisfilms.nl', logo: kinesisLogo },
  { name: 'Milo van Sluis', role: { en: 'Creative partner', nl: 'Creatieve partner' }, photo: milo, crew: false, company: 'Reinspire', logo: reinspireLogo, url: 'https://www.reinspire.nl/' },
];
