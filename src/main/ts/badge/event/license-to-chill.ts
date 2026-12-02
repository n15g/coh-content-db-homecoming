import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const LicenseToChill: BadgeData = {
  type: 'event',
  key: 'license-to-chill',
  gameId: 'Winter2021Badge',
  setTitleId: [2492],
  name: 'License to Chill',
  releaseDate: '2024-05-02',
  morality: 'all',
  badgeText: `Winter is a time when things slow down. Relax. Take it easy. Chill.`,
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'License to Chill Badge', href: 'https://homecoming.wiki/wiki/License_to_Chill_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/license-to-chill.png',
}
