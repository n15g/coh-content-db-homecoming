import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Miraculous: BadgeData = {
  type: 'event',
  key: 'miraculous',
  gameId: 'Miraculous',
  setTitleId: [701],
  name: 'Miraculous',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'A season of miracles, it has been called.',
  acquisition: `Select as a reward for completing Father Time's mission during the Winter Event or purchase from the ${contactLink(CandyKeeper)} during the Winter Event for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Miraculous Badge', href: 'https://homecoming.wiki/wiki/Miraculous_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/miraculous.png',
}
