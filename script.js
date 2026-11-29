(function(){
'use strict';
/* snapshot of the pristine page (used by "download updated file") */
const SRC_HTML='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
const $=id=>document.getElementById(id);
const LS_CFG='atelier_cfg_v1',LS_LANG='atelier_lang',SS_AUTH='atelier_admin_ok',LS_LOCK='atelier_lock';
const lsGet=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(_){return false}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(_){}};
const ssGet=k=>{try{return sessionStorage.getItem(k)}catch(_){return null}};
const ssSet=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(_){}};
const ssDel=k=>{try{sessionStorage.removeItem(k)}catch(_){}};
const clone=o=>JSON.parse(JSON.stringify(o));

/* ================= TEXTS (fa / en) ================= */
const I18N={
fa:{
brand:'آتلیه‌ی هنر میکاپ',menu_open:'باز کردن منو',menu_close:'بستن منو',nav_aria:'منوی سایت',close:'بستن',
m_book:'رزرو نوبت',m_port:'نمونه کار میکاپ',
about_h:'درباره‌ی آتلیه',about_p:'آتلیه با تمرکز بر میکاپ عروس، مجلسی و روزمره، فضایی گرم و صمیمی فراهم کرده تا هر نوبت، تجربه‌ای دلپذیر و هنری باشد.',
guide_h:'راهنمای رزرو نوبت',n1:'۱',n2:'۲',n3:'۳',
g1:'روز و بازه‌ی زمانی مناسب خودت را از بخش نوبت‌دهی انتخاب کن.',g2:'با شماره‌ی زیر تماس بگیر یا پیام بده تا نوبتت نهایی شود.',g3:'۱۰ الی ۲۰ دقیقه زودتر از وقت نوبت در آتلیه حاضر شو تا بدون عجله شروع کنیم.',
contact_h:'تماس با ما',map_hint:'(مشاهده روی نقشه)',aria_ig:'اینستاگرام',aria_wa:'واتساپ',aria_sms:'پیامک',
port_title:'نمونه کارهای میکاپ',no_items:'هنوز نمونه‌کاری اضافه نشده است.',vid_err:'این ویدئو قابل پخش نیست. لینک مستقیم mp4 یا یوتیوب لازم است.',
bk_title:'رزرو نوبت',notes_h:'نکات مهم پیش از رزرو',
note1:'دوست عزیزم در صورت کنسلی، بیعانه شما سوخت می شود',note2:'در صورت بروز مشکل و یا تأخیر، حتما با آتلیه هماهنگ شوید',note3:'حتما ۱۰ الی ۲۰ دقیقه قبل زودتر از وقتِ نوبت در آتلیه حضور داشته باشید',note4:'مبلغ کمتر از ۵۰۰ هزار تومان برای بیعانه قابل ثبت شدن نیست',
pick_day:'روز هفته‌ی مورد نظرت را انتخاب کن',bk_form:'ثبت نوبت — {d} ({h})',f_date:'تاریخ نوبت',
hol_note:'بَهایِ خدمات در روزهای تعطیل ۵۰ درصد بیشتر می باشد',f_name:'نام و نام خانوادگی',f_phone:'شماره تماس',ph_phone:'۰۹۱۲۳۴۵۶۷۸۹',
f_svc:'خدمات مورد نیاز',f_amt:'مبلغ بیعانه (تومان)',ph_amt:'حداقل ۵۰۰٬۰۰۰ تومان',pay_btn:'واریز بیعانه و ثبت نوبت',
bk_list:'نوبت‌های ثبت‌شده',no_bk:'هنوز نوبتی ثبت نشده است.',
err_amt:'مبلغ کمتر از ۵۰۰ هزار تومان برای بیعانه قابل ثبت شدن نیست',err_phone:'شماره تماس معتبر نیست',
closed:'بسته',hol_tag:'تعطیل',hol_par:' (تعطیل)',toman:'تومان',dep:'بیعانه',tel:'تماس',booked_at:'زمان ثبت نوبت',at_time:'ساعت',
svc1:'میکاپ عروس',svc2:'میکاپ مجلسی',svc3:'میکاپ روزمره و طبیعی',svc4:'میکاپ عکاسی و فیلم‌برداری',
heart_title:'حرف های دلی شما',heart_hero:'دوست خوبم، نظر و پیشنهاد قشنگت رو برام بنویس',f_hname:'نام',f_hmsg:'نظر یا پیشنهادت',
h_submit:'ثبت نظر',h_list:'نظرات شما',h_err:'لطفاً نام و نظرت را بنویس',
seed_name:'یکی از عروس‌ها',seed_msg:'وارد آتلیه که شدم استرس عروسی‌ام کامل از بین رفت؛ فضا آنقدر آرام بود که انگار برای خودم وقت گذاشته بودم، نه فقط یک آرایش.',
pay_title:'پرداخت بیعانه',pay_amt:'مبلغ بیعانه: ',pay_demo:'این بخش نمایشی است و باید به درگاه پرداخت واقعی وصل شود. نوبت فقط پس از پرداخت موفق ثبت می‌شود.',pay_ok:'پرداخت موفق',pay_no:'انصراف',
h_t1:'همراه با من،',h_acc:'زیباترینِ',h_t2:'خودت باش',h_sub:'در فضایی گرم و دنج، با دستانی که به زیبایی طبیعی‌ات احترام می‌گذارند؛ هر نوبت، لحظه‌ای برای خودت باشد.',palette_cap:'پالت رنگیِ الهام‌بخش',
why_eb:'فلسفه‌ی ما',why_h:'چرا ما را انتخاب می‌کنند؟',why_p:'ما باور داریم میکاپ فقط پوشاندن نیست؛ هنریست برای نمایان کردن همان زیبایی که همیشه داشته‌ای.',
v1_h:'دستانی آرام و دقیق',v1_p:'هر حرکت با حوصله و توجه به ویژگی‌های چهره‌ی تو انجام می‌شود، نه بر اساس یک الگوی ثابت.',
v2_h:'محصولات درجه‌یک',v2_p:'از برندهای معتبر و متناسب با نوع پوست استفاده می‌شود تا نتیجه‌ای ماندگار و سالم داشته باشی.',
v3_h:'فضایی خصوصی و دنج',v3_p:'آتلیه‌ای آرام، دور از عجله، فقط برای تو؛ جایی که می‌توانی نفس بکشی و لذت ببری.',
sv_eb:'خدمات',sv_h:'هنر میکاپ، برای هر لحظه‌ی زندگی‌ات',sv_p:'از عروسی تا یک عصر ساده؛ برای هر مناسبت، سبکی متناسب با روحیه‌ی خودت طراحی می‌شود.',
sc1:'طراحی چهره‌ای ماندگار و ظریف برای مهم‌ترین روز زندگی‌ات، هماهنگ با لباس و حس‌وحال جشن.',
sc2:'درخشش و جذابیتی متناسب با نور مجلس، بدون سنگینی؛ برای شب‌هایی که باید بدرخشی.',
sc3:'پوستی یکدست و صورتی خستگی‌نگرفته برای روزهای شلوغ کاری یا یک قرار دوستانه.',
sc4:'طراحی متناسب با نور دوربین و لنز، برای نتیجه‌ای بی‌نقص روی عکس و فیلم.',
cta_h:'آماده‌ای زیباترینِ خودت باشی؟',cta_p:'همین حالا روز و ساعت مناسبت را انتخاب کن و نوبتت را رزرو کن.',
heart_p:'نظر و پیشنهاد قشنگت رو برام بنویس؛ خوشحال می‌شم بخونمش.',footer:'آتلیه‌ی هنر میکاپ · اصفهان',
/* admin */
a_wa:'شماره‌ی واتساپ (اگر با شماره‌ی تماس فرق دارد)',a_soc_h:'لینک شبکه‌های اجتماعی',a_soc_hint:'هر شبکه‌ی اجتماعی دیگری (تلگرام، یوتیوب، تیک‌تاک و...) را با نام و لینک اضافه کن تا در منوی سایت نمایش داده شود.',a_soc_add:'+ افزودن شبکه‌ی اجتماعی',a_soc_label:'نام (مثلاً تلگرام)',a_soc_url:'لینک',a_col_h:'رنگ‌های سایت',a_col_hint:'رنگ اصلی دکمه‌ها و عنوان‌ها و رنگ مکمل آن‌ها را تغییر بده.',a_col_main:'رنگ اصلی',a_col_soft:'رنگ مکمل',a_col_reset:'بازگشت به رنگ‌های پیش‌فرض',a_title:'پنل مدیریت',a_login_h:'ورود به پنل مدیریت',a_setup_h:'ساخت رمز عبور مدیر',a_pw:'رمز عبور',a_pw2:'تکرار رمز عبور',
a_login:'ورود',a_setup_btn:'ذخیره‌ی رمز و ورود',a_cancel:'انصراف',a_setup_note:'اولین بار است که پنل را باز می‌کنی. یک رمز عبور مخصوص خودت بساز (حداقل ۸ نویسه).',
a_login_note:'فقط مدیر سایت اجازه‌ی ورود دارد.',a_bad:'رمز عبور نادرست است',a_lock:'تلاش‌های ناموفق زیاد بود. {s} ثانیه صبر کن.',a_short:'رمز باید حداقل ۸ نویسه باشد',a_mismatch:'تکرار رمز یکسان نیست',
a_t_images:'تصویر اصلی',a_t_gallery:'نمونه کارها',a_t_texts:'متن‌ها',a_t_info:'تماس و ساعت کار',a_t_data:'نوبت‌ها و نظرات',a_t_site:'تنظیمات سایت',
a_hero_h:'تصویر پس‌زمینه‌ی صفحه‌ی اصلی (هیرو)',a_url:'لینک تصویر',a_url_hint:'لینک مستقیم عکس را بگذار (معمولاً با پسوند .jpg یا .png یا .webp تمام می‌شود). خالی بگذاری، تصویر پیش‌فرض نمایش داده می‌شود.',
a_load_err:'این لینک بارگذاری نشد',
a_gal_h:'مدیریت نمونه کارها',a_gal_hint:'عکس یا ویدئو اضافه، حذف یا جابه‌جا کن. برای ویدئو لینک مستقیم mp4 یا لینک یوتیوب بگذار.',a_add:'+ افزودن مورد جدید',
a_type:'نوع',a_t_image:'عکس',a_t_video:'ویدئو',a_media_url:'لینک عکس / ویدئو',a_poster:'لینک تصویر کاور ویدئو (اختیاری)',a_cap_fa:'توضیح فارسی',a_cap_en:'توضیح انگلیسی',
a_default:'پیش‌فرض',a_default_ph:'پیش‌فرض (خالی بگذار)',a_del:'حذف',
a_texts_h:'ویرایش متن‌های سایت',a_texts_hint:'خالی بگذار تا متن پیش‌فرض نمایش داده شود.',a_fa:'فارسی',a_en:'انگلیسی',
a_contact_h:'اطلاعات تماس',a_phone:'شماره تماس',a_insta:'آیدی اینستاگرام (بدون @)',a_addr_fa:'آدرس (فارسی)',a_addr_en:'آدرس (انگلیسی)',a_map:'عبارت جستجو برای نقشه‌ی گوگل',
a_hours_h:'ساعت کاری',a_open:'شروع',a_close:'پایان',a_off:'بسته',
a_hol_h:'روزهای تعطیل اضافه',a_hol_hint:'هر خط یک تاریخ میلادی مثل 2026-12-25. در این روزها پیام «۵۰ درصد گران‌تر» نمایش داده می‌شود. جمعه‌ها و تعطیلات رسمی ثابت از قبل لحاظ شده‌اند.',
a_bk_h:'نوبت‌های ثبت‌شده',a_ht_h:'نظرات ثبت‌شده',a_none:'موردی نیست',a_clear_all:'پاک کردن همه',a_data_note:'نوبت‌ها و نظرها در حافظه‌ی مرورگرِ هر دستگاه ذخیره می‌شوند و فقط همان‌جا دیده می‌شوند.',a_sure:'مطمئنی؟',
a_deflang:'زبان پیش‌فرض سایت',a_pub_h:'انتشار تغییرات برای همه‌ی بازدیدکنندگان',
a_pub_p:'«ثبت» تغییرات را در همین مرورگر اعمال می‌کند. برای اینکه بقیه‌ی بازدیدکنندگان هم ببینند، این دکمه را بزن، فایل HTML به‌روز را دانلود کن و روی هاست جای فایل قبلی بگذار.',a_dl:'دانلود فایل HTML به‌روز',
a_pw_h:'تغییر رمز عبور',a_cur:'رمز فعلی',a_new:'رمز جدید (حداقل ۸ نویسه)',a_change:'تغییر رمز',a_pw_ok:'رمز تغییر کرد',
a_forgot:'اگر رمز را فراموش کردی: در فایل HTML بخش auth داخل baked-config را پاک کن و فایل را دوباره بارگذاری کن، سپس داده‌های سایت را در مرورگر پاک کن.',
a_reset_h:'بازگشت به تنظیمات اولیه',a_reset:'حذف همه‌ی تغییرات این مرورگر',a_reset_ok:'بازنشانی شد',
a_save:'ثبت و بازگشت به سایت',a_exit:'خروج',a_discard:'بستن بدون ذخیره',a_saved:'ذخیره شد ✓',a_dl_ok:'فایل دانلود شد ✓',
k_h_t1:'عنوان اصلی – خط اول',k_h_acc:'عنوان اصلی – کلمه‌ی رنگی',k_h_t2:'عنوان اصلی – ادامه',k_h_sub:'زیرعنوان صفحه‌ی اصلی',k_about_p:'درباره‌ی آتلیه (منو)',
k_why_h:'عنوان بخش فلسفه',k_why_p:'توضیح بخش فلسفه',k_sv_h:'عنوان بخش خدمات',k_sv_p:'توضیح بخش خدمات',k_cta_h:'عنوان بنر رزرو',k_cta_p:'توضیح بنر رزرو',k_heart_p:'توضیح بخش نظرات',k_footer:'متن پایین سایت'
},
en:{
brand:'Makeup Art Atelier',menu_open:'Open menu',menu_close:'Close menu',nav_aria:'Site menu',close:'Close',
m_book:'Book an appointment',m_port:'Makeup portfolio',
about_h:'About the atelier',about_p:'Focused on bridal, evening and everyday makeup, the atelier offers a warm, welcoming space so that every appointment feels pleasant and artful.',
guide_h:'How to book',n1:'1',n2:'2',n3:'3',
g1:'Pick a day and time slot that suits you in the booking section.',g2:'Call or message the number below to confirm your appointment.',g3:'Arrive 10–20 minutes early so we can begin without any rush.',
contact_h:'Contact us',map_hint:'(view on map)',aria_ig:'Instagram',aria_wa:'WhatsApp',aria_sms:'SMS',
port_title:'Makeup portfolio',no_items:'No portfolio items yet.',vid_err:'This video cannot be played. A direct mp4 or YouTube link is required.',
bk_title:'Book an appointment',notes_h:'Important notes before booking',
note1:'Dear guest, if you cancel, your deposit will be forfeited',note2:'In case of any problem or delay, please coordinate with the atelier',note3:'Please arrive 10–20 minutes before your appointment time',note4:'Deposits below 500,000 Toman cannot be accepted',
pick_day:'Choose your preferred weekday',bk_form:'Book — {d} ({h})',f_date:'Appointment date',
hol_note:'Service prices are 50% higher on public holidays',f_name:'Full name',f_phone:'Phone number',ph_phone:'09123456789',
f_svc:'Service required',f_amt:'Deposit amount (Toman)',ph_amt:'Minimum 500,000 Toman',pay_btn:'Pay deposit & book',
bk_list:'Booked appointments',no_bk:'No appointments booked yet.',
err_amt:'Deposits below 500,000 Toman cannot be accepted',err_phone:'Invalid phone number',
closed:'Closed',hol_tag:'Holiday',hol_par:' (holiday)',toman:'Toman',dep:'Deposit',tel:'Phone',booked_at:'Booked at',at_time:'at',
svc1:'Bridal makeup',svc2:'Evening & party makeup',svc3:'Everyday natural makeup',svc4:'Photo & video makeup',
heart_title:'Your heartfelt words',heart_hero:'Dear friend, write me your lovely thoughts and suggestions',f_hname:'Name',f_hmsg:'Your comment or suggestion',
h_submit:'Submit',h_list:'Your comments',h_err:'Please enter your name and comment',
seed_name:'One of our brides',seed_msg:'The moment I walked into the atelier my wedding stress melted away; it was so calm it felt like I had set aside time just for myself, not only for makeup.',
pay_title:'Deposit payment',pay_amt:'Deposit amount: ',pay_demo:'This is a demo step and must be connected to a real payment gateway. An appointment is only recorded after a successful payment.',pay_ok:'Payment successful',pay_no:'Cancel',
h_t1:'With me, be the',h_acc:'most beautiful',h_t2:'you',h_sub:'In a warm, cozy space, with hands that respect your natural beauty — let every appointment be a moment just for you.',palette_cap:'An inspiring colour palette',
why_eb:'Our philosophy',why_h:'Why do clients choose us?',why_p:'We believe makeup is not about covering up; it is an art of revealing the beauty you have always had.',
v1_h:'Calm, precise hands',v1_p:'Every stroke is made patiently and tailored to your features, never from a fixed template.',
v2_h:'Premium products',v2_p:'Trusted brands matched to your skin type, for a long-lasting and healthy result.',
v3_h:'A private, cozy space',v3_p:'A quiet atelier, free from rush and made only for you — a place to breathe and enjoy.',
sv_eb:'Services',sv_h:'The art of makeup, for every moment of your life',sv_p:'From a wedding to a simple evening out; for every occasion, a style designed around you.',
sc1:'A delicate, long-lasting look for the most important day of your life, matched to your gown and the mood of the celebration.',
sc2:'Glow and charm made for evening lighting, without heaviness — for nights you are meant to shine.',
sc3:'Even skin and a fresh, rested face for busy workdays or a casual get-together.',
sc4:'Designed for camera light and lenses, for a flawless result in photos and on film.',
cta_h:'Ready to be your most beautiful self?',cta_p:'Choose your day and time right now and book your appointment.',
heart_p:'Write me your lovely thoughts and suggestions — I would be happy to read them.',footer:'Makeup Art Atelier · Isfahan',
a_wa:'WhatsApp number (if different from phone)',a_soc_h:'Social media links',a_soc_hint:'Add any other social network (Telegram, YouTube, TikTok…) with a name and link; it appears in the site menu.',a_soc_add:'+ Add social link',a_soc_label:'Name (e.g. Telegram)',a_soc_url:'Link',a_col_h:'Site colours',a_col_hint:'Change the main colour of buttons and headings and its companion colour.',a_col_main:'Main colour',a_col_soft:'Companion colour',a_col_reset:'Reset to default colours',a_title:'Admin panel',a_login_h:'Admin login',a_setup_h:'Create admin password',a_pw:'Password',a_pw2:'Repeat password',
a_login:'Log in',a_setup_btn:'Save password & enter',a_cancel:'Cancel',a_setup_note:'This is your first time opening the panel. Create a password only you know (at least 8 characters).',
a_login_note:'Only the site owner may enter.',a_bad:'Wrong password',a_lock:'Too many failed attempts. Wait {s} seconds.',a_short:'Password must be at least 8 characters',a_mismatch:'Passwords do not match',
a_t_images:'Hero image',a_t_gallery:'Portfolio',a_t_texts:'Texts',a_t_info:'Contact & hours',a_t_data:'Bookings & comments',a_t_site:'Site settings',
a_hero_h:'Home page (hero) background image',a_url:'Image link (URL)',a_url_hint:'Paste a direct image link (usually ending in .jpg, .png or .webp). Leave empty to use the default image.',
a_load_err:'This link could not be loaded',
a_gal_h:'Manage portfolio',a_gal_hint:'Add, delete or reorder photos and videos. For videos use a direct mp4 link or a YouTube link.',a_add:'+ Add new item',
a_type:'Type',a_t_image:'Image',a_t_video:'Video',a_media_url:'Image / video link',a_poster:'Video cover image link (optional)',a_cap_fa:'Persian caption',a_cap_en:'English caption',
a_default:'Default',a_default_ph:'Default (leave empty)',a_del:'Delete',
a_texts_h:'Edit site texts',a_texts_hint:'Leave empty to use the default text.',a_fa:'Persian',a_en:'English',
a_contact_h:'Contact details',a_phone:'Phone number',a_insta:'Instagram handle (without @)',a_addr_fa:'Address (Persian)',a_addr_en:'Address (English)',a_map:'Google Maps search phrase',
a_hours_h:'Working hours',a_open:'Open',a_close:'Close',a_off:'Closed',
a_hol_h:'Extra holidays',a_hol_hint:'One Gregorian date per line, e.g. 2026-12-25. These days show the “50% higher price” note. Fridays and fixed official holidays are already included.',
a_bk_h:'Booked appointments',a_ht_h:'Submitted comments',a_none:'Nothing here',a_clear_all:'Clear all',a_data_note:'Bookings and comments are stored in each device’s browser and are only visible there.',a_sure:'Are you sure?',
a_deflang:'Default site language',a_pub_h:'Publish changes for all visitors',
a_pub_p:'“Save” applies changes in this browser. For every visitor to see them, press this button, download the updated HTML file and replace the old file on your hosting.',a_dl:'Download updated HTML file',
a_pw_h:'Change password',a_cur:'Current password',a_new:'New password (min 8 characters)',a_change:'Change password',a_pw_ok:'Password changed',
a_forgot:'Forgot your password? In the HTML file empty the auth entry inside baked-config, re-upload it, then clear this site’s data in your browser.',
a_reset_h:'Reset to defaults',a_reset:'Remove all edits in this browser',a_reset_ok:'Reset done',
a_save:'Save & return to site',a_exit:'Log out',a_discard:'Close without saving',a_saved:'Saved ✓',a_dl_ok:'File downloaded ✓',
k_h_t1:'Hero title – line 1',k_h_acc:'Hero title – coloured word',k_h_t2:'Hero title – rest',k_h_sub:'Hero subtitle',k_about_p:'About the atelier (menu)',
k_why_h:'Philosophy heading',k_why_p:'Philosophy text',k_sv_h:'Services heading',k_sv_p:'Services text',k_cta_h:'Booking banner heading',k_cta_p:'Booking banner text',k_heart_p:'Comments section text',k_footer:'Footer text'
}};
const EDIT_KEYS=['brand','h_t1','h_acc','h_t2','h_sub','m_book','m_port','about_h','about_p','guide_h','g1','g2','g3','contact_h','why_eb','why_h','why_p','v1_h','v1_p','v2_h','v2_p','v3_h','v3_p','sv_eb','sv_h','sv_p','svc1','sc1','svc2','sc2','svc3','sc3','svc4','sc4','cta_h','cta_p','heart_title','heart_hero','heart_p','port_title','bk_title','notes_h','note1','note2','note3','note4','pick_day','hol_note','footer'];

