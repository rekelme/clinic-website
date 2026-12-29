export type Lang='fa'|'en'|'ar'
export const PHONE='09910430818', INSTA='https://instagram.com/dr_samane_pakdelnia'
export const MAP_QUERY='خیابان رباط سوم، خیابان بهار شرقی، اصفهان'
// [fa, en, ar]
export const T={
 brand:['دکتر سمانه پاکدل‌نیا','Dr. Samane Pakdelnia','د. سمانه باكدل‌نيا'],
 about:['کلینیک','Clinic','العيادة'], services:['خدمات','Treatments','العلاجات'], prices:['تعرفه‌ها','Prices','الأسعار'], gallery:['نمونه‌کارها','Our work','أعمالنا'], team:['تیم پزشکی','Team','الفريق'], contact:['تماس','Contact','تواصل'],
 h1:['زیبایی طبیعی، اعتمادی آرام','Natural beauty, quiet confidence','جمال طبيعي وثقة هادئة'],
 sub:['زیبایی صورت و پوست، با دقت و ظرافت.','Face and skin aesthetics, done with care and a light touch.','عناية بجمال الوجه والبشرة، بدقة ولمسة خفيفة.'],
 book:['رزرو نوبت','Book an appointment','احجز موعدك'], explore:['مشاهده خدمات','Explore treatments','استكشف العلاجات'],
 aboutH:['درمان در کلینیک، به دست کادر پزشکی','Treated in the clinic, by medical hands','العلاج في العيادة، على يد كادر طبي'],
 aboutP:['همه‌ی درمان‌ها در کلینیک و توسط پزشک و کادر درمان انجام می‌شود. مشاوره رایگان است.','Every procedure is performed at the clinic by doctors and medical staff. Consultation is free.','تُجرى جميع العلاجات في العيادة على يد أطباء وكادر طبي، والاستشارة مجانية.'],
 offers:['پیشنهادهای ویژه و تعرفه‌ها','Offers and pricing','العروض والأسعار'],
 note:['قیمت‌ها و تخفیف‌ها را پیش از مراجعه با کلینیک تأیید کنید.','Please confirm prices and offers with the clinic.','يرجى تأكيد الأسعار والعروض مع العيادة.'],
 toman:['تومان','Toman','تومان'], per:['هر سی‌سی','per cc','لكل سي سي'],
 galleryNote:['نتیجه‌ی درمان در افراد مختلف متفاوت است.','Results vary from person to person.','تختلف النتائج من شخص لآخر.'],
 teamP:['معرفی و تصویر اعضای تیم به‌زودی اضافه می‌شود.','Team profiles and photos will be added soon.','ستُضاف صور الفريق وتعريفه قريباً.'],
 call:['تماس بگیرید','Call us','اتصل بنا'], ig:['اینستاگرام','Instagram','إنستغرام'], map:['باز کردن در نقشه','Open in Google Maps','افتح في خرائط Google'],
} satisfies Record<string,string[]>
export const SERVICES=[
 {img:'lips',t:['فیلر و فرم‌دهی صورت','Fillers and contouring','الفيلر ونحت الوجه'],l:[['فیلر لب','Lip filler','فيلر الشفاه'],['فیلر گونه','Cheek filler','فيلر الخدود'],['فیلر چانه','Chin filler','فيلر الذقن'],['کانتورینگ صورت','Facial contouring','تحديد الوجه'],['فیلر کره‌ای','Korean fillers','الفيلر الكوري']]},
 {img:'gloss',t:['جوانسازی پوست','Skin rejuvenation','تجديد البشرة'],l:[['مزوتراپی','Mesotherapy','الميزوثيرابي'],['بوتاکس','Botox','البوتوكس'],['PRP','PRP','البلازما PRP'],['بیوفیلر','Biofiller','البيوفيلر'],['جوانسازی','Rejuvenation','نضارة البشرة'],['درمان لک و آکنه','Pigmentation and acne','علاج التصبغات وحب الشباب']]},
 {t:['مو و ابرو','Hair and eyebrows','الشعر والحواجب'],l:[['تقویت مو','Hair strengthening','تقوية الشعر'],['درمان ریزش مو','Hair loss treatment','علاج تساقط الشعر'],['تقویت ابرو','Eyebrow strengthening','تقوية الحواجب'],['کیت آمریکایی و تجهیزات ایتالیایی','American kits, Italian equipment','مجموعات أمريكية وأجهزة إيطالية']]},
 {t:['بدن','Body','الجسم'],l:[['کاهش وزن و سایز','Weight and size reduction','إنقاص الوزن والمقاسات']]},
]
// Edit prices here. n = [fa, en, ar], p = price(s) in Toman
type P={n:string[];p:number[];per?:boolean}
export const PRICES:{t:string[];i:P[]}[]=[
 {t:['فیلر و تزریق','Fillers and injections','الفيلر والحقن'],i:[
  {n:['ژل از سی سی','Gel, from 1 cc','جل ابتداءً من 1 سي سي'],p:[1000000]},
  {n:['ای تی پی ۵ سی سی','ATP 5 cc','ATP ‏5 سي سي'],p:[1800000],per:true},
  {n:['مکس فیل','Maxfill','ماكس فيل'],p:[2100000]},
  {n:['ای تی پی تک سی سی','ATP single cc','ATP سي سي واحد'],p:[3500000]},
  {n:['کلاریوم','Klarium','كلاريوم'],p:[4500000]},
  {n:['اینوسنس','Innocence','إينوسنس'],p:[5500000]},
  {n:['فیلر زیر چشم','Under-eye filler','فيلر تحت العين'],p:[3500000,4500000,5500000]},
  {n:['نورافیل','Neuramis','نورافيل'],p:[8000000]},
  {n:['رووفیل پلاس تک سی سی','Revofil Plus single cc','ريفوفيل بلس سي سي واحد'],p:[9500000]}]},
 {t:['پکیج‌های کانتورینگ','Contouring packages','باقات تحديد الوجه'],i:[
  {n:['پکیج گونه نچرال','Natural cheek package','باقة الخدود الطبيعية'],p:[3000000]},
  {n:['پکیج ۵ سی سی','5 cc package','باقة 5 سي سي'],p:[5000000]},
  {n:['پکیج مادلینگ ۱۰ سی سی','10 cc modelling package','باقة موديلينغ 10 سي سي'],p:[10000000]}]},
 {t:['سایر پیشنهادها','Other offers','عروض أخرى'],i:[
  {n:['تقویت مو و ابرو','Hair and eyebrow strengthening','تقوية الشعر والحواجب'],p:[900000]},
  {n:['PRP، جوانسازی، درمان لک و آکنه','PRP, rejuvenation, pigmentation and acne','PRP ونضارة وعلاج التصبغات وحب الشباب'],p:[900000]},
  {n:['بیوفیلر ۱۵ سی سی','Biofiller 15 cc','بيوفيلر 15 سي سي'],p:[6000000]}]},
]
