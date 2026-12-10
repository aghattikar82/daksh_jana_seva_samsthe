import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function ContactPage() {
  const t = useTranslations('Contact');

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-dark text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 px-4">
          {t('subtitle')}
        </p>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Contact Information */}
          <div className="md:col-span-1 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('getInTouch')}</h2>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{t('addressLabel')}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t('address')}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{t('phoneLabel')}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t('phone')}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{t('emailLabel')}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{t('email')}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('formTitle')}</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('name')}</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder={t('namePlaceholder')} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('emailInput')}</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder={t('emailPlaceholder')} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('message')}</label>
                <textarea rows={5} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder={t('messagePlaceholder')}></textarea>
              </div>
              <button type="button" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-secondary transition-colors shadow-md">
                {t('submit')}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
