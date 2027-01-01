import { deck } from '@/data/deck';
import Deck from './Deck';

export default function Hero() {
  return <Deck cards={deck} />;
}
