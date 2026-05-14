import CameraFeature from '@/components/home/cameraFeature';
import CategoryGrid from '@/components/home/categoryGrid';
import HeroSection from '@/components/home/heroSection';
import Newsletter from '@/components/home/newsletter';
import NewArrivals from '@/components/home/newArrivals';
import Trending from '@/components/home/trending';
import ValueProps from '@/components/home/valueProps';
import { productApi } from '@/lib/api-client';

export default async function page() {
   let iphone17ProId = '';

   try {
      const res = await productApi.getAll({ search: 'Apple iPhone 17 Pro' });
      const product = res?.products?.find(
         (p: { name: string; id?: string }) =>
            p.name === 'Apple iPhone 17 Pro'
      );
      if (product) {
         iphone17ProId = product.id || '';
      }
   } catch (error) {
      console.error('Failed to fetch iPhone 17 Pro ID:', error);
   }

   return (
      <main className="relative flex flex-col">
         <HeroSection iphone17ProId={iphone17ProId} />
         <CategoryGrid />
         <CameraFeature iphone17ProId={iphone17ProId} />
         <NewArrivals />
         <Trending />
         <ValueProps />
         <Newsletter />
      </main>
   );
}
