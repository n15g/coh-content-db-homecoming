import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Artisan: BadgeData = {
  type: 'invention',
  key: 'artisan',
  gameId: 'InventionLevel1',
  setTitleId: [740],
  name: 'Artisan',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'You have created 50 inventions, proving you are an Artisan.',
  acquisition: 'Craft 50 items in the Invention System or Supergroup Base system.',
  notes: `This includes anything craftable on Invention Worktables, Base Worktables, and Empowerment Stations (including Empowerment Buffs), as well as special crafting such as the Vanguard Crafting Table and ${contactLink(CandyKeeper)}.`,
  links: [
    { title: 'Artisan Badge', href: 'https://homecoming.wiki/wiki/Artisan_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/invention/artisan.png',
}
