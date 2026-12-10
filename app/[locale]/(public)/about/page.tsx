import { Heart, Users, Target, Leaf } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('About');

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      
      {/* Hero Section */}
      <div className="bg-primary-dark text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 pattern-grid opacity-20"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
          <p className="max-w-3xl mx-auto text-lg text-gray-200 px-4 leading-relaxed">
            {t('intro')}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 max-w-5xl space-y-16">
        
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-primary">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('missionTitle')}</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {t('missionDesc')}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-secondary">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('visionTitle')}</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {t('visionDesc')}
            </p>
          </div>
        </div>

        {/* Core Objectives */}
        <div>
          <h2 className="text-3xl font-bold text-center text-primary-dark mb-12">{t('objectivesTitle')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { text: t('obj1'), icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
              { text: t('obj2'), icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
              { text: t('obj3'), icon: Target, color: 'text-green-500', bg: 'bg-green-50' },
              { text: t('obj4'), icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-50' }
            ].map((obj, i) => {
              const Icon = obj.icon;
              return (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
                  <div className={`${obj.bg} p-4 rounded-xl shrink-0`}>
                    <Icon className={`w-8 h-8 ${obj.color}`} />
                  </div>
                  <p className="text-gray-700 font-medium text-lg">{obj.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <h2 className="text-3xl font-bold text-center text-primary-dark mb-12">{t('leadershipTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { name: t('leader1'), role: t('president') },
              { name: t('leader2'), role: t('secretary') },
              { name: t('leader3'), role: t('coreMember') }
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center text-gray-400 overflow-hidden">
                   <Users className="w-12 h-12 opacity-30" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                <p className="text-primary font-medium mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