/* ================= CONFIG ================= */
const DEFAULTS={
  defaultLang:'fa',whatsapp:'',socials:[],colors:{main:'',soft:''},heroBg:'',phone:'09139048755',instagram:'makeupartist.saeede',mapQuery:'کلیسای وانک اصفهان',
  address:{fa:'اصفهان، محله‌ی جلفا، نزدیک کلیسای وانک',en:'Isfahan, Jolfa district, near Vank Cathedral'},
  hours:[{o:'10:00',c:'20:00'},{o:'10:00',c:'20:00'},{o:'10:00',c:'20:00'},{o:'10:00',c:'20:00'},{o:'10:00',c:'20:00'},{o:'10:00',c:'21:00'},{o:'12:00',c:'18:00'}],
  extraHolidays:[],portfolio:null,texts:{fa:{},en:{}},auth:null
};
const DEF_ITEMS=[
  {type:'image',def:'img',src:'',cap:{fa:'میکاپ اسموکی ملایم با رژلب نود',en:'Soft smoky makeup with a nude lipstick'}},
  {type:'video',def:'video',src:'',poster:'',cap:{fa:'ویدئوی نمونه کار میکاپ',en:'Makeup portfolio video'}}
];
function readJSON(el){try{return JSON.parse(el.textContent)||{}}catch(_){return {}}}
const baked=readJSON($('baked-config'));
let local={};try{local=JSON.parse(lsGet(LS_CFG))||{}}catch(_){}
let CFG=Object.assign({},baked,local);
const C=k=>CFG[k]===undefined?DEFAULTS[k]:CFG[k];
function persist(){lsSet(LS_CFG,JSON.stringify(CFG))}

