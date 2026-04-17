import { Level, Grade, ResourceType } from './types';

export const LEVELS: { value: Level; label: string }[] = [
  { value: 'primary', label: 'التعليم الابتدائي' },
  { value: 'middle', label: 'التعليم المتوسط' },
  { value: 'high', label: 'التعليم الثانوي' },
];

export const GRADES: Record<Level, { value: Grade; label: string }[]> = {
  primary: [
    { value: '1ap', label: 'السنة الأولى ابتدائي' },
    { value: '2ap', label: 'السنة الثانية ابتدائي' },
    { value: '3ap', label: 'السنة الثالثة ابتدائي' },
    { value: '4ap', label: 'السنة الرابعة ابتدائي' },
    { value: '5ap', label: 'السنة الخامسة ابتدائي' },
  ],
  middle: [
    { value: '1am', label: 'السنة الأولى متوسط' },
    { value: '2am', label: 'السنة الثانية متوسط' },
    { value: '3am', label: 'السنة الثالثة متوسط' },
    { value: '4am', label: 'السنة الرابعة متوسط' },
  ],
  high: [
    { value: '1as', label: 'السنة الأولى ثانوي' },
    { value: '2as', label: 'السنة الثانية ثانوي' },
    { value: '3as', label: 'السنة الثالثة ثانوي' },
  ],
};

export const SUBJECTS: Record<Level, string[]> = {
  primary: ['اللغة العربية', 'الرياضيات', 'اللغة الفرنسية', 'التربية الإسلامية', 'التربية العلمية', 'التربية المدنية', 'التاريخ والجغرافيا'],
  middle: ['اللغة العربية', 'الرياضيات', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'العلوم الطبيعية', 'العلوم الفيزيائية', 'التربية الإسلامية', 'التربية المدنية', 'التاريخ والجغرافيا', 'اللغة الأمازيغية'],
  high: ['اللغة العربية', 'الرياضيات', 'اللغة الفرنسية', 'اللغة الإنجليزية', 'العلوم الطبيعية', 'العلوم الفيزيائية', 'الفلسفة', 'التاريخ والجغرافيا', 'التربية الإسلامية', 'الاقتصاد', 'القانون', 'التسيير المحاسبي والمالي'],
};

export const RESOURCE_TYPES: { value: ResourceType; label: string }[] = [
  { value: 'exam', label: 'اختبارات وفروض' },
  { value: 'lesson', label: 'دروس' },
  { value: 'exercise', label: 'تمارين' },
  { value: 'summary', label: 'ملخصات' },
];
