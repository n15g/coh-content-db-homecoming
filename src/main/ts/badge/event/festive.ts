import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Festive: BadgeData = {
  type: 'event',
  key: 'festive',
  gameId: 'Winter2009Badge',
  setTitleId: [1376],
  name: 'Festive',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'You celebrated the winter season during the annual Winter Event.',
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Festive Badge', href: 'https://homecoming.wiki/wiki/Festive_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/festive.png',
}