/* default media taken from the original markup */
const DEFSRC={img:'',poster:'',video:''};
(function(){
  const im=document.querySelector('#portfolioGrid img');if(im)DEFSRC.img=im.getAttribute('src');
  const vd=document.querySelector('#portfolioGrid video');
  if(vd){DEFSRC.poster=vd.getAttribute('poster')||'';const s=vd.querySelector('source');if(s)DEFSRC.video=s.getAttribute('src');}
})();

/* ================= LANGUAGE ================= */
let LANG=lsGet(LS_LANG)||C('defaultLang')||'fa';
if(LANG!=='fa'&&LANG!=='en')LANG='fa';
function t(k){
  const o=(C('texts')||{})[LANG];
  if(EDIT_KEYS.indexOf(k)>-1&&o&&typeof o[k]==='string'&&o[k].trim())return o[k];
  const v=I18N[LANG][k];return v!==undefined?v:(I18N.fa[k]!==undefined?I18N.fa[k]:k);
}
const toFa=x=>String(x).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const num=x=>LANG==='fa'?toFa(x):String(x);
const pad=n=>String(n).padStart(2,'0');
const norm=v=>String(v).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬،\s]/g,'');
const money=n=>num(Number(n).toLocaleString('en-US'));

function applyLang(){
  const h=document.documentElement;
  h.lang=LANG;h.dir=LANG==='fa'?'rtl':'ltr';
  document.title=t('brand');
  document.querySelectorAll('[data-i18n]').forEach(e=>{e.textContent=t(e.dataset.i18n)});
  document.querySelectorAll('[data-i18n-ph]').forEach(e=>{e.placeholder=t(e.dataset.i18nPh)});
  document.querySelectorAll('[data-i18n-aria]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.i18nAria))});
  const lb=LANG==='fa'?'EN':'فارسی';
  $('langBtn').textContent=lb;$('admLang').textContent=lb;
  $('langBtn').setAttribute('aria-label',LANG==='fa'?'Switch to English':'تغییر به فارسی');
  applyContact();renderSvc();renderDays();if(curIdx!==null)fillForm($('bkDate').selectedIndex);
  renderRec();renderHt();renderPortfolio();updateClock();
  if($('adm').classList.contains('show')&&draft){collect();buildAdmin(true);}
  if($('authModal').classList.contains('show'))authLabels();
}
function setLang(l){LANG=l;lsSet(LS_LANG,l);applyLang();}
$('langBtn').addEventListener('click',()=>setLang(LANG==='fa'?'en':'fa'));
$('admLang').addEventListener('click',()=>setLang(LANG==='fa'?'en':'fa'));

/* ================= CONTACT / HERO ================= */
function fmtPhone(p){const d=String(p).replace(/\D/g,'');const s=d.length===11?d.slice(0,4)+' '+d.slice(4,7)+' '+d.slice(7):d;return num(s);}
function applyContact(){
  const ph=String(C('phone')||'').replace(/\D/g,'');
  $('txtPhone').textContent=fmtPhone(ph);
  $('lnkTel').href='tel:'+ph;$('lnkSms').href='sms:'+ph;
  const wph=String(C('whatsapp')||'').replace(/\D/g,'')||ph;const intl=wph.startsWith('0')?'98'+wph.slice(1):wph;$('lnkWa').href='https://wa.me/'+intl;
  document.querySelectorAll('#socialRow .soc-chip').forEach(x=>x.remove());
  (C('socials')||[]).forEach(s=>{if(!s||!s.url)return;const a=document.createElement('a');a.className='soc-chip';a.target='_blank';a.rel='noopener';a.textContent=s.label||s.url;a.href=/^(https?:|tel:|mailto:)/i.test(s.url)?s.url:'https://'+s.url;$('socialRow').appendChild(a);});
  const ig=String(C('instagram')||'').replace(/^@/,'').trim();
  $('txtIg').textContent='@'+ig;$('lnkIg').href=$('lnkIg2').href='https://instagram.com/'+encodeURIComponent(ig);
  const ad=C('address')||{};
  $('txtAddr').textContent=(ad[LANG]||DEFAULTS.address[LANG])+' '+t('map_hint');
  $('lnkMap').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C('mapQuery')||ad.en||'');
}
function applyColors(){const c=C('colors')||{},r=document.documentElement.style;c.main?r.setProperty('--terracotta-deep',c.main):r.removeProperty('--terracotta-deep');c.soft?r.setProperty('--terracotta',c.soft):r.removeProperty('--terracotta');}
let heroTry=0;
function applyHero(){
  const bg=document.querySelector('.photo-bg');const u=(C('heroBg')||'').trim();
  if(!u){bg.style.backgroundImage='';return;}
  const my=++heroTry,im=new Image();
  im.onload=()=>{if(my===heroTry)bg.style.backgroundImage='url("'+u.replace(/"/g,'%22')+'")'};
  im.onerror=()=>{if(my===heroTry)bg.style.backgroundImage='';};
  im.src=u;
}

/* ================= MENU / MODALS ================= */
const menuBtn=$('menuBtn'),sidePanel=$('sidePanel'),overlay=$('overlay');
function openMenu(){sidePanel.classList.add('open');overlay.classList.add('show');menuBtn.classList.add('open');}
function closeMenu(){sidePanel.classList.remove('open');overlay.classList.remove('show');menuBtn.classList.remove('open');}
menuBtn.addEventListener('click',()=>sidePanel.classList.contains('open')?closeMenu():openMenu());
overlay.addEventListener('click',closeMenu);$('closeBtn').addEventListener('click',closeMenu);

const portfolioModal=$('portfolioModal');
function openPortfolio(){closeMenu();portfolioModal.classList.add('show');portfolioModal.setAttribute('aria-hidden','false');}
function closePortfolio(){portfolioModal.classList.remove('show');portfolioModal.setAttribute('aria-hidden','true');renderPortfolio();}
$('openPortfolio').addEventListener('click',openPortfolio);
$('closePortfolio').addEventListener('click',closePortfolio);
portfolioModal.addEventListener('click',e=>{if(e.target===portfolioModal)closePortfolio();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(portfolioModal.classList.contains('show'))closePortfolio();closeMenu();closePages();}});

