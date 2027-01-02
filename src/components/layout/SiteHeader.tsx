import { getCategories } from '@/lib/data/repository';
import { HeaderClient } from './HeaderClient';

export async function SiteHeader() {
  const [gameCategories, appCategories, pcCategories] = await Promise.all([
    getCategories('game'),
    getCategories('app'),
    getCategories('pc'),
  ]);
  return (
    <HeaderClient
      gameCategories={gameCategories}
      appCategories={appCategories}
      pcCategories={pcCategories}
    />
  );
}
