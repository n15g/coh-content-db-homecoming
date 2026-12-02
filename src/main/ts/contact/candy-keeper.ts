import { ContactData, zoneLink } from 'coh-content-db'
import { AtlasPark } from '../zone/atlas-park'
import { PocketD } from '../zone/pocket-d'

export const CandyKeeper: ContactData = {
  key: 'candy-keeper',
  name: 'Candy Keeper',
  morality: 'all',
  location: { zoneKey: PocketD.key },
  notes: `During the Winter Event, Candy Keepers trade Candy Canes for badges, temporary powers, and invention recipes in the Ski Chalet in ${zoneLink(PocketD)} and in the Winter Forest.
In November, Candy Keepers can also be found near the gardeners around Atlas Plaza in ${zoneLink(AtlasPark)}.`,
  links: [{ title: 'Candy Keeper', href: 'https://homecoming.wiki/wiki/Candy_Keeper' }],
}