/* ================= PORTFOLIO ================= */
const blobCache={};
function dataToBlobUrl(d){
  if(blobCache[d])return blobCache[d];
  try{const i=d.indexOf(','),mime=(d.slice(5,i).split(';')[0])||'video/mp4',bin=atob(d.slice(i+1)),u=new Uint8Array(bin.length);
    for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return blobCache[d]=URL.createObjectURL(new Blob([u],{type:mime}));}catch(_){return d;}
}
const ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);return m?m[1]:null;};
function getItems(){const p=C('portfolio');return Array.isArray(p)?p:DEF_ITEMS;}
function renderPortfolio(){
  const g=$('portfolioGrid');g.innerHTML='';const items=getItems();
  if(!items.length){const d=document.createElement('div');d.className='portfolio-empty';d.textContent=t('no_items');g.appendChild(d);return;}
  items.forEach(it=>{
    const fig=document.createElement('figure');fig.className='portfolio-item';
    const src=(it.src||'').trim()||(it.def?DEFSRC[it.def]:'')||'';
    const cap=(it.cap&&(it.cap[LANG]||it.cap.fa||it.cap.en))||'';
    let el;
    if(it.type==='video'){
      const yt=ytId(src);
      if(yt){el=document.createElement('iframe');el.src='https://www.youtube.com/embed/'+yt;el.allowFullscreen=true;el.loading='lazy';el.title=cap||'video';el.setAttribute('allow','accelerometer; encrypted-media; picture-in-picture');}
      else{el=document.createElement('video');el.controls=true;el.playsInline=true;el.preload='metadata';
        const poster=(it.poster||'').trim()||(it.def?DEFSRC.poster:'');if(poster)el.poster=poster;el.src=/^data:/.test(src)?dataToBlobUrl(src):src;
        el.onerror=()=>{const d=document.createElement('div');d.className='portfolio-empty';d.textContent=t('vid_err');if(el.parentNode)el.parentNode.replaceChild(d,el);};}
    }else{
      el=document.createElement('img');el.alt=cap;el.loading='lazy';el.src=src;
      el.onerror=()=>{fig.style.display='none'};
    }
    fig.appendChild(el);
    if(cap){const fc=document.createElement('figcaption');fc.textContent=cap;fig.appendChild(fc);}
    g.appendChild(fig);
  });
}

