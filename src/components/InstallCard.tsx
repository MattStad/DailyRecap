import { useState } from 'react';
import { Smartphone, X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { installApp, useInstallState } from '@/lib/install';

const DISMISSED_KEY = 'daily-recap-install-dismissed';

// `hint` is the start page version: only shown when installing is possible, and can be closed for good
const InstallCard = ({ hint = false }) => {
  const { t } = useI18n();
  const state = useInstallState();
  const [dismissed, setDismissed] = useState(() => localStorage.getItem(DISMISSED_KEY) === '1');
  if (state === 'installed' || (hint && (dismissed || state === 'manual'))) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, '1');
    setDismissed(true);
  };

  return (
    <div className="bg-card rounded-2xl shadow-card p-4 relative">
      {hint && (
        <button
          onClick={dismiss}
          aria-label={t('install.dismiss')}
          className="absolute top-1 right-1 w-11 h-11 flex items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}
      <div className="flex items-center gap-3 mb-1 pr-10">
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
