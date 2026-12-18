// Content for /helsinki, the Slush Week 2026 recap.
// Photos: drop exported JPGs in src/assets/helsinki/ (01.jpg is the hero).
// Sections with no content yet (videos, the sticker result) stay hidden.
type T = { en: string; nl: string };

export const helsinki = {
  seo: {
    title: { en: 'Slush 2026 recap, Helsinki | PHAM. Creative', nl: 'Slush 2026 terugblik, Helsinki | PHAM. Creative' } as T,
    description: {
      en: 'Five of us joined the visual content crew at Slush 2026 in Helsinki. Photos, video and the numbers from the week.',
      nl: 'Met z’n vijven in de visual content crew van Slush 2026 in Helsinki. Foto’s, video en de cijfers van de week.',
    } as T,
  },
  tag: { en: 'Slush Week 2026 · Helsinki', nl: 'Slush Week 2026 · Helsinki' } as T,
  h1: { en: 'Helsinki, recapped.', nl: 'Helsinki, terugblik.' } as T,
  sub: {
    en: 'Five of us joined the visual content crew at Slush 2026. This is what the week looked like.',
    nl: 'Met z’n vijven zaten we in de visual content crew van Slush 2026. Zo zag de week eruit.',
  } as T,

  // Public figures from slush.org (homepage and FAQ, read 15 Dec 2026).
  stats: [
    { n: '12,000+', label: { en: 'attendees', nl: 'bezoekers' } },
    { n: '25,000+', label: { en: 'meetings', nl: 'meetings' } },
    { n: '600+', label: { en: 'side events', nl: 'side events' } },
    { n: '200+', label: { en: 'speakers', nl: 'sprekers' } },
  ] as { n: string; label: T }[],
  statsNote: {
    en: '18 and 19 November 2026, Messukeskus Helsinki. 5,800 startups, 3,300 investors and 1,800 volunteers.',
    nl: '18 en 19 november 2026, Messukeskus Helsinki. 5.800 startups, 3.300 investeerders en 1.800 vrijwilligers.',
  } as T,
  statsSource: 'https://slush.org/faq',

  crew: {
    h: { en: 'Five of us, one week', nl: 'Vijf mensen, één week' } as T,
    p: {
      en: 'A lead and four volunteers in Slush’s visual content crew, shooting photo and video through Slush Week.',
      nl: 'Een lead en vier vrijwilligers in de visual content crew van Slush. Foto en video, de hele Slush Week.',
    } as T,
  },

  // Posts on Slush's own Instagram made with our footage (the id after /p/ or /reel/).
  // Covers are saved as src/assets/helsinki/instagram/<id>.jpg. The player loads on press.
  reels: [
    { id: 'Df4_mKNiN7p', video: true, focus: '55% 50%', title: { en: 'Freeze frame from the event floor', nl: 'Freeze frame vanaf de beursvloer' } },
    { id: 'Df7sfNBJ4ZR', video: true, focus: '40% 50%', title: { en: 'Carried across the stage for a €500,000 boost', nl: 'Het podium over gedragen voor een boost van €500.000' } },
    { id: 'Df7FM3xAAa8', video: true, focus: '0% 50%', title: { en: 'Behind the scenes', nl: 'Achter de schermen' } },
    { id: 'Df4s3stAUbs', video: true, focus: '50% 50%', title: { en: 'Before the doors open', nl: 'Voordat de deuren opengaan' } },
    { id: 'Df2ZBZiBidl', video: true, focus: '50% 70%', title: { en: 'Saunas, sky pitches and side events', nl: 'Sauna’s, pitches in de lucht en side events' } },
  ] as { id: string; video: boolean; focus: string; title: T }[],

  // Films, served from public/helsinki (H.264, poster frame next to each file).
  videos: [
    { src: '/helsinki/slush-recap.mp4', poster: '/helsinki/slush-recap.jpg', title: { en: 'Slush 2026 recap', nl: 'Slush 2026 terugblik' }, length: '0:48' },
    { src: '/helsinki/slush-week-vlog.mp4', poster: '/helsinki/slush-week-vlog.jpg', title: { en: 'Slush Week with the crew', nl: 'Slush Week met de crew' }, length: '2:44' },
  ] as { src: string; poster: string; title: T; length: string }[],

  // The sticker experiment: fill in `result` to show the section.
  experiment: {
    h: { en: 'Did the stickers pay for the trip?', nl: 'Betaalden de stickers de reis?' } as T,
    idea: {
      en: 'Before the trip we offered sticker space on a MacBook and a suitcase to help cover the crew’s travel. The idea came from Giulia de Oliveira Camargo.',
      nl: 'Voor de reis boden we stickerplekken aan op een MacBook en een koffer, om de reis van de crew te helpen betalen. Het idee komt van Giulia de Oliveira Camargo.',
    } as T,
    result: null as T | null,
  },
};
