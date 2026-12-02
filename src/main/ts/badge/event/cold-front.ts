import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const ColdFront: BadgeData = {
  type: 'event',
  key: 'cold-front',
  gameId: 'ColdFront',
  setTitleId: [705],
  name: 'Cold Front',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'A winter cold front has been forecast.',
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Cold Front Badge', href: 'https://homecoming.wiki/wiki/Cold_Front_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/cold-front.png',
}
