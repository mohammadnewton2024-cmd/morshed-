
export enum RegisterType {
  CASE_RECORD = 'case_record',
  CASE_KEY = 'case_key',
  GIFTED = 'gifted',
  LATE_ACHIEVERS = 'late_achievers',
  ABSENTEES = 'absentees',
  HEALTH = 'health',
  PARENT_LOSS = 'parent_loss',
  COUNSELING_SESSION = 'counseling_session',
  ANNUAL_PLAN = 'annual_plan',
  DAILY_PLAN = 'daily_plan',
  DAILY_ACTIVITY = 'daily_activity',
  REPORTS = 'reports'
}

export interface CaseRecord {
  id: string;
  // 1- معلومات عن الهوية
  studentCode: string; // أ- رمز الطالب
  birthDate: string;   // ب- تاريخ الولادة
  parentCode: string;  // ت- رمز ولي الأمر
  parentJob: string;   // ث- المهنة
  familySize: string;  // ج- عدد افراد الأسرة
  siblingsCount: string; // ح- عدد الاخوة
  siblingsOrder: string; // خ- ترتيب بين أخوته
  livesWith: string;   // د- يعيش الطالب مع
  
  // 2- تاريخ تسجيل الحالة
  registrationDate: string;
  caseSource: string; // أ - مصدر الحالة
  
  // 3- نوع الحالة
  caseType: string;
  
  // 4- تاريخ مراجعة الطالب للمرشد
  visit1: string; // أ- تاريخ المرة الاولى
  visit2: string; // ب- تاريخ المرة الثانية
  visit3: string; // ج- تاريخ المرة الثالثة
  visit4: string; // د- تاريخ المرة الرابعة
  
  // 5- الحالة
  initialCaseDate: string; // أ - تاريخ الحالة الأولى
  caseSummary: string;     // ب - موجز عنها
  
  // 6- البرنامج العلاجي المقترح
  treatmentGoal: string;   // أ - الهدف
  treatmentProcedures: string; // ب - الإجراءات الارشادية
  
  // 7- ملاحظات المرشد عن تطوير الحالة
  followUpNotes: string;   // أ- الملاحظات المتابعة
  followUpDateTime: string; // ب- اليوم والتاريخ
  
  // 8 - تاريخ انتهاء الحالة في
  endDate: string;         // أ- تاريخ انتهاء الحالة في
  sessionsCount: string;   // ب- عدد الجلسات التي استغرقتها الحالة
}

export interface CaseKey {
  id: string;
  code: string;         // 1- الرمز
  studentName: string;  // 2- اسم الطالب
  gradeSection: string; // 3- الصف والشعبة
  caseType: string;     // 4- نوع الحالة
  reviewDate: string;   // 5- تاريخ المراجعة
  notes: string;        // 6- الملاحظات
}

export interface GiftedStudent {
  id: string;
  name: string;             // 1- اسم الطالب
  photo?: string;           // 2- صورة الطالب
  gradeSection: string;     // 3- الصف والشعبة
  address: string;          // 4- العنوان
  giftType: string;         // 5- نوع التفوق او الموهبة
  providedServices: string; // 6- الخدمات التي قدمها المرشد
  vocationalGuidance: string; // 7- التوجيه المهني
  problems: string;         // 8- المشكلات
  adaptiveBehavior: string; // 9- السلوك التوافقي
  procedures: string;       // 10- الإجراءات
  evaluationFollowUp: string; // 11- التقويم والمتابعة
}

export interface LateAchiever {
  id: string;
  name: string;             // 1- اسم الطالب
  gradeSection: string;     // 2- الصف والشعبة
  latenessType: string;     // 3- نوع التأخر
  latenessReason: string;   // 4- سبب التأخر
  procedures: string;       // 5- الإجراءات
  evaluationFollowUp: string; // 6- التقويم والمتابعة
}

export interface Absentee {
  id: string;
  name: string;             // 1- اسم الطالب
  gradeSection: string;     // 2- الصف والشعبة
  absenceType: string;      // 3- نوع الغياب (هروب، تأخر، غياب بعذر، غياب، بدون عذر)
  absenceReason: string;    // 4- سبب الغياب
  procedures: string;       // 5- الإجراءات
  evaluationFollowUp: string; // 6- التقويم والمتابعة
}

export interface HealthStatus {
  id: string;
  name: string;             // 1- اسم الطالب
  photo?: string;           // 2- صورة الطالب
  gradeSection: string;     // 3- الصف والشعبة
  address: string;          // 4- عنوانه
  phone: string;            // 5- الهاتف
  diseaseType: string;      // 6- نوع المرض
  diseaseImpact: string;    // 7- مدى تطور المرض وتأثيره
  procedures: string;       // 8- الإجراءات
  evaluationFollowUp: string; // 9- التقويم والمتابعة
}

export interface ParentLoss {
  id: string;
  name: string;             // 1- اسم الطالب
  photo?: string;           // 2- صورة الطالب
  gradeSection: string;     // 3- الصف والشعبة
  address: string;          // 4- العنوان
  lossType: string;         // 5- نوع الفقدان (طلاق، وفاة، هجر، استشهاد، اخرى)
  livesWith: string;        // 6- الطالب يعيش مع
  parentGuardian: string;   // 7- ولي امر الطالب
  levelBeforeLoss: string;  // 8- مستوى الطالب العلمي قبل الفقدان
  levelAfterLoss: string;   // 9- مستوى الطالب العلمي بعد الفقدان
  studentBehavior: string;  // 10- سلوك الطالب ومواظبته
  procedures: string;       // 11- الإجراءات
  evaluationFollowUp: string; // 12- التقويم والمتابعة
}

export interface CounselingSession {
  id: string;
  title: string;               // 1- عنوان الجلسة
  generalGoal: string;         // 2- الهدف العام
  specificGoals: string;       // 3- الاهداف الخاصة
  activitiesStrategies: string; // 4- الانشطة والستراتجيات
  beneficiary: string;         // 5- المستفيد من الجلسة
  date: string;                // 6- تاريخ الجلسة
  evaluationFollowUp: string;  // 7- التقويم والمتابعة
}

export interface AnnualPlan {
  id: string;
  september: string;
  october: string;
  november: string;
  december: string;
  january: string;
  february: string;
  march: string;
  april: string;
  may: string;
  planFile?: string; // زر اضافة خطة
}

export interface DailyPlan {
  id: string;
  day: string;             // 1- اليوم
  date: string;            // 2- التاريخ (يوم وشهر وسنة)
  activityTopic: string;   // 3- النشاط او الموضوع
  goal: string;            // 4- الهدف
  procedures: string;      // 5- الإجراءات
  time: string;            // 6- الوقت
  responsible: string;     // 7- المسؤول عن التنفيذ
}

export interface DailyActivity {
  id: string;
  day: string;             // 1- اليوم
  date: string;            // 2- التاريخ
  activityTopic: string;   // 3- النشاط او الموضوع
  procedures: string;      // 4- الإجراءات
  time: string;            // 5- الوقت
  responsible: string;     // 6- المسؤول عن التنفيذ
}

export interface ReportsRecord {
  id: string;
  quarterlyReport?: string; // 1- التقرير الفصلي
  annualResearch?: string;   // 2- البحث السنوي
  otherReports?: string;     // 3- تقارير اخرى
}
