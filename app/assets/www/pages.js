(function(){
var B=window.BDU,R=B.R,T=B.T,esc=B.esc,op=R.page;
var P=function(b){return'<div class="cd nt" style="line-height:1.8">'+b+'</div>'};
var H=function(x){return'<h3 style="margin-top:8px">'+esc(x)+'</h3>'};
var LI=function(a){return'<ul style="padding-inline-start:20px">'+a.map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul>'};
var ABOUT=P(H('🎓 BDU PREMIUM')+'<p>A study app for Bahir Dar University students: notes, practice, exams and AI help in one place.</p>'+
 H('📚 Study content')+LI(['Premium Note: chapter notes by subject','Practice: chapter questions with instant answers and explanations','Mid and final exams organised by year','Subjects grouped by year and semester, with field-based access'])+
 H('🤖 AI tools (premium)')+LI(['Ask AI: detailed, step-by-step explanations with a Simple mode','Explain more simply for any answer','Chapter summary, glossary and tutor','Explanations of wrong answers and common misconceptions','AI flashcards from any topic'])+
 H('🧠 Tools')+LI(['Progress and statistics','Exam countdown and study plan','Grade planner','Scientific calculator and formula sheet','Unit converter: length, area, volume, mass, time, speed, energy, power, pressure, force, data, angle, frequency, temperature','Flashcards with spaced repetition','Weak-topic detector: finds chapters to revisit','Bookmarks and offline download'])+
 H('🎨 Personal')+LI(['Field of study and campus','Profile picture (33 choices)','Light, dark and automatic themes, with 10 colours','Accessibility mode','English and Amharic'])+
 H('💳 Payments')+LI(['Pay per subject, with a discount for several subjects','Telebirr, CBE, Bank of Abyssinia and other banks','Upload your receipt; the admin approves it in the app'])+
 H('📣 Community')+LI(['Ads board with announcements','Send feedback to the admin and read replies','App update notices']));
var PRIV=P(H('What we collect')+LI(['Phone number, full name, campus and field of study, for your account','Your password, stored in encrypted form','Study activity: chapters opened and practice scores, to show your progress','Payment records and the receipt image you upload','Feedback messages you send','A device ID, to keep one account on one phone'])+
 H('Why we use it')+LI(['To run your account, unlock your subjects and show your progress','To check payments','To answer your feedback and send app updates'])+
 H('Sharing')+LI(['We do not sell your data','Questions you ask the AI are sent to an AI service to produce the answer','Payment details are only shown to admins for checking'])+
 H('Your choices')+LI(['You can change your profile, field and avatar in the app','Ask the admin to delete your account and data']));
var TERMS=P(H('Using the app')+LI(['For personal study by enrolled students','Do not share your account or copy and redistribute the content'])+
 H('Premium and payments')+LI(['Unlocked subjects are for your account only','Admins check each payment, so approval can take time','Prices are shown in the app and may change','Send refund questions to the admin'])+
 H('AI answers')+LI(['AI answers are learning aids and may contain mistakes; check important work with your teacher','Premium is needed to use AI features'])+
 H('Accounts')+LI(['We may suspend accounts that break these terms','We may update these terms; the app will show notices']));
R.page=function(p){var k=p.k;
 if(k=='about')return{t:T('about'),h:ABOUT};
 if(k=='privacy')return{t:T('privacy'),h:PRIV};
 if(k=='terms')return{t:T('terms'),h:TERMS};
 return op(p)};
})();