/* ================= CLOCK / DATES ================= */
function gregorianToJalali(gy,gm,gd){
  const g_d_m=[0,31,59,90,120,151,181,212,243,273,304,334];
  const gy2=(gm>2)?(gy+1):gy;
  let days=355666+(365*gy)+Math.floor((gy2+3)/4)-Math.floor((gy2+99)/100)+Math.floor((gy2+399)/400)+gd+g_d_m[gm-1];
  let jy=-1595+(33*Math.floor(days/12053));days%=12053;
  jy+=4*Math.floor(days/1461);days%=1461;
  let jm,jd;
  if(days>365){jy+=Math.floor((days-1)/365);days=(days-1)%365;}
  if(days<186){jm=1+Math.floor(days/31);jd=1+(days%31);}else{jm=7+Math.floor((days-186)/30);jd=1+((days-186)%30);}
  return [jy,jm,jd];
}
const jMonths=["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
const weekdaysFa=["یک‌شنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنج‌شنبه","جمعه","شنبه"];
const weekdaysEn=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function dlabel(dt){
  if(LANG==='fa'){const [y,m,d]=gregorianToJalali(dt.getFullYear(),dt.getMonth()+1,dt.getDate());return toFa(d)+' '+jMonths[m-1]+' '+toFa(y);}
  return dt.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
}
function stampOf(ts){
  const n=new Date(ts),tm=pad(n.getHours())+':'+pad(n.getMinutes())+':'+pad(n.getSeconds());
  return dlabel(n)+' — '+t('at_time')+' '+num(tm);
}
function updateClock(){
  const now=new Date();
  $('weekdayLabel').textContent=(LANG==='fa'?weekdaysFa:weekdaysEn)[now.getDay()];
  $('digitalDate').textContent=dlabel(now);
  $('digitalTime').textContent=num(pad(now.getHours())+':'+pad(now.getMinutes())+':'+pad(now.getSeconds()));
}
setInterval(updateClock,1000);

/* glitter */
document.addEventListener('click',e=>{
  const tg=e.target.closest('button,a,.wk,.menu-link,[data-open]');if(!tg||tg.disabled)return;
  if(e.target.closest('.adm'))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const x=e.clientX||tg.getBoundingClientRect().left+tg.offsetWidth/2,y=e.clientY||tg.getBoundingClientRect().top+tg.offsetHeight/2;
  const g=document.createElement('div');g.className='glow';g.style.cssText='left:'+(x-40)+'px;top:'+(y-40)+'px;width:80px;height:80px';document.body.appendChild(g);
  g.animate([{opacity:1,transform:'scale(.3)'},{opacity:0,transform:'scale(1.8)'}],{duration:550,easing:'ease-out'}).onfinish=()=>g.remove();
  for(let i=0;i<22;i++){
    const p=document.createElement('div');p.className='spark'+(i%3==0?' star':'');const z=3+Math.random()*6;
    p.style.cssText='left:'+x+'px;top:'+y+'px;width:'+z+'px;height:'+z+'px';document.body.appendChild(p);
    const a=Math.random()*Math.PI*2,d=30+Math.random()*70;
    p.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d+18)+'px) scale(.2) rotate('+Math.random()*360+'deg)',opacity:0}],{duration:600+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>p.remove();
  }
},true);

/* ================= PAGES ================= */
function openPage(id){closeMenu();document.querySelectorAll('.page-view').forEach(p=>p.classList.remove('show'));$(id).classList.add('show');document.body.style.overflow='hidden';$(id).scrollTop=0;}
function closePages(){document.querySelectorAll('.page-view').forEach(p=>p.classList.remove('show'));if(!$('adm').classList.contains('show'))document.body.style.overflow='';}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.open)));
document.querySelectorAll('[data-close-page]').forEach(b=>b.addEventListener('click',closePages));

const load=k=>{try{return JSON.parse(lsGet(k))||[]}catch(_){return []}};
const save=(k,v)=>{lsSet(k,JSON.stringify(v))};

