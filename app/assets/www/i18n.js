window.I18N = {
  lang: localStorage.getItem('bdu_lang') || 'en',
  dict: {
    en: {
      appName: "BDU PREMIUM",
      welcomeTitle: "Bahir Dar University Premium Study",
      welcomeSub: "Access verified departmental notes, step-by-step exam solutions, and offline-first tools.",
      login: "Log In",
      createAccount: "Create Account",
      phonePlaceholder: "Phone Number (e.g., 09...)",
      fullName: "Full Name",
      campus: "Campus",
      fieldOfStudy: "Field of Study",
      selectCampus: "Select your campus",
      selectField: "Select your field",
      continueBtn: "Continue",
      back: "Back",
      exitConfirm: "Press back again to exit.",
      home: "Home",
      notes: "Notes",
      exams: "Exams",
      profile: "Profile",
      menu: "Menu",
      noticeBoard: "Notice Board",
      updates: "Check for Updates",
      about: "About & Contact",
      adminPanel: "Admin Panel",
      logout: "Log Out",
      free: "FREE",
      premium: "PREMIUM",
      unlockSubject: "Unlock Subject",
      sendApproval: "Send for Approval",
      total: "Total",
      discount: "Discount",
      subtotal: "Subtotal"
    },
    am: {
      appName: "ቢዲዩ ፕሪሚየም",
      welcomeTitle: "ባህር ዳር ዩኒቨርሲቲ የፕሪሚየም ጥናት",
      welcomeSub: "የተረጋገጡ የትምህርት ማስታወሻዎችን፣ ደረጃ በደረጃ የፈተና መልሶችን እና ከመስመር ውጭ መሳሪያዎችን ያግኙ።",
      login: "ግባ",
      createAccount: "አካውንት ፍጠር",
      phonePlaceholder: "ስልክ ቁጥር (ምሳሌ 09...)",
      fullName: "ሙሉ ስም",
      campus: "ካምፓስ",
      fieldOfStudy: "የትምህርት ዘርፍ",
      selectCampus: "ካምፓስዎን ይምረጡ",
      selectField: "የትምህርት ዘርፍዎን ይምረጡ",
      continueBtn: "ቀጥል",
      back: "ተመለስ",
      exitConfirm: "ለመውጣት አንዴ እዚህ ይጫኑ።",
      home: "መነሻ",
      notes: "ማስታወሻዎች",
      exams: "ፈተናዎች",
      profile: "መገለጫ",
      menu: "ምናሌ",
      noticeBoard: "የማስታወሻ ሰሌዳ",
      updates: "ዝማኔዎችን ፈልግ",
      about: "ስለ እኛ እና እውቂያ",
      adminPanel: "የአስተዳዳሪ ፓነል",
      logout: "ውጣ",
      free: "ነፃ",
      premium: "ፕሪሚየም",
      unlockSubject: "ርዕሱን ክፈት",
      sendApproval: "ለማጽደቅ ላክ",
      total: "አጠቃላይ",
      discount: "ቅናሽ",
      subtotal: "ንዑስ ድምር"
    }
  },
  set(l) {
    if (this.dict[l]) {
      this.lang = l;
      localStorage.setItem('bdu_lang', l);
      document.documentElement.setAttribute('lang', l);
      window.dispatchEvent(new CustomEvent('langchange', { detail: l }));
    }
  },
  t(key) {
    const d = this.dict[this.lang] || this.dict.en;
    return d[key] || this.dict.en[key] || key;
  }
};
document.documentElement.setAttribute('lang', window.I18N.lang);
