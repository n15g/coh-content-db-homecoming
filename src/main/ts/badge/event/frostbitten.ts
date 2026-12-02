import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Frostbitten: BadgeData = {
  type: 'event',
  key: 'frostbitten',
  gameId: 'Winter2008Badge',
  setTitleId: [1056],
  name: 'Frostbitten',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: [
    { alignment: 'hero', value: `You have spent time in Paragon City during the winter and have felt winter's bite.` },
    { alignment: 'villain', value: `You have spent time in Rogue Isles during the winter and have felt winter's bite.` },
  ],
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Frostbitten Badge', href: 'https://homecoming.wiki/wiki/Frostbitten_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/frostbitten.png',
}
