import React, { useRef } from 'react';
import { Award, Printer, X, Star } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { Language, ThemeMode, TRANSLATIONS } from '../utils/i18n';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  theme: ThemeMode;
  childName: string;
  childAge: number;
  score: number;
  total: number;
  certificateId?: string;
  dateStr?: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  language,
  theme,
  childName,
  childAge,
  score,
  total,
  certificateId = `NG-${Math.floor(1000 + Math.random() * 9000)}`,
  dateStr = new Date().toLocaleDateString()
}) => {
  const certRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[language];
  const isDark = theme === 'dark';

  if (!isOpen) return null;

  const percentage = Math.round((score / total) * 100);
  let gradeText = language === 'ru' ? "ОТЛИЧНЫЙ УРОВЕНЬ" : language === 'en' ? "EXCELLENT GRADE" : "A'LO DARAJA";
  let gradeBadge = language === 'ru' ? "🏆 ЮНЫЙ ОТЛИЧНИК" : language === 'en' ? "🏆 BRILLIANT SCHOLAR" : "🏆 BILIMDON O'QUVCHI";

  if (percentage >= 90) {
    gradeText = language === 'ru' ? "ВЫСШИЙ БАЛЛ (100%)" : language === 'en' ? "TOP SCORE (100%)" : "A'LO DARAJA (100%)";
    gradeBadge = language === 'ru' ? "🌟 ЗОЛОТОЙ ДИПЛОМ" : language === 'en' ? "🌟 GOLDEN STAR" : "🌟 OLTIN BILIMDON";
  } else if (percentage >= 70) {
    gradeText = language === 'ru' ? "ХОРОШИЙ УРОВЕНЬ" : language === 'en' ? "GOOD GRADE" : "YAXSHI DARAJA";
    gradeBadge = language === 'ru' ? "⭐ СПОСОБНЫЙ УЧЕНИК" : language === 'en' ? "⭐ SKILLED LEARNER" : "⭐ MAHORATLI O'QUVCHI";
  } else {
    gradeText = language === 'ru' ? "АКТИВНЫЙ УЧАСТНИК" : language === 'en' ? "ACTIVE PARTICIPANT" : "FAOL QATNASHCHI";
    gradeBadge = language === 'ru' ? "🌱 СТАРАТЕЛЬНЫЙ МАЛЫШ" : language === 'en' ? "🌱 BUDDING EXPLORER" : "🌱 INTILUVCHAN BOLAJON";
  }

  const handlePrint = () => {
    soundManager.playPop();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className={`rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border-4 relative my-auto ${
        isDark ? 'bg-slate-900 border-amber-500 text-white' : 'bg-white border-amber-300 text-slate-800'
      }`}>
        
        {/* Modal Top bar */}
        <div className="bg-amber-500 text-white px-4 py-3 flex items-center justify-between no-print">
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <Award className="w-5 h-5 text-yellow-200" />
            <span>{t.diplomaTitle}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t.printBtn}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Canvas */}
        <div ref={certRef} className="p-6 sm:p-10 bg-gradient-to-b from-amber-50/80 via-white to-amber-50/80 text-slate-900 relative">
          
          {/* Ornate border frame */}
          <div className="border-4 border-double border-amber-400 rounded-2xl p-6 sm:p-8 text-center relative bg-white/90 shadow-inner">
            
            {/* Corner decorations */}
            <div className="absolute top-2 left-2 text-amber-500 text-xl font-serif">✦</div>
            <div className="absolute top-2 right-2 text-amber-500 text-xl font-serif">✦</div>
            <div className="absolute bottom-2 left-2 text-amber-500 text-xl font-serif">✦</div>
            <div className="absolute bottom-2 right-2 text-amber-500 text-xl font-serif">✦</div>

            {/* Header / Logo */}
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-3xl">🎓</span>
              <span className="font-['Fredoka',sans-serif] font-bold text-xl sm:text-2xl text-amber-700">
                NAJOT GAMES
              </span>
              <span className="text-3xl">🌟</span>
            </div>

            <div className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">
              {language === 'ru' ? 'Академия дошкольного образования и знаний' : language === 'en' ? 'Preschool Learning & Skills Academy' : 'Maktabgacha Ta\'lim va Bilimlar Akademiyasi'}
            </div>

            {/* Diploma Title */}
            <h1 className="font-['Fredoka',sans-serif] text-3xl sm:text-4xl font-extrabold text-amber-900 tracking-wide mb-3">
              {language === 'ru' ? 'ПОЧЁТНЫЙ ДИПЛОМ' : language === 'en' ? 'HONORARY DIPLOMA' : 'FAXRIY DIPLOM'}
            </h1>

            <p className="text-slate-600 text-xs sm:text-sm italic mb-4">
              {t.diplomaDesc}
            </p>

            {/* Child's Name */}
            <div className="inline-block border-b-4 border-amber-500 px-8 py-1 mb-4">
              <span className="font-['Fredoka',sans-serif] text-2xl sm:text-3xl font-extrabold text-slate-900">
                {childName || (language === 'ru' ? 'Малыш' : language === 'en' ? 'Champion' : 'Bolajon')}
              </span>
            </div>

            {/* Test result details */}
            <p className="text-slate-700 text-xs sm:text-sm max-w-lg mx-auto mb-6 leading-relaxed">
              {language === 'ru' 
                ? `Успешно прошёл тесты по грамоте, математике, логике и ответил правильно на ${score} из ${total} вопросов!`
                : language === 'en'
                ? `Successfully completed the school readiness test and scored ${score} out of ${total} questions correctly!`
                : `Alifbo, Matematika va Mantiqiy sinovlardan muvaffaqiyatli o'tib, ${total} ta savoldan ${score} tasiga to'g'ri javob berdi!`}
            </p>

            {/* Badge & Rating pill */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-300 text-amber-900 px-5 py-2 rounded-2xl font-black text-sm mb-6 shadow-xs">
              <span>{gradeBadge}</span>
              <span>•</span>
              <span>{gradeText}</span>
            </div>

            {/* Signatures & Seal */}
            <div className="grid grid-cols-3 items-end pt-4 border-t border-amber-200 mt-2 text-xs">
              <div className="text-left">
                <div className="text-slate-400 font-medium">{language === 'ru' ? 'Дата:' : language === 'en' ? 'Date:' : 'Sana:'}</div>
                <div className="font-bold text-slate-700">{dateStr}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">ID: {certificateId}</div>
              </div>

              {/* Gold Seal */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 border-2 border-amber-600 flex items-center justify-center text-white shadow-md">
                  <div className="text-center">
                    <Star className="w-5 h-5 mx-auto fill-white" />
                    <span className="text-[8px] font-black tracking-tighter block uppercase">NAJOT</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-slate-400 font-medium">{language === 'ru' ? 'Педагог:' : language === 'en' ? 'Lead Educator:' : 'Bosh Pedagog:'}</div>
                <div className="font-serif italic font-bold text-slate-800 text-sm">Najot Games Edu</div>
                <div className="text-[10px] text-emerald-600 font-bold">✓ {language === 'ru' ? 'Подтверждено' : language === 'en' ? 'Verified' : 'Tasdiqlangan'}</div>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Bottom buttons */}
        <div className={`p-4 border-t flex flex-wrap items-center justify-between gap-3 no-print ${
          isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-amber-50/80 border-amber-200 text-slate-600'
        }`}>
          <div className="text-xs">
            💡 {language === 'ru' ? 'Вы можете распечатать диплом и повесить его на стену!' : language === 'en' ? 'You can print this diploma and hang it up!' : 'Diplomni chop etib xonangizga osib qo\'yishingiz mumkin!'}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{t.printBtn}</span>
            </button>
            <button
              onClick={onClose}
              className={`font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all cursor-pointer ${
                isDark ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
              }`}
            >
              {t.closeBtn}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