/* ================= BOOKING ================= */
const FIXED=['1-1','1-2','1-3','1-4','1-12','1-13','3-14','3-15','11-22','12-29'];
const LUNAR1405=['1405-8-22','1405-10-2','1405-10-16','1405-11-4','1405-12-9','1405-12-19','1405-12-20'];
const isoOf=dt=>dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate());
function info(dt){
  const [y,m,d]=gregorianToJalali(dt.getFullYear(),dt.getMonth()+1,dt.getDate());
  const extra=(C('extraHolidays')||[]).indexOf(isoOf(dt))>-1;
  const hol=dt.getDay()===5||FIXED.includes(m+'-'+d)||LUNAR1405.includes(y+'-'+m+'-'+d)||extra;
  return {hol,label:dlabel(dt)};
}
const DOWS=[6,0,1,2,3,4,5];
const WD_FA=['شنبه','یک‌شنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه'];
const WD_EN=['Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'];
const dayName=i=>(LANG==='fa'?WD_FA:WD_EN)[i];
const hrs=i=>{const h=(C('hours')||[])[i];return h||DEFAULTS.hours[i];};
function to12(s){const p=String(s).split(':').map(Number);const h=p[0]||0,m=p[1]||0;return ((h%12)||12)+':'+pad(m)+' '+(h>=12?'PM':'AM');}
function fmtH(h){return LANG==='fa'?toFa(h.o)+' تا '+toFa(h.c):to12(h.o)+' – '+to12(h.c);}
function upcoming(dow,c){const r=[],tt=new Date();tt.setHours(12,0,0,0);for(let i=0;i<120&&r.length<c;i++){const d=new Date(tt);d.setDate(tt.getDate()+i);if(d.getDay()===dow)r.push(d);}return r;}
const grid=$('wkGrid'),form=$('bkForm'),sel=$('bkDate'),note=$('holNote'),amt=$('bkAmt'),err=$('bkErr'),pay=$('bkPay'),svcSel=$('bkSvc');
let curIdx=null;
function renderSvc(){
  const k=svcSel.selectedIndex<0?0:svcSel.selectedIndex;svcSel.innerHTML='';
  for(let i=1;i<=4;i++){const o=document.createElement('option');o.value=i-1;o.textContent=t('svc'+i);svcSel.appendChild(o);}
  svcSel.selectedIndex=k;
}
function renderDays(){
  grid.innerHTML='';
  DOWS.forEach((dow,i)=>{
    const H=hrs(i),b=document.createElement('button');b.type='button';b.className='wk'+(curIdx===i?' sel':'');
    const n=document.createElement('b');n.textContent=dayName(i);const s1=document.createElement('span');
    if(H.off){s1.textContent=t('closed');b.disabled=true;b.classList.add('off');b.append(n,s1);}
    else{
      const nx=info(upcoming(dow,1)[0]);s1.textContent=fmtH(H);
      const s2=document.createElement('span');s2.textContent=nx.label;b.append(n,s1,s2);
      if(nx.hol){const h=document.createElement('span');h.className='hol';h.textContent=t('hol_tag');b.appendChild(h);}
      b.onclick=()=>{curIdx=i;renderDays();fillForm(0);setTimeout(()=>form.scrollIntoView({behavior:'smooth',block:'start'}),50);};
    }
    grid.appendChild(b);
  });
}
function fillForm(keep){
  if(curIdx===null)return;
  const H=hrs(curIdx);
  $('bkTitle').textContent=t('bk_form').replace('{d}',dayName(curIdx)).replace('{h}',fmtH(H));
  sel.innerHTML='';
  upcoming(DOWS[curIdx],8).forEach(d=>{const i=info(d),o=document.createElement('option');o.value=isoOf(d)+(i.hol?'|1':'|0');o.textContent=i.label+(i.hol?t('hol_par'):'');sel.appendChild(o);});
  if(keep>0&&keep<sel.options.length)sel.selectedIndex=keep;
  form.classList.add('show');onDate();check();
}
function onDate(){note.classList.toggle('show',sel.value.endsWith('|1'));}
sel.addEventListener('change',onDate);
function check(){
  const a=parseInt(norm(amt.value)||'0',10),ph=norm($('bkPhone').value);
  const ok=$('bkName').value.trim().length>2&&/^09\d{9}$/.test(ph)&&a>=500000;
  err.textContent=(amt.value&&a<500000)?t('err_amt'):(ph&&!/^09\d{9}$/.test(ph)?t('err_phone'):'');
  pay.disabled=!ok;return ok;
}
['bkName','bkPhone','bkAmt'].forEach(i=>$(i).addEventListener('input',check));
pay.addEventListener('click',()=>{if(!check())return;$('payInfo').textContent=t('pay_amt')+money(parseInt(norm(amt.value),10))+' '+t('toman');$('payModal').classList.add('show');});
$('payNo').onclick=()=>$('payModal').classList.remove('show');
$('payOk').onclick=()=>{
  const L=load('bookings');
  L.unshift({name:$('bkName').value.trim(),phone:norm($('bkPhone').value),svc:svcSel.selectedIndex,dow:curIdx,iso:sel.value.split('|')[0],hol:sel.value.endsWith('|1'),amt:parseInt(norm(amt.value),10),ts:Date.now()});
  save('bookings',L);
  $('payModal').classList.remove('show');form.reset();form.classList.remove('show');curIdx=null;renderDays();renderSvc();renderRec();$('recList').scrollIntoView({behavior:'smooth'});
};
function recText(r){
  /* supports old records saved as plain strings */
  const svc=typeof r.svc==='number'?t('svc'+(r.svc+1)):r.svc;
  const day=typeof r.dow==='number'?dayName(r.dow):r.day;
  const date=r.iso?dlabel(new Date(r.iso+'T12:00:00')):r.date;
  const when=typeof r.ts==='number'?stampOf(r.ts):r.ts;
  return {title:r.name+' — '+svc,line:day+' '+date+(r.hol?t('hol_par'):'')+' | '+t('dep')+': '+money(r.amt)+' '+t('toman')+' | '+t('tel')+': '+num(r.phone),when:t('booked_at')+': '+when};
}
function renderRec(){
  const box=$('recList');box.innerHTML='';const L=load('bookings');
  if(!L.length){const d=document.createElement('div');d.className='rec';d.textContent=t('no_bk');box.appendChild(d);return;}
  L.forEach(r=>{const x=recText(r),d=document.createElement('div');d.className='rec';
    const b=document.createElement('b');b.textContent=x.title;const s=document.createElement('small');s.textContent=x.line;const tt=document.createElement('small');tt.textContent=x.when;
    d.append(b,s,tt);box.appendChild(d);});
}

/* ================= HEART PAGE ================= */
function renderHt(){
  const box=$('htList');box.innerHTML='';
  load('hearts').concat([{name:t('seed_name'),msg:t('seed_msg')}]).forEach(c=>{
    const d=document.createElement('div');d.className='rec';
    const b=document.createElement('b');b.textContent=c.name;const p=document.createElement('div');p.textContent=c.msg;d.append(b,p);
    if(c.ts){const s=document.createElement('small');s.textContent=typeof c.ts==='number'?stampOf(c.ts):c.ts;d.appendChild(s);}
    box.appendChild(d);
  });
}
$('htSend').onclick=()=>{
  const n=$('htName').value.trim(),m=$('htMsg').value.trim();
  if(!n||!m){$('htErr').textContent=t('h_err');return;}$('htErr').textContent='';
  const L=load('hearts');L.unshift({name:n,msg:m,ts:Date.now()});save('hearts',L);$('htForm').reset();renderHt();
};

/* ================= SHA-256 (sync, no dependencies) ================= */
function sha256(s){
  const W=4294967296;
  if(!sha256.k){const k=[],h=[];let c=0;for(let p=2;c<64;p++){let ok=true;for(let i=2;i*i<=p;i++)if(p%i===0){ok=false;break;}if(ok){if(c<8)h[c]=(Math.pow(p,.5)*W)|0;k[c++]=(Math.pow(p,1/3)*W)|0;}}sha256.k=k;sha256.h=h;}
  const K=sha256.k;let H=sha256.h.slice();
  const bytes=new TextEncoder().encode(s),l=bytes.length,nb=((l+9+63)>>6)<<6,buf=new Uint8Array(nb);
  buf.set(bytes);buf[l]=0x80;const dv=new DataView(buf.buffer);dv.setUint32(nb-8,Math.floor(l*8/W));dv.setUint32(nb-4,(l*8)>>>0);
  const w=new Int32Array(64);
  for(let o=0;o<nb;o+=64){
    for(let i=0;i<16;i++)w[i]=dv.getInt32(o+i*4);
    for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];
      const s0=(a>>>7|a<<25)^(a>>>18|a<<14)^(a>>>3),s1=(b>>>17|b<<15)^(b>>>19|b<<13)^(b>>>10);
      w[i]=(w[i-16]+s0+w[i-7]+s1)|0;}
    let a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(let i=0;i<64;i++){
      const S1=(e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0;
      const S0=(a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;}
    H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0];
  }
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
function hashPw(pw,salt){let h=sha256(salt+':'+pw);for(let i=0;i<4000;i++)h=sha256(h+salt+pw);return h;}
function rndSalt(){const a=new Uint8Array(16);(window.crypto||window.msCrypto).getRandomValues(a);return Array.from(a,x=>pad(x.toString(16))).join('');}
const hasAuth=()=>{const a=C('auth');return !!(a&&a.h&&a.s);};

