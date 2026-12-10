import { Calendar, MapPin, ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { setRequestLocale, getTranslations } from 'next-intl/server';

export function generateStaticParams() {
  return [
    { slug: 'annadanam' },
    { slug: 'inauguration' },
    { slug: 'tree-plantation' },
    { slug: 'education' },
    { slug: 'health' }
  ];
}

const eventImageConfig: Record<string, any> = {
  'annadanam': {
    heroImg: "https://images.unsplash.com/photo-1593113514676-5fa0f455c1b5?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1593113514676-5fa0f455c1b5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=800&auto=format&fit=crop",
    ]
  },
  'inauguration': {
    heroImg: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=800&auto=format&fit=crop",
    ]
  },
  'tree-plantation': {
    heroImg: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
    ]
  },
  'education': {
    heroImg: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
    ]
  },
  'health': {
    heroImg: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop",
    ]
  }
};

export default async function EventDetailPage({ params }: { params: { locale: string, slug: string } }) {
  setRequestLocale(params.locale);
  const t = await getTranslations('Events');
  const slug = params.slug === 'tree-plantation' ? 'tree' : params.slug; // normalize for translation keys
  const eventImgs = eventImageConfig[params.slug] || eventImageConfig['annadanam'];

  // Handle translation fallback for generic pages
  const title = t.has(`${slug}.title`) ? t(`${slug}.title`) : t("annadanam.title");
  const loc = t.has(`${slug}.loc`) ? t(`${slug}.loc`) : t("annadanam.loc");
  const desc = t.has(`${slug}.desc`) ? t(`${slug}.desc`) : t("annadanam.desc");
  const date = t.has(`${slug}.date`) ? t(`${slug}.date`) : t("annadanam.date");

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      
      {/* Hero Header */}
      <div className="relative h-[400px] w-full bg-black">
        <img src={eventImgs.heroImg} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 container mx-auto">
          <Link href="/events" className="inline-flex items-center text-white/80 hover:text-white mb-6 font-medium transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> {t('back')}
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-md">{title}</h1>
          <div className="flex flex-wrap items-center gap-6 text-white/90 font-medium">
            <span className="flex items-center"><Calendar className="w-5 h-5 mr-2 text-primary" /> {date}</span>
            <span className="flex items-center"><MapPin className="w-5 h-5 mr-2 text-primary" /> {loc}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        {/* Description Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('about')}</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            {desc}
          </p>
        </div>

        {/* Dedicated Event Gallery */}
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          {t('gallery')} <span className="ml-4 text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">{eventImgs.gallery.length} {t('photosCount')}</span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {eventImgs.gallery.map((img: string, i: number) => (
            <div key={i} className="bg-gray-200 rounded-2xl aspect-square flex items-center justify-center overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-xl transition-all">
              <img src={img} alt={`${title} Photo ${i+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
