import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const SnowAngel: BadgeData = {
  type: 'event',
  key: 'snow-angel',
  gameId: 'Winter2026Badge',
  setTitleId: [2572],
  name: 'Snow Angel',
  releaseDate: '2026-12-01',
  morality: 'all',
  badgeText: `You stepped into the blizzard and left your mark upon the frozen landscape; a fleeting masterpiece etched in the snow.`,
  acquisition: `Log in during the 2026 Winter Event, or purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Snow Angel Badge', href: 'https://homecoming.wiki/wiki/Snow_Angel_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/snow-angel.png',
}
