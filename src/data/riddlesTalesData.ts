import { RiddleItem, TaleItem } from '../types';

export const RIDDLES_DATA: RiddleItem[] = [
  {
    id: 'rid-1',
    riddle: 'Qizil qizcha uyda yotar, sochi esa ko\'chada yotar. U nima?',
    answer: 'Sabzi',
    emoji: '🥕',
    hint: 'U yer ostida o\'sadi, quyoncha uni yaxshi ko\'radi!',
    funFact: 'Sabzi ko\'z nuri uchun juda foydali vitaminlarga boy!'
  },
  {
    id: 'rid-2',
    riddle: 'Yozda kiyinar, qishda yechinar. U nima?',
    answer: 'Daraxt',
    emoji: '🌳',
    hint: 'Uning barglari bor, kuzda to\'kiladi.',
    funFact: 'Daraxtlar bizga nafas olish uchun toza kislorod beradi!'
  },
  {
    id: 'rid-3',
    riddle: 'Tili yo\'q, so\'zlaydi, qanoti yo\'q, dunyoni kezadi. U nima?',
    answer: 'Kitob',
    emoji: '📚',
    hint: 'Undan harflar va qiziqarli ertaklar o\'qiymiz.',
    funFact: 'Kitob o\'qigan bola eng dono va aqlli bo\'ladi!'
  },
  {
    id: 'rid-4',
    riddle: 'Qo\'lsiz, oyoqsiz eshik ochar. U nima?',
    answer: 'Shamol',
    emoji: '💨',
    hint: 'U ko\'rinmaydi, lekin daraxtlarni tebratadi.',
    funFact: 'Shamol havo harakatidan hosil bo\'ladi.'
  },
  {
    id: 'rid-5',
    riddle: 'Yum-dumaloq, o\'zi oq, toshga ursang sinadi, lekin qaynatib yesa to\'yadi. U nima?',
    answer: 'Tuxum',
    emoji: '🥚',
    hint: 'Tovuqcha qo\'yadi.',
    funFact: 'Tuxumda kuchli bo\'lish uchun ko\'p oqsil (protein) bor!'
  },
  {
    id: 'rid-6',
    riddle: 'Boshi taroq, dumi o\'roq, erta tongda qichqirar. U nima?',
    answer: 'Xo\'roz',
    emoji: '🐓',
    hint: '"Qu-qu-re-qu" deb hammamizni uyg\'otadi!',
    funFact: 'Xo\'rozlar tong otganini hammadan oldin sezadilar!'
  }
];

export const TALES_DATA: TaleItem[] = [
  {
    id: 'tale-1',
    title: 'Mehnatkash Chumolining Sabog\'i',
    icon: '🐜',
    coverColor: 'from-amber-400 to-orange-500',
    summary: 'Kichik chumolining tirishqoqligi va do\'stlariga yordami haqida ibratli ertak.',
    pages: [
      {
        text: 'Bir bor ekan, bir yo\'q ekan, yashil o\'rmonda jajji chumoli yashagan ekan. U har kuni erta tongda uyg\'onib, maktabga tayyorlanar ekan.',
        emojiScene: '🌳 🐜 ☀️',
        lesson: 'Ertalab barvaqt turish salomatlik va intizom garovidir.'
      },
      {
        text: 'Chumoli kitob o\'qishni, harflarni chizishni va hisoblashni juda yaxshi ko\'rar ekan. U do\'sti kapalakka ham hisob-kitobni o\'rgatibdi.',
        emojiScene: '🐜 📚 🦋 🌺',
        lesson: 'Bilgan narsalaringni do\'stlaring bilan bo\'lishish eng ezgu fazilat.'
      },
      {
        text: 'O\'rmon ustozi Boyqush dono chumolini eng a\'lochi o\'quvchi deb e\'tirof etib, unga yorqin oltin yulduz beribdi!',
        emojiScene: '🦉 🌟 🐜 🎓',
        lesson: 'Mehnat qilgan va o\'qigan bola har doim yuksak marralarga erishadi!'
      }
    ]
  },
  {
    id: 'tale-2',
    title: 'Aqlli Bo\'taloq va Sehrli Qalam',
    icon: '🐪',
    coverColor: 'from-yellow-400 to-amber-600',
    summary: 'Chiroyli yozishni va chizishni o\'rgangan jajji bo\'taloq sarguzashti.',
    pages: [
      {
        text: 'Keng dalalarda quvnoq Bo\'taloq yashar ekan. U tez orada birinchi sinfga borishini bilib, juda xursand bo\'libdi.',
        emojiScene: '🐪 🌾 🎒 🏫',
        lesson: 'Maktabga borish yangi do\'stlar va cheksiz bilimlar demakdir.'
      },
      {
        text: 'Bo\'taloq sehrli rangli qalamlarini olib, qog\'ozga doira, uchburchak va chiroyli uychalar chiza boshlabdi.',
        emojiScene: '🐪 ✏️ 🏠 🔺 🔴',
        lesson: 'Qalamni to\'g\'ri ushlash va rasm chizish qo\'l muskullarini mustahkamlaydi.'
      },
      {
        text: 'Bo\'taloq o\'zining rasmini onasiga sovg\'a qilibdi. Onasi uni quchoqlab, "Sen eng ajoyib o\'quvchi bo\'lasan!" deb maqtadi.',
        emojiScene: '🐪 💖 🖼️ ⭐',
        lesson: 'Ota-onani o\'z yutuqlaring va odobing bilan xushnud etish ulkan baxt.'
      }
    ]
  }
];