/* ================= ADMIN: access ================= */
let authMode='login';
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200);}
function authLabels(){
  $('auTitle').textContent=t(authMode==='setup'?'a_setup_h':'a_login_h');
  $('auNote').textContent=t(authMode==='setup'?'a_setup_note':'a_login_note');
  $('auOk').textContent=t(authMode==='setup'?'a_setup_btn':'a_login');
  $('auPw2').style.display=authMode==='setup'?'block':'none';
}
function openAdmin(){
  closeMenu();
  if(!hasAuth()){authMode='setup';}
  else if(ssGet(SS_AUTH)==='1'){return enterAdmin();}
  else authMode='login';
  $('auPw').value='';$('auPw2').value='';$('auErr').textContent='';authLabels();
  $('authModal').classList.add('show');setTimeout(()=>$('auPw').focus(),50);
}
function lockInfo(){try{return JSON.parse(lsGet(LS_LOCK))||{n:0,until:0}}catch(_){return {n:0,until:0}}}
$('auNo').onclick=()=>{$('authModal').classList.remove('show');if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search);};
$('auOk').onclick=submitAuth;
['auPw','auPw2'].forEach(i=>$(i).addEventListener('keydown',e=>{if(e.key==='Enter')submitAuth();}));
function submitAuth(){
  const pw=$('auPw').value,E=$('auErr');
  if(authMode==='setup'){
    if(pw.length<8){E.textContent=t('a_short');return;}
    if(pw!==$('auPw2').value){E.textContent=t('a_mismatch');return;}
    const s=rndSalt();CFG.auth={s:s,h:hashPw(pw,s)};persist();ssSet(SS_AUTH,'1');
    $('authModal').classList.remove('show');enterAdmin();return;
  }
  const lk=lockInfo(),now=Date.now();
  if(lk.until>now){E.textContent=t('a_lock').replace('{s}',num(Math.ceil((lk.until-now)/1000)));return;}
  const a=C('auth');
  if(hashPw(pw,a.s)===a.h){lsDel(LS_LOCK);ssSet(SS_AUTH,'1');$('authModal').classList.remove('show');enterAdmin();}
  else{
    const n=(lk.n||0)+1;const until=n>=5?now+60000*Math.min(30,Math.pow(2,n-5)):0;
    lsSet(LS_LOCK,JSON.stringify({n:n,until:until}));
    E.textContent=until?t('a_lock').replace('{s}',num(Math.ceil((until-now)/1000))):t('a_bad');
  }
}
/* hidden triggers: #admin in URL, 5 taps on footer text, Ctrl/Cmd+Shift+A */
if(location.hash==='#admin')setTimeout(openAdmin,300);
window.addEventListener('hashchange',()=>{if(location.hash==='#admin')openAdmin();});
let taps=0,tapT;
$('footTxt').addEventListener('click',()=>{taps++;clearTimeout(tapT);tapT=setTimeout(()=>taps=0,2500);if(taps>=5){taps=0;openAdmin();}});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&(e.key==='A'||e.key==='a')){e.preventDefault();openAdmin();}});

/* ================= ADMIN: panel ================= */
let draft=null;
function fullCfg(){const o={};Object.keys(DEFAULTS).forEach(k=>{o[k]=clone(C(k)===undefined?null:C(k));});o.portfolio=clone(getItems());o.auth=CFG.auth||null;return o;}
function enterAdmin(){
  draft=fullCfg();
  document.body.style.overflow='hidden';$('adm').classList.add('show');
  buildAdmin(false);switchTab('images');
}
function closeAdmin(){
  $('adm').classList.remove('show');document.body.style.overflow='';draft=null;
  if(location.hash==='#admin')history.replaceState(null,'',location.pathname+location.search);
}
function switchTab(name){
  document.querySelectorAll('#admTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===name));
  document.querySelectorAll('.adm-pane').forEach(p=>p.classList.toggle('on',p.dataset.pane===name));
  $('adm').querySelector('.adm-body').scrollTop=0;
}
$('admTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-tab]');if(b)switchTab(b.dataset.tab);});
$('admClose').onclick=closeAdmin;
$('admLogout').onclick=()=>{ssDel(SS_AUTH);closeAdmin();};

function previewInto(box,url){
  box.innerHTML='';if(!url)return;
  const im=new Image();im.onload=()=>{box.innerHTML='';box.appendChild(im)};
  im.onerror=()=>{box.innerHTML='';const d=document.createElement('div');d.className='bad';d.textContent=t('a_load_err');box.appendChild(d);};
  im.alt='';im.src=url;
}
const dbn=(fn,ms)=>{let h;return(...a)=>{clearTimeout(h);h=setTimeout(()=>fn(...a),ms);};};

function mkField(label,input){const l=document.createElement('label');l.className='fld';const s=document.createElement('span');s.textContent=label;l.append(s,input);return l;}
function mkInput(type,val,ph,dir){const i=document.createElement('input');i.type=type;i.value=val||'';if(ph)i.placeholder=ph;if(dir)i.dir=dir;return i;}
function mkBtn(txt,cls,fn){const b=document.createElement('button');b.type='button';b.className='abtn '+cls;b.textContent=txt;b.onclick=fn;return b;}

function buildAdmin(keepScroll){
  if(!draft)return;
  const sc=$('adm').querySelector('.adm-body').scrollTop;
  /* hero */
  const hero=$('adHero');hero.value=draft.heroBg||'';
  hero.oninput=()=>{draft.heroBg=hero.value.trim();pv();};
  const pv=dbn(()=>previewInto($('adHeroPrev'),draft.heroBg),400);
  previewInto($('adHeroPrev'),draft.heroBg||'');
  /* info */
  $('adPhone').value=draft.phone||'';$('adIg').value=draft.instagram||'';
  $('adAddrFa').value=(draft.address&&draft.address.fa)||'';$('adAddrEn').value=(draft.address&&draft.address.en)||'';
  $('adMap').value=draft.mapQuery||'';$('adHol').value=(draft.extraHolidays||[]).join('\n');
  $('adDefLang').value=draft.defaultLang||'fa';
  $('adWa').value=draft.whatsapp||'';const co=draft.colors||{};$('adColMain').value=co.main||'#b6607e';$('adColSoft').value=co.soft||'#e39fb8';
  buildHours();buildGal();buildSocials();buildTexts();buildData();
  if(keepScroll)$('adm').querySelector('.adm-body').scrollTop=sc;
}
function buildSocials(){
  const box=$('adSoc');box.innerHTML='';draft.socials=draft.socials||[];
  draft.socials.forEach((s,i)=>{
    const r=document.createElement('div');r.className='srow';
    const l=mkInput('text',s.label,'Telegram');l.oninput=()=>{s.label=l.value};
    const u=mkInput('url',s.url,'https://t.me/...','ltr');u.oninput=()=>{s.url=u.value.trim()};
    r.append(mkField(t('a_soc_label'),l),mkField(t('a_soc_url'),u),mkBtn(t('a_del'),'danger sm',()=>{draft.socials.splice(i,1);buildSocials();}));
    box.appendChild(r);
  });
}
$('adSocAdd').onclick=()=>{if(!draft)return;draft.socials=draft.socials||[];draft.socials.push({label:'',url:''});buildSocials();};
$('adColReset').onclick=()=>{if(!draft)return;draft.colors={main:'',soft:''};$('adColMain').value='#b6607e';$('adColSoft').value='#e39fb8';};
function buildHours(){
  const box=$('adHours');box.innerHTML='';
  DOWS.forEach((dow,i)=>{
    const h=draft.hours[i]||clone(DEFAULTS.hours[i]);draft.hours[i]=h;
    const r=document.createElement('div');r.className='hrow';
    const n=document.createElement('b');n.textContent=dayName(i);n.style.fontSize='13px';
    const o=mkInput('time',h.o);o.oninput=()=>{h.o=o.value};
    const c=mkInput('time',h.c);c.oninput=()=>{h.c=c.value};
    const lb=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!h.off;
    cb.onchange=()=>{h.off=cb.checked;o.disabled=c.disabled=cb.checked;};o.disabled=c.disabled=!!h.off;
    lb.append(cb,document.createTextNode(t('a_off')));
    r.append(n,o,c,lb);box.appendChild(r);
  });
}
function buildGal(){
  const box=$('adGal');box.innerHTML='';const P=draft.portfolio;
  P.forEach((it,i)=>{
    it.cap=it.cap||{fa:'',en:''};
    const card=document.createElement('div');card.className='gitem';
    const top=document.createElement('div');top.className='gitem-top';
    const num_=document.createElement('span');num_.className='num';num_.textContent='#'+num(i+1);
    top.appendChild(num_);
    if(it.def){const bd=document.createElement('span');bd.className='badge';bd.textContent=t('a_default');top.appendChild(bd);}
    const sp=document.createElement('span');sp.className='sp';top.appendChild(sp);
    const up=mkBtn('↑','sec sm',()=>{if(i>0){[P[i-1],P[i]]=[P[i],P[i-1]];buildGal();}});
    const dn=mkBtn('↓','sec sm',()=>{if(i<P.length-1){[P[i+1],P[i]]=[P[i],P[i+1]];buildGal();}});
    const del=mkBtn(t('a_del'),'danger sm',()=>{if(confirm(t('a_sure'))){P.splice(i,1);buildGal();}});
    top.append(up,dn,del);card.appendChild(top);

    const ty=document.createElement('select');
    [['image',t('a_t_image')],['video',t('a_t_video')]].forEach(([v,l])=>{const o=document.createElement('option');o.value=v;o.textContent=l;ty.appendChild(o);});
    ty.value=it.type;ty.onchange=()=>{it.type=ty.value;buildGal();};
    card.appendChild(mkField(t('a_type'),ty));

    const u=mkInput('url',it.src,it.def?t('a_default_ph'):'https://...','ltr');
    const prev=document.createElement('div');prev.className='prev';
    const upd=dbn(()=>{ if(it.type==='image')previewInto(prev,it.src||(it.def?DEFSRC[it.def]:'')); else previewInto(prev,it.poster||(it.def&&!ytId(it.src)?DEFSRC.poster:'')); },400);
    u.oninput=()=>{it.src=u.value.trim();upd();};
    card.appendChild(mkField(t('a_media_url'),u));
    if(it.type==='video'){
      const p=mkInput('url',it.poster,'https://...','ltr');p.oninput=()=>{it.poster=p.value.trim();upd();};
      card.appendChild(mkField(t('a_poster'),p));
    }
    card.appendChild(prev);upd();

    const g=document.createElement('div');g.className='grid2';g.style.marginTop='10px';
    const cf=mkInput('text',it.cap.fa,'','rtl');cf.oninput=()=>{it.cap.fa=cf.value};
    const ce=mkInput('text',it.cap.en,'','ltr');ce.oninput=()=>{it.cap.en=ce.value};
    g.append(mkField(t('a_cap_fa'),cf),mkField(t('a_cap_en'),ce));card.appendChild(g);
    box.appendChild(card);
  });
}
$('adGalAdd').onclick=()=>{if(!draft)return;draft.portfolio.push({type:'image',src:'',cap:{fa:'',en:''}});buildGal();
  const b=$('adm').querySelector('.adm-body');setTimeout(()=>{b.scrollTop=b.scrollHeight;},30);};

