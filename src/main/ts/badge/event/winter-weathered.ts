import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const WinterWeathered: BadgeData = {
  type: 'event',
  key: 'winter-weathered',
  gameId: 'Winter2025Badge',
  setTitleId: [2571],
  name: 'Winter Weathered',
  releaseDate: '2025-12-01',
  morality: 'all',
  badgeText: `You have braved the frosty villains and icy perils of the holiday season! Your dedication remains unmelted despite the winter chill.`,
  acquisition: `Log in during the 2025 Winter Event, or purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Winter Weathered Badge', href: 'https://homecoming.wiki/wiki/Winter_Weathered_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/winter-weathered.png',
}
