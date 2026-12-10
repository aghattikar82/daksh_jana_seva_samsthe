import { Heart, Users, GraduationCap } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function VolunteerPage() {
  const t = useTranslations('Volunteer');

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Section */}
      <div className="bg-primary-dark text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 pattern-grid opacity-20"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-200 px-4">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Information Section */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">{t('whyJoin')}</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-primary shrink-0">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{t('reason1')}</h3>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-primary shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{t('reason2')}</h3>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white p-3 rounded-full shadow-sm text-primary shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{t('reason3')}</h3>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-8">
              <img src="https://images.unsplash.com/photo-1593113514676-5fa0f455c1b5?q=80&w=800&auto=format&fit=crop" alt="Volunteers" className="w-full h-48 object-cover rounded-xl" />
            </div>
          </div>

          {/* Application Form */}
          <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('formTitle')}</h2>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('name')}</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('phone')}</label>
                  <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('email')}</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('areas')}</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 text-gray-700">
                  <option value="annadanam">{t('optAnnadanam')}</option>
                  <option value="education">{t('optEducation')}</option>
                  <option value="health">{t('optHealth')}</option>
                  <option value="tree">{t('optTree')}</option>
                </select>
              </div>

              <button type="button" className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-secondary transition-colors shadow-md mt-4">
                {t('submit')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
