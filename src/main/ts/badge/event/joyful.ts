import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Joyful: BadgeData = {
  type: 'event',
  key: 'joyful',
  gameId: 'Joyful',
  setTitleId: [702],
  name: 'Joyful',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'The power of the season finds you overcome with joy.',
  acquisition: `Select as a reward for completing Father Time's mission during the Winter Event or purchase from the ${contactLink(CandyKeeper)} during the Winter Event for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Joyful Badge', href: 'https://homecoming.wiki/wiki/Joyful_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/joyful.png',
}
