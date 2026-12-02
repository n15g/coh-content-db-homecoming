import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Snowbound: BadgeData = {
  type: 'event',
  key: 'snowbound',
  gameId: 'Winter2020Badge',
  setTitleId: [2458],
  name: 'Snowbound',
  releaseDate: '2020-11-26',
  morality: 'all',
  badgeText: 'The snow outside made it very cozy inside during the annual Winter Event.',
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Snowbound Badge', href: 'https://homecoming.wiki/wiki/Snowbound_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/snowbound.png',
}
