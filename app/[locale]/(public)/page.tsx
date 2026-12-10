import { ArrowRight, Heart, Users, Calendar } from "lucide-react";
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('Hero');
  const a = useTranslations('About');
  
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary-dark">
          {/* We will swap this out for a real NGO image later */}
          <div className="absolute inset-0 pattern-grid opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <span className="inline-block bg-secondary text-primary-dark font-bold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider">
            {t('badge')}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            {t('title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-medium">
            {t('tagline')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/donate" className="w-full sm:w-auto bg-primary text-white hover:bg-secondary hover:text-primary-dark font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center group">
              {t('donate')} <Heart className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>
            <Link href="/volunteer" className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-primary-dark font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center">
              {t('volunteer')}
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats/Features */}
      <section className="py-12 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: a('obj2'), desc: t('stat1Desc') },
              { icon: Heart, title: a('obj1'), desc: t('stat2Desc') },
              { icon: Calendar, title: a('obj3'), desc: t('stat3Desc') }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-start gap-4 p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="bg-primary/10 p-4 rounded-full text-primary shrink-0">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">{stat.title}</h3>
                    <p className="text-gray-500 font-medium">{stat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">{a('title')}</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            {a('intro')}
          </h3>
          <Link href="/about" className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors text-lg">
            {t('readStory')} <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
