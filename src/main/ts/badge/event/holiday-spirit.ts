import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const HolidaySpirit: BadgeData = {
  type: 'event',
  key: 'holiday-spirit',
  gameId: 'Holiday2005Badge2',
  setTitleId: [521],
  name: [
    { alignment: 'hero', value: 'Holiday Spirit' },
    { alignment: 'villain', value: 'Scrooge' },
  ],
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: [
    { alignment: 'hero', value: 'Arachnos tried to ruin the holidays, but you have done your best to stop them.' },
    { alignment: 'villain', value: `Bah humbug! You've done your best to disrupt the holidays over in Paragon City.` },
  ],
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Holiday Spirit Badge', href: 'https://homecoming.wiki/wiki/Holiday_Spirit_Badge' },
    { title: 'Scrooge Badge', href: 'https://homecoming.wiki/wiki/Scrooge_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/holiday-spirit.png',
}
