import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Gifted: BadgeData = {
  type: 'event',
  key: 'gifted',
  gameId: 'Winter2007Badge',
  setTitleId: [967],
  name: 'Gifted',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: [
    { alignment: 'hero', value: 'The Freedom Phalanx wishes you Happy Holidays!' },
    { alignment: 'villain', value: 'Everyone deserves a Happy Holidays gift.' },
  ],
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Gifted Badge', href: 'https://homecoming.wiki/wiki/Gifted_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/gifted.png',
}
