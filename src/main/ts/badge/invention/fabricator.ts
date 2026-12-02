import { BadgeData, contactLink } from 'coh-content-db'
import { CandyKeeper } from '../../contact/candy-keeper'

export const Fabricator: BadgeData = {
  type: 'invention',
  key: 'fabricator',
  gameId: 'InventionLevel5',
  setTitleId: [744],
  name: 'Fabricator',
  releaseDate: '2012-11-30',
  morality: 'all',
  badgeText: 'Your ingenuity knows no bounds, and after 2,000 inventions you are now a Fabricator.',
  acquisition: 'Craft 2000 items in the Invention System or Supergroup Base system.',
  notes: `This includes anything craftable on Invention Worktables, Base Worktables, and Empowerment Stations (including Empowerment Buffs), as well as special crafting such as the Vanguard Crafting Table and ${contactLink(CandyKeeper)}.`,
  links: [
    { title: 'Fabricator Badge', href: 'https://homecoming.wiki/wiki/Fabricator_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/invention/fabricator.png',
}
