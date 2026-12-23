// OWNER: ស្រិល ម៉េងទី ONLY — ហាម ភិរ៉ាក់នាន់ កែ ឬ លុប!
// TODO (ម៉េងទី): បំពេញពាក្យបកប្រែ ខ្មែរ ↔ EN តាមឯកសារ WEB_APP_TEAM_GUIDE_STYLE9.pdf
import { createContext, useContext, useState, useEffect } from 'react';

const LangContext = createContext(null);

const translations = {
  km: {
    appTitle: 'SmartAttend',
    portalTeacher: 'ផតថលគ្រូបង្រៀន',
    portalAdmin: 'ផ្ទាំងគ្រប់គ្រង Admin',
    loginTitle: 'ចូលប្រព័ន្ធ SmartAttend',
    loginSubtitle: 'សម្រាប់តែគ្រូបង្រៀន និងអ្នកគ្រប់គ្រងប្រព័ន្ធ',
    identifier: 'អ៊ីមែល លេខទូរស័ព្ទ ឬកូដបុគ្គលិក',
    password: 'ពាក្យសម្ងាត់',
    loginBtn: 'ចូលប្រព័ន្ធ',
    studentBlocked: 'គណនីសិស្សមិនអាចចូលប្រើ Web Portal បានទេ។ សូមប្រើកម្មវិធី SmartAttend Mobile App។',
    logout: 'ចាកចេញ',
    dashboard: 'ផ្ទាំងគ្រប់គ្រង',
    myClasses: 'ថ្នាក់រៀនរបស់ខ្ញុំ',
    createClass: 'បង្កើតថ្នាក់រៀនថ្មី',
    projectorQr: 'បញ្ចាំង QR វត្តមាន',
    attendanceRoster: 'បញ្ជីវត្តមាន',
    studentsDevice: 'សិស្ស និងដោះសោឧបករណ៍',
    totalClasses: 'ថ្នាក់រៀនសរុប',
    activeSessions: 'វគ្គកំពុងដំណើរការ',
    avgAttendance: 'វត្តមានមធ្យម',
    totalStudents: 'សិស្សសរុប',
    quickStartSession: 'បើកវគ្គវត្តមានថ្មី',
    inviteCode: 'កូដអញ្ជើញ',
    copyCode: 'ចម្លង',
    copied: 'បានចម្លង!',
    enableInvite: 'បើកកូដ',
    disableInvite: 'បិទកូដ',
    viewStudents: 'មើលសិស្ស',
    classCode: 'កូដថ្នាក់',
    className: 'ឈ្មោះថ្នាក់',
    description: 'ពិពណ៌នា',
    maxStudents: 'ចំនួនសិស្សអតិបរមា',
    save: 'រក្សាទុក',
    cancel: 'បោះបង់',
    selectClass: 'ជ្រើសរើសថ្នាក់រៀន',
    selectRoom: 'ជ្រើសរើសបន្ទប់',
    startSession: 'ចាប់ផ្ដើមវគ្គ',
    closeSession: 'បិទវគ្គ',
    fullscreen: 'ពេញអេក្រង់',
    exitFullscreen: 'ចេញពីពេញអេក្រង់',
    liveRoster: 'បញ្ជីវត្តមានផ្ទាល់ (រៀងរាល់ ៣ វិនាទី)',
    exportCsv: 'ទាញយក CSV',
    searchStudents: 'ស្វែងរកសិស្ស (ឈ្មោះ កូដ ឬអ៊ីមែល)...',
    resetDevice: 'ដោះសោឧបករណ៍',
    confirmResetTitle: 'បញ្ជាក់ការដោះសោឧបករណ៍',
    confirmResetBody: 'តើអ្នកប្រាកដថាចង់ដោះសោឧបករណ៍សម្រាប់សិស្សនេះមែនទេ?',
    loading: 'កំពុងផ្ទុក...',
    noData: 'មិនមានទិន្នន័យទេ',
  },
  en: {
    appTitle: 'SmartAttend',
    portalTeacher: 'Teacher Portal',
    portalAdmin: 'Admin Console',
    loginTitle: 'Sign in to SmartAttend',
    loginSubtitle: 'Authorized for Teachers and Administrators only',
    identifier: 'Email, Phone Number, or Employee Code',
    password: 'Password',
    loginBtn: 'Sign In',
    studentBlocked: 'Student accounts cannot access the Web Portal. Please use the SmartAttend Mobile App.',
    logout: 'Sign Out',
    dashboard: 'Dashboard',
    myClasses: 'My Classes',
    createClass: 'Create New Class',
    projectorQr: 'Live Projector QR',
    attendanceRoster: 'Attendance Roster',
    studentsDevice: 'Students & Device Reset',
    totalClasses: 'Total Classes',
    activeSessions: 'Active Sessions Today',
    avgAttendance: 'Average Attendance',
    totalStudents: 'Total Students',
    quickStartSession: 'Open New Attendance Session',
    inviteCode: 'Invite Code',
    copyCode: 'Copy',
    copied: 'Copied!',
    enableInvite: 'Enable Code',
    disableInvite: 'Disable Code',
    viewStudents: 'View Students',
    classCode: 'Class Code',
    className: 'Class Name',
    description: 'Description',
    maxStudents: 'Max Students',
    save: 'Save',
    cancel: 'Cancel',
    selectClass: 'Select Class',
    selectRoom: 'Select Classroom',
    startSession: 'Start Session',
    closeSession: 'Close Session',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    liveRoster: 'Live Roster (updates every 3s)',
    exportCsv: 'Export CSV',
    searchStudents: 'Search students (name, code, or email)...',
    resetDevice: 'Reset Device',
    confirmResetTitle: 'Confirm Device Reset',
    confirmResetBody: 'Are you sure you want to reset the bound device for this student?',
    loading: 'Loading...',
    noData: 'No records found',
  },
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('smartattend_lang') || 'km');

  useEffect(() => {
    localStorage.setItem('smartattend_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  

  // const changeLang = (next) => {
  //   setLang(next);
  //   localStorage.setItem('smartattend_lang', next);
  // };
  // const t = (key) => key;
  // return (
  //   <LangContext.Provider value={{ lang, setLang: changeLang, t }}>
  //     {children}
  //   </LangContext.Provider>
  // );

  const changeLang = () => setLang((prev) => {
    const next = prev === 'km' ? 'en' : 'km';
    localStorage.setItem('smartattend_lang', next);
    return next;
  });
  const t = (key) => translations[lang]?.[key] || key;

  return (
    <LangContext.Provider value={{ lang, setLang, changeLang, toggleLang: changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
