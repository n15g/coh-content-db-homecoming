import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Hypothermia: BadgeData = {
  type: 'event',
  key: 'hypothermia',
  gameId: 'Winter2024Badge',
  setTitleId: [2545],
  name: 'Hypothermia',
  releaseDate: '2024-12-06',
  morality: 'all',
  badgeText: `It's that time of year again, when the temperature drops and it's a good idea to bundle up and stay warm. There are festivities to enjoy -- no time to let hypothermia put a damper on your celebration!`,
  acquisition: `Log in during the 2024 Winter Event, or purchase from the ${contactLink(CandyKeeper)} for 25 Candy Canes and 30,000 inf.`,
  links: [
    { title: 'Hypothermia Badge', href: 'https://homecoming.wiki/wiki/Hypothermia_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/event/hypothermia.png',
}
