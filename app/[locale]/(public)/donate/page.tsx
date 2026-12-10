import { Heart, QrCode, Building2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function DonatePage() {
  const t = useTranslations('Donate');

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-primary-dark text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">{t('title')}</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-200 px-4">
          {t('subtitle')}
        </p>
      </div>

      <div className="container mx-auto px-4 mt-[-40px] max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
          
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800">{t('causeTitle')}</h2>
            <p className="text-gray-600 mt-2">{t('causeDesc')}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* UPI Section */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 text-center flex flex-col items-center justify-center">
              <QrCode className="w-8 h-8 text-gray-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-6">{t('upiTitle')}</h3>
              <div className="w-48 h-48 bg-white border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center text-gray-400 mb-4">
                {t('qrPlaceholder')}
              </div>
              <p className="font-bold text-primary">dakshjanaseva@upi</p>
            </div>

            {/* Bank Details */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
              <div className="flex justify-center mb-4">
                <Building2 className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{t('bankTitle')}</h3>
              
              <div className="space-y-4 text-left">
                <div>
                  <p className="text-sm text-gray-500 font-medium">{t('accountNameLabel')}</p>
                  <p className="font-bold text-gray-800">{t('accountNameValue')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">{t('accountNumberLabel')}</p>
                  <p className="font-bold text-gray-800">XXXXXXXXXXXX1234</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">{t('ifscLabel')}</p>
                  <p className="font-bold text-gray-800">BANK0001234</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">{t('bankBranchLabel')}</p>
                  <p className="font-bold text-gray-800">{t('bankBranchValue')}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
