import { Smartphone } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { installApp, useInstallState } from '@/lib/install';

const InstallCard = ({ onlyIfReady = false }) => {
  const { t } = useI18n();
  const state = useInstallState();
  if (state === 'installed' || (onlyIfReady && state === 'manual')) return null;

  return (
    <div className="bg-card rounded-2xl shadow-card p-4">
      <div className="flex items-center gap-3 mb-1">
        <Smartphone className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">{t('install.title')}</h3>
      </div>
      <p className="text-sm text-muted-foreground ml-8">
        {t(state === 'ios' ? 'install.ios' : state === 'manual' ? 'install.manual' : 'install.desc')}
      </p>
      {state === 'prompt' && (
        <button
          onClick={installApp}
          className="w-full mt-3 py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground"
        >
          {t('install.button')}
        </button>
      )}
    </div>
  );
};

export default InstallCard;
