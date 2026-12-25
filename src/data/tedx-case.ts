// The TEDxAmsterdam 2026 case (/projects/tedx-amsterdam). Copy only; the
// layout is src/components/TedxCase.astro. The films are not public yet: when
// they are, add their YouTube links to `videos` in
// src/content/projects/tedx-amsterdam.json and the films section fills itself.
type T = { en: string; nl: string };
type Item = { h: T; p: T };

export const tedx = {
  result: {
    h: { en: 'One day, 22 films', nl: 'Eén dag, 22 films' } as T,
    p: { en: 'Nine talks, an aftermovie, ten social clips, a partner reel and a recap.', nl: 'Negen talks, een aftermovie, tien socialclips, een partnerreel en een recap.' } as T,
    numbers: [
      { v: '22', l: { en: 'films', nl: 'films' } },
      { v: '9', l: { en: 'full talks', nl: 'volledige talks' } },
      { v: '10', l: { en: 'social clips', nl: 'socialclips' } },
      { v: '1', suffix: { en: ' day', nl: ' dag' }, l: { en: 'to deliver the recap', nl: 'tot de recap klaar was' } },
    ] as { v: string; suffix?: T; l: T }[],
    films: { en: 'The films', nl: 'De films' } as T,
  },

  steps: {
    h: { en: 'How we did it', nl: 'Zo deden we het' } as T,
    list: [
      { h: { en: 'Pre-production', nl: 'Preproductie' }, p: { en: 'We built the hall in 3D and placed the cameras in it.', nl: 'We bouwden de zaal na in 3D en plaatsten daarin de camera’s.' } },
      { h: { en: 'Site visit', nl: 'Locatiebezoek' }, p: { en: 'We walked the hall with the TEDxAmsterdam production team.', nl: 'We liepen door de zaal met het productieteam van TEDxAmsterdam.' } },
      { h: { en: 'Production', nl: 'Productie' }, p: { en: 'Three cameras on the talks. One for the aftermovie.', nl: 'Drie camera’s op de talks. Eén voor de aftermovie.' } },
      { h: { en: 'Post-production', nl: 'Postproductie' }, p: { en: 'The recap first, delivered the next day. Then the rest.', nl: 'Eerst de recap, de volgende dag geleverd. Daarna de rest.' } },
    ] as Item[],
  },

  kit: {
    h: { en: 'What we used', nl: 'Wat we gebruikten' } as T,
    items: [
      { h: { en: 'Talks', nl: 'Talks' }, p: { en: 'Three Sony FX6 cameras.', nl: 'Drie Sony FX6-camera’s.' } },
      { h: { en: 'Aftermovie and reel', nl: 'Aftermovie en reel' }, p: { en: 'One Sony FX3.', nl: 'Eén Sony FX3.' } },
      { h: { en: 'Sound', nl: 'Geluid' }, p: { en: 'The house feed, plus our own backup recorders.', nl: 'Het geluid van de zaal, plus eigen back-uprecorders.' } },
      { h: { en: 'Sync', nl: 'Sync' }, p: { en: 'Timecode on every camera.', nl: 'Tijdcode op elke camera.' } },
      { h: { en: 'Backup', nl: 'Back-up' }, p: { en: 'Two copies before we left the building.', nl: 'Twee kopieën voordat we het gebouw verlieten.' } },
    ] as Item[],
  },

  team: {
    h: { en: 'Made with Kinesis Films', nl: 'Gemaakt met Kinesis Films' } as T,
    pham: { en: 'The talks, photos, intros, music and contact with the client.', nl: 'De talks, foto’s, intro’s, muziek en het contact met de klant.' } as T,
    kinesis: { en: 'Production on the day and the aftermovie, led by Marco van Esch.', nl: 'Productie op de dag en de aftermovie, onder leiding van Marco van Esch.' } as T,
  },

  day: { en: 'The day at Pakhuis de Zwijger', nl: 'De dag in Pakhuis de Zwijger' } as T,

  design: {
    h: { en: 'Intros for every speaker', nl: 'Intro’s voor elke spreker' } as T,
    p: {
      en: 'The visual concept comes from Dentsu Lab: Amsterdam as a heat map. We turned it into nine intros of 12 seconds.',
      nl: 'Het visuele concept komt van Dentsu Lab: Amsterdam als warmtekaart. Wij maakten er negen intro’s van 12 seconden van.',
    } as T,
    aeCap: { en: 'The intro in After Effects', nl: 'De intro in After Effects' } as T,
    stills: [
      { en: 'The city', nl: 'De stad' },
      { en: 'The logo', nl: 'Het logo' },
      { en: 'The theme', nl: 'Het thema' },
    ] as T[],
  },

  sound: {
    h: { en: 'A soundtrack made for the intros', nl: 'Een soundtrack voor de intro’s' } as T,
    p: { en: 'No stock music. We made it ourselves with strings, brass and drums.', nl: 'Geen stockmuziek. We maakten het zelf, met strijkers, koper en drums.' } as T,
    cap: { en: 'The soundtrack in GarageBand', nl: 'De soundtrack in GarageBand' } as T,
  },

  before: {
    h: { en: 'It started with photos', nl: 'Het begon met foto’s' } as T,
    p: {
      en: 'Earlier in 2026 we photographed their community events. Posts with those photos passed 100,000 views on LinkedIn and Instagram.',
      nl: 'Eerder in 2026 fotografeerden we hun community-events. Berichten met die foto’s haalden meer dan 100.000 weergaven op LinkedIn en Instagram.',
    } as T,
  },
  service: { en: 'See multicam talk recordings', nl: 'Bekijk multicam talkregistraties' } as T,
};
