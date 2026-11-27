import React, { useState } from 'react';
import { Gift, Copy, CheckCircle2, QrCode } from 'lucide-react';
import { BankInfo, SingleBankInfo } from '../../types/database';

interface GiftBoxSectionProps {
  bankInfo?: BankInfo;
  groomName: string;
  brideName: string;
  accentColor?: string;
  thankYouFont?: string;
  accountNameFont?: string;
}

export const GiftBoxSection: React.FC<GiftBoxSectionProps> = ({
  bankInfo,
  groomName,
  brideName,
  accentColor = '#E11D48',
  thankYouFont,
  accountNameFont,
}) => {
  const [copiedKey, setCopiedKey] = useState<'groom' | 'bride' | null>(null);

  const fallbackBankInfo: BankInfo = {
    groom: {
      bank: 'Vietcombank',
      account_no: '0071001234567',
      account_name: groomName.toUpperCase(),
      qr_url: 'https://api.vietqr.io/image/970436-0071001234567-compact.png',
    },
    bride: {
      bank: 'Techcombank',
      account_no: '19036789012019',
      account_name: brideName.toUpperCase(),
      qr_url: 'https://api.vietqr.io/image/970407-19036789012019-compact.png',
    },
  };

  const activeBank = bankInfo?.groom ? bankInfo : fallbackBankInfo;

  const handleCopy = (accountNo: string, key: 'groom' | 'bride') => {
    navigator.clipboard.writeText(accountNo);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const renderBankCard = (
    title: string,
    info: SingleBankInfo,
    keyName: 'groom' | 'bride'
  ) => {
    const isCopied = copiedKey === keyName;

    return (
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-rose-border shadow-romantic text-center space-y-3.5 hover:shadow-romantic-lg transition-all">
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-surface border border-rose-cherry"
          style={{ color: accentColor }}
        >
          <QrCode className="w-3.5 h-3.5 mr-1.5" />
          {title}
        </span>

        <div>
          <h3
            className="text-xl font-bold text-rose-dark"
            style={accountNameFont ? { fontFamily: accountNameFont } : undefined}
          >
            {info.account_name}
          </h3>
          <p className="text-xs text-rose-muted mt-0.5">
            Ngân hàng: <strong className="text-rose-dark">{info.bank}</strong>
          </p>
        </div>

        <div className="w-48 h-48 mx-auto p-2.5 bg-white rounded-2xl border-2 border-dashed border-rose-cherry shadow-sm flex items-center justify-center">
          {info.qr_url ? (
            <img
              src={info.qr_url}
              alt={title}
              className="w-full h-full object-contain rounded-lg"
              loading="lazy"
            />
          ) : (
            <QrCode className="w-24 h-24 text-rose-muted/40" />
          )}
        </div>

        <div className="pt-1 space-y-2">
          <p
            className="text-base font-mono font-bold tracking-wider"
            style={{ color: accentColor }}
          >
            {info.account_no}
          </p>

          <button
            type="button"
            onClick={() => handleCopy(info.account_no, keyName)}
            className={`inline-flex items-center justify-center px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              isCopied
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-rose-surface text-rose-dark hover:bg-rose-cherry/40 border-rose-border'
            }`}
          >
            {isCopied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                Đã sao chép STK
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1.5" style={{ color: accentColor }} />
                Sao chép số tài khoản
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="mung-cuoi" className="max-w-4xl mx-auto px-4 py-16 space-y-10">
      <div className="text-center space-y-2">
        <span
          className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-rose-surface border border-rose-border"
          style={{ color: accentColor }}
        >
          <Gift className="w-3.5 h-3.5 mr-1.5" />
          Hộp mừng cưới
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-rose-dark">
          Gửi Quà Mừng &amp; Lời Chúc Phúc
        </h2>
        <p
          className="text-xs sm:text-sm text-rose-muted max-w-md mx-auto"
          style={thankYouFont ? { fontFamily: thankYouFont } : undefined}
        >
          {bankInfo?.thank_you_note ||
            'Sự hiện diện và tình cảm của Quý Khách là món quà vô giá đối với gia đình chúng mình!'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {activeBank.groom && renderBankCard('Mừng Cưới Chú Rể', activeBank.groom, 'groom')}
        {activeBank.bride && renderBankCard('Mừng Cưới Cô Dâu', activeBank.bride, 'bride')}
      </div>
    </section>
  );
};
