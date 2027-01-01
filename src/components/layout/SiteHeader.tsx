import { getCategories } from '@/lib/data/repository';
import { HeaderClient } from './HeaderClient';

export async function SiteHeader() {
  const [gameCategories, appCategories] = await Promise.all([
    getCategories('game'),
    getCategories('app'),
  ]);
  return <HeaderClient gameCategories={gameCategories} appCategories={appCategories} />;
}
