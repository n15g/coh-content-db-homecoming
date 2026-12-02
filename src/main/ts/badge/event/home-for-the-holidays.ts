import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const HomeForTheHolidays: BadgeData = {
  type: 'event',
  key: 'home-for-the-holidays',
  gameId: 'Winter2023Badge',
  setTitleId: [2518],
  name: 'Home for the Holidays',
  releaseDate: '2024-05-02',
  morality: 'all',
  badgeText: `You feel the warm and comforting sense of returning to a familiar place filled with cherished friends and traditions.`,
  acquisition: `Purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Home for the Holidays Badge', href: 'https://homecoming.wiki/wiki/Home_for_the_Holidays_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/home-for-the-holidays.png',
}
