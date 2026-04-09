import GallerySelection from '@/features/shop/components/GallerySelection';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Gallery | Bag It All',
  description: 'Choose between our curated Thrift Collection and REkalture upcycled wearable art.',
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '72px' }}>
        <GallerySelection />
      </main>
      <Footer />
    </>
  );
}