function buildTexts(){
  const box=$('adTexts');box.innerHTML='';
  EDIT_KEYS.forEach(k=>{
    const wrap=document.createElement('div');wrap.style.marginBottom='14px';
    const h=document.createElement('b');h.textContent=I18N[LANG]['k_'+k]||(String(I18N[LANG][k]).slice(0,42)+(String(I18N[LANG][k]).length>42?'…':''));h.style.cssText='display:block;margin-bottom:6px;font-size:13.5px';wrap.appendChild(h);
    const g=document.createElement('div');g.className='grid2';
    ['fa','en'].forEach(l=>{
      const ta=document.createElement('textarea');ta.dir=l==='fa'?'rtl':'ltr';ta.rows=2;ta.placeholder=I18N[l][k];
      ta.value=(draft.texts&&draft.texts[l]&&draft.texts[l][k])||'';
      ta.oninput=()=>{draft.texts=draft.texts||{fa:{},en:{}};draft.texts[l]=draft.texts[l]||{};draft.texts[l][k]=ta.value;};
      g.appendChild(mkField(t(l==='fa'?'a_fa':'a_en'),ta));
    });
    wrap.appendChild(g);box.appendChild(wrap);
  });
}
function buildData(){
  const bk=$('adBk'),ht=$('adHt');bk.innerHTML='';ht.innerHTML='';
  const B=load('bookings'),H=load('hearts');
  const mk=(box,list,key,render)=>{
    if(!list.length){const d=document.createElement('div');d.className='hint';d.textContent=t('a_none');box.appendChild(d);return;}
    list.forEach((r,i)=>{
      const row=document.createElement('div');row.className='drow';const tx=document.createElement('div');tx.className='tx';
      const x=render(r);const b=document.createElement('b');b.textContent=x[0];tx.appendChild(b);
      x.slice(1).forEach(s=>{const sm=document.createElement('small');sm.textContent=s;tx.appendChild(sm);});
      const d=mkBtn(t('a_del'),'danger sm',()=>{if(confirm(t('a_sure'))){const L=load(key);L.splice(i,1);save(key,L);buildData();renderRec();renderHt();}});
      row.append(tx,d);box.appendChild(row);
    });
    box.appendChild(mkBtn(t('a_clear_all'),'danger sm',()=>{if(confirm(t('a_sure'))){save(key,[]);buildData();renderRec();renderHt();}}));
  };
  mk(bk,B,'bookings',r=>{const x=recText(r);return [x.title,x.line,x.when];});
  mk(ht,H,'hearts',c=>[c.name,c.msg,c.ts?(typeof c.ts==='number'?stampOf(c.ts):c.ts):'']);
}

function collect(){
  draft.phone=$('adPhone').value.trim();draft.instagram=$('adIg').value.trim().replace(/^@/,'');
  draft.address={fa:$('adAddrFa').value.trim(),en:$('adAddrEn').value.trim()};
  draft.mapQuery=$('adMap').value.trim();draft.heroBg=$('adHero').value.trim();
  draft.extraHolidays=$('adHol').value.split(/\s+/).map(s=>s.trim()).filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s));
  draft.defaultLang=$('adDefLang').value;draft.whatsapp=$('adWa').value.trim();
  draft.socials=(draft.socials||[]).filter(s=>s.url&&s.url.trim());
  const cm=$('adColMain').value,cs=$('adColSoft').value;draft.colors={main:cm==='#b6607e'?'':cm,soft:cs==='#e39fb8'?'':cs};
  ['fa','en'].forEach(l=>{const o=(draft.texts&&draft.texts[l])||{};Object.keys(o).forEach(k=>{if(!String(o[k]).trim())delete o[k];});});
  draft.portfolio.forEach(it=>{it.src=(it.src||'').trim();if(it.type!=='video')delete it.poster;});
  return draft;
}
$('admSave').onclick=()=>{
  if(!draft)return;collect();
  const keep=CFG.auth;CFG=Object.assign({},CFG,draft);CFG.auth=keep||draft.auth;persist();
  closeAdmin();applyColors();applyHero();applyLang();window.scrollTo({top:0,behavior:'smooth'});toast(t('a_saved'));
};
$('adDl').onclick=()=>{
  if(!draft)return;collect();
  const json=JSON.stringify(Object.assign({},draft,{auth:CFG.auth||draft.auth})).replace(/</g,'\\u003c');
  const re=new RegExp('(<scr'+'ipt id="baked-config"[^>]*>)[\\s\\S]*?(<\\/scr'+'ipt>)');
  const html=SRC_HTML.replace(re,(m,a,b)=>a+json+b);
  const blob=new Blob([html],{type:'text/html'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download='index.html';document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);toast(t('a_dl_ok'));
};
$('adPwBtn').onclick=()=>{
  const cur=$('adPwCur').value,nw=$('adPwNew').value,E=$('adPwErr'),a=CFG.auth;
  if(!a||hashPw(cur,a.s)!==a.h){E.textContent=t('a_bad');return;}
  if(nw.length<8){E.textContent=t('a_short');return;}
  const s=rndSalt();CFG.auth={s:s,h:hashPw(nw,s)};if(draft)draft.auth=CFG.auth;persist();
  $('adPwCur').value=$('adPwNew').value='';E.textContent='';toast(t('a_pw_ok'));
};
$('adReset').onclick=()=>{
  if(!confirm(t('a_sure')))return;
  const a=CFG.auth;CFG=Object.assign({},baked);CFG.auth=a;persist();
  draft=fullCfg();buildAdmin(false);applyColors();applyHero();applyLang();toast(t('a_reset_ok'));
};

/* ================= INIT ================= */
applyColors();applyHero();applyLang();
})();
