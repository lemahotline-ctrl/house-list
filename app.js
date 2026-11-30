/* قايمة البيت — real app: accounts + shared list on Supabase */
const API = 'https://dlndlqoovwegaphwproj.supabase.co/rest/v1/rpc/';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsbmRscW9vdndlZ2FwaHdwcm9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NjYxOTcsImV4cCI6MjExMTU0MjE5N30.0q55nl5M69RamphbdjAu5RCccnjs9I5V54Jl774lRTU';
const LS = 'hl.session.v1';

const ROLES = {
  wife: { label: 'الزوجة', short: 'الزوجة' },
  husband: { label: 'الزوج', short: 'الزوج' },
  maid: { label: 'الخادمة', short: 'الخادمة' },
  other: { label: 'فرد من البيت', short: 'فرد' },
};

const CATS = [{"id": "veg", "name": "خضار وفواكه", "color": "#12A97F"}, {"id": "dairy", "name": "ألبان وبيض", "color": "#3E8BFF"}, {"id": "meat", "name": "لحوم وفراخ وأسماك", "color": "#F2638C"}, {"id": "bakery", "name": "مخبوزات وحلويات", "color": "#C98B3A"}, {"id": "grains", "name": "أرز ومكرونة وبقوليات", "color": "#E8A21B"}, {"id": "canned", "name": "معلبات وصلصات", "color": "#D9534F"}, {"id": "spices", "name": "زيوت وتوابل", "color": "#B5651D"}, {"id": "drinks", "name": "مشروبات", "color": "#00A6C7"}, {"id": "snacks", "name": "سناكس وحلويات", "color": "#E5528A"}, {"id": "frozen", "name": "مجمدات", "color": "#5B8DEF"}, {"id": "clean", "name": "منظفات ومستلزمات", "color": "#8B6BF2"}, {"id": "personal", "name": "عناية شخصية", "color": "#9B5DE5"}, {"id": "baby", "name": "مستلزمات الأطفال", "color": "#FF9F68"}];
CATS.push({ id: "grocery", name: "بقالة أخرى", color: "#E8A21B" });
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const CATALOG = {"veg": ["طماطم", "خيار", "بطاطس", "بصل", "ثوم", "جزر", "كوسة", "باذنجان", "فلفل أخضر", "فلفل ألوان", "فلفل حار", "بامية", "ملوخية", "سبانخ", "ليمون", "تفاح", "برتقال", "موز", "عنب", "مانجو", "جوافة", "فراولة", "بطيخ", "بلح", "خس", "بقدونس", "كزبرة", "نعناع", "شبت", "جرجير", "كرنب", "قرنبيط", "بروكلي", "ذرة", "بطاطا", "قلقاس", "كمثرى", "خوخ", "كريز", "أناناس", "جوز هند", "أفوكادو", "شمام", "يوسفي", "جريب فروت", "رمان", "مشمش", "تين", "كيوي", "مشروم", "زيتون", "فاصوليا خضراء", "بسلة خضراء"], "dairy": ["لبن", "لبن رايب", "زبادي", "جبنة بيضاء", "جبنة رومي", "جبنة شيدر", "جبنة كريمي", "جبنة موتزاريلا", "جبنة مثلثات", "جبنة قريش", "جبنة فيتا", "بيض", "زبدة", "قشطة", "لبن مكثف", "كريمة طبخ", "لبن بودرة", "كريمة خفق", "رايب", "لبن جوز هند", "مهلبية", "أرز باللبن"], "meat": ["فراخ كاملة", "صدور فراخ", "أوراك فراخ", "أجنحة فراخ", "كبدة فراخ", "لحمة", "لحمة مفرومة", "ستيك", "كفتة", "كبدة", "ممبار", "سجق", "برجر", "ديك رومي", "بط", "حمام", "ضلوع", "موزة", "فخدة", "بسطرمة", "لانشون", "مارتديلا", "نقانق", "سمك بلطي", "سمك بوري", "سمك ماكريل", "سمك مرجان", "جمبري", "كابوريا", "حبار", "سردين طازج", "رنجة", "فسيخ"], "bakery": ["عيش بلدي", "عيش فينو", "عيش توست", "عيش شامي", "عيش صاج", "فطير", "كرواسون", "بقسماط", "كيك", "جاتوه", "دونات", "كحك", "بسبوسة", "كنافة", "قطايف", "رقاق", "عجينة بيتزا", "عجينة فطير", "بيتي فور", "كعك"], "grains": ["أرز", "أرز بسمتي", "مكرونة", "مكرونة اسباجتي", "مكرونة قلم", "مكرونة كوع", "شعرية", "لازانيا", "فريك", "برغل", "كسكسي", "شوفان", "كورن فليكس", "سميد", "دقيق", "دقيق ذرة", "نشا", "عدس", "عدس أصفر", "فول مدمس", "فول حراتي", "فاصوليا بيضاء", "لوبيا", "حمص", "ترمس", "فشار", "أرز مصري"], "canned": ["تونة", "سردين معلب", "فول معلب", "فاصوليا معلبة", "ذرة معلبة", "بسلة معلبة", "مشروم معلب", "زيتون أخضر", "زيتون أسود", "مخلل", "طرشي", "صلصة", "معجون طماطم", "كاتشب", "مايونيز", "مستردة", "خل", "صوص حار", "مربى", "عسل أسود", "عسل نحل", "طحينة", "حلاوة طحينية", "شوكولاتة دهن", "زبدة فول سوداني", "جبنة معلبة", "ملوخية ناشفة"], "spices": ["زيت", "زيت ذرة", "زيت عباد", "زيت زيتون", "سمنة", "ملح", "فلفل أسود", "كمون", "كزبرة ناشفة", "شطة", "بابريكا", "كركم", "قرفة", "هيل", "قرنفل", "ورق لورا", "زنجبيل", "ينسون", "شمر", "كراوية", "بهارات مشكلة", "مرقة مكعبات", "مطيبات فراخ", "ثوم بودرة", "بصل بودرة", "فانيليا", "بيكنج بودر", "خميرة", "سكر", "سكر بودرة", "ماء ورد"], "drinks": ["مياه", "مياه معدنية", "مشروب غازي", "عصير", "عصير مانجو", "عصير برتقال", "شاي", "شاي أخضر", "قهوة", "نسكافيه", "كاكاو", "كركديه", "تمر هندي", "سحلب", "حلبة", "مشروب طاقة", "شاي بالنعناع", "ينسون مشروب", "مياه فوارة"], "snacks": ["بسكويت", "شيبسي", "شوكولاتة", "ويفر", "جيلي", "لبان", "مكسرات", "لب", "فول سوداني", "سوداني", "تمر", "زبيب", "قمر الدين", "بونبوني", "آيس كريم", "فشار ميكروويف", "كراميل", "بسكويت أطفال"], "frozen": ["خضار مجمدة", "بطاطس مجمدة", "بامية مجمدة", "ملوخية مجمدة", "سبانخ مجمدة", "بسلة مجمدة", "فراخ مجمدة", "سمك مجمد", "جمبري مجمد", "برجر مجمد", "كبدة مجمدة", "ورق عنب", "محشي مجمد", "ثلج"], "clean": ["مسحوق غسيل", "سائل أطباق", "كلور", "ديتول", "منظف أرضيات", "منظف زجاج", "منظف حمام", "مزيل دهون", "مبيض", "منعم أقمشة", "معطر جو", "مبيد حشرات", "أكياس زبالة", "إسفنجة", "ليفة", "سلك جلي", "ممسحة", "مقشة", "قفازات", "ورق ألومنيوم", "ورق فرن", "أكياس تجميد", "مناديل ورق", "ورق تواليت", "مناديل مبللة", "بطاريات", "لمبات", "شمع", "ولاعة", "كبريت"], "personal": ["صابون", "صابون حمام", "جل استحمام", "شامبو", "بلسم", "معجون أسنان", "فرشاة أسنان", "غسول فم", "مزيل عرق", "كريم", "لوشن", "غسول وجه", "واقي شمس", "شفرات حلاقة", "رغوة حلاقة", "فوط صحية", "قطن طبي", "عطر", "صبغة شعر", "مناديل ورق جيب"], "baby": ["حفاضات", "مناديل مبللة أطفال", "لبن أطفال", "سيريلاك", "رضاعة", "شامبو أطفال", "بودرة أطفال", "كريم حفاض", "عصير أطفال"]};
const EMO = {"items": {"طماطم": "1f345", "خيار": "1f952", "بطاطس": "1f954", "بصل": "1f9c5", "ثوم": "1f9c4", "جزر": "1f955", "كوسة": "1f952", "باذنجان": "1f346", "فلفل أخضر": "1fad1", "فلفل ألوان": "1fad1", "فلفل حار": "1f336", "بامية": "1f33f", "ملوخية": "1f96c", "سبانخ": "1f96c", "ليمون": "1f34b", "تفاح": "1f34e", "برتقال": "1f34a", "موز": "1f34c", "عنب": "1f347", "مانجو": "1f96d", "جوافة": "1f350", "فراولة": "1f353", "بطيخ": "1f349", "بلح": "1f334", "خس": "1f96c", "بقدونس": "1f33f", "كزبرة": "1f33f", "نعناع": "1f33f", "شبت": "1f33f", "جرجير": "1f96c", "كرنب": "1f96c", "قرنبيط": "1f966", "بروكلي": "1f966", "ذرة": "1f33d", "بطاطا": "1f360", "قلقاس": "1f954", "كمثرى": "1f350", "خوخ": "1f351", "كريز": "1f352", "أناناس": "1f34d", "جوز هند": "1f965", "أفوكادو": "1f951", "شمام": "1f348", "يوسفي": "1f34a", "جريب فروت": "1f34a", "رمان": "1f34e", "مشمش": "1f351", "تين": "1f95d", "كيوي": "1f95d", "مشروم": "1f344", "زيتون": "1fad2", "فاصوليا خضراء": "1f96c", "بسلة خضراء": "1f96c", "لبن": "1f95b", "لبن رايب": "1f95b", "زبادي": "1f95b", "جبنة بيضاء": "1f9c0", "جبنة رومي": "1f9c0", "جبنة شيدر": "1f9c0", "جبنة كريمي": "1f9c0", "جبنة موتزاريلا": "1f9c0", "جبنة مثلثات": "1f9c0", "جبنة قريش": "1f9c0", "جبنة فيتا": "1f9c0", "بيض": "1f95a", "زبدة": "1f9c8", "قشطة": "1f95b", "لبن مكثف": "1f95b", "كريمة طبخ": "1f95b", "لبن بودرة": "1f95b", "كريمة خفق": "1f95b", "رايب": "1f95b", "لبن جوز هند": "1f965", "مهلبية": "1f36e", "أرز باللبن": "1f36e", "فراخ كاملة": "1f414", "صدور فراخ": "1f357", "أوراك فراخ": "1f357", "أجنحة فراخ": "1f357", "كبدة فراخ": "1f357", "لحمة": "1f969", "لحمة مفرومة": "1f969", "ستيك": "1f969", "كفتة": "1f356", "كبدة": "1f969", "ممبار": "1f32d", "سجق": "1f32d", "برجر": "1f354", "ديك رومي": "1f983", "بط": "1f986", "حمام": "1f54a", "ضلوع": "1f356", "موزة": "1f356", "فخدة": "1f356", "بسطرمة": "1f953", "لانشون": "1f953", "مارتديلا": "1f953", "نقانق": "1f32d", "سمك بلطي": "1f41f", "سمك بوري": "1f41f", "سمك ماكريل": "1f41f", "سمك مرجان": "1f41f", "جمبري": "1f990", "كابوريا": "1f980", "حبار": "1f991", "سردين طازج": "1f41f", "رنجة": "1f420", "فسيخ": "1f420", "عيش بلدي": "1fad3", "عيش فينو": "1f956", "عيش توست": "1f35e", "عيش شامي": "1fad3", "عيش صاج": "1fad3", "فطير": "1f950", "كرواسون": "1f950", "بقسماط": "1f35e", "كيك": "1f370", "جاتوه": "1f370", "دونات": "1f369", "كحك": "1f36a", "بسبوسة": "1f370", "كنافة": "1f370", "قطايف": "1f95e", "رقاق": "1fad3", "عجينة بيتزا": "1f355", "عجينة فطير": "1f950", "بيتي فور": "1f36a", "كعك": "1f36a", "أرز": "1f35a", "أرز بسمتي": "1f35a", "مكرونة": "1f35d", "مكرونة اسباجتي": "1f35d", "مكرونة قلم": "1f35d", "مكرونة كوع": "1f35d", "شعرية": "1f35c", "لازانيا": "1f35d", "فريك": "1f33e", "برغل": "1f33e", "كسكسي": "1f33e", "شوفان": "1f33e", "كورن فليكس": "1f963", "سميد": "1f33e", "دقيق": "1f33e", "دقيق ذرة": "1f33d", "نشا": "1f33e", "عدس": "1f95c", "عدس أصفر": "1f95c", "فول مدمس": "1f95c", "فول حراتي": "1f95c", "فاصوليا بيضاء": "1f95c", "لوبيا": "1f95c", "حمص": "1f95c", "ترمس": "1f95c", "فشار": "1f37f", "أرز مصري": "1f35a", "تونة": "1f41f", "سردين معلب": "1f41f", "فول معلب": "1f96b", "فاصوليا معلبة": "1f96b", "ذرة معلبة": "1f33d", "بسلة معلبة": "1f96b", "مشروم معلب": "1f344", "زيتون أخضر": "1fad2", "زيتون أسود": "1fad2", "مخلل": "1f952", "طرشي": "1f336", "صلصة": "1f96b", "معجون طماطم": "1f96b", "كاتشب": "1f96b", "مايونيز": "1f96b", "مستردة": "1f96b", "خل": "1f9ea", "صوص حار": "1f336", "مربى": "1f353", "عسل أسود": "1f36f", "عسل نحل": "1f36f", "طحينة": "1f95c", "حلاوة طحينية": "1f36b", "شوكولاتة دهن": "1f36b", "زبدة فول سوداني": "1f95c", "جبنة معلبة": "1f9c0", "ملوخية ناشفة": "1f33f", "زيت": "1fad2", "زيت ذرة": "1fad2", "زيت عباد": "1fad2", "زيت زيتون": "1fad2", "سمنة": "1f9c8", "ملح": "1f9c2", "فلفل أسود": "1f336", "كمون": "1f9c2", "كزبرة ناشفة": "1f33f", "شطة": "1f336", "بابريكا": "1f336", "كركم": "1f9c2", "قرفة": "1f9c2", "هيل": "1f9c2", "قرنفل": "1f9c2", "ورق لورا": "1f33f", "زنجبيل": "1f9c2", "ينسون": "1f33f", "شمر": "1f33f", "كراوية": "1f33f", "بهارات مشكلة": "1f9c2", "مرقة مكعبات": "1f9c2", "مطيبات فراخ": "1f9c2", "ثوم بودرة": "1f9c4", "بصل بودرة": "1f9c5", "فانيليا": "1f36e", "بيكنج بودر": "1f9c2", "خميرة": "1f9ea", "سكر": "1f36c", "سكر بودرة": "1f36c", "ماء ورد": "1f338", "مياه": "1f4a7", "مياه معدنية": "1f4a7", "مشروب غازي": "1f964", "عصير": "1f9c3", "عصير مانجو": "1f9c3", "عصير برتقال": "1f9c3", "شاي": "1f375", "شاي أخضر": "1f375", "قهوة": "2615", "نسكافيه": "2615", "كاكاو": "2615", "كركديه": "1f33a", "تمر هندي": "1f964", "سحلب": "2615", "حلبة": "1f33f", "مشروب طاقة": "1f964", "شاي بالنعناع": "1f375", "ينسون مشروب": "1f375", "مياه فوارة": "1f4a7", "بسكويت": "1f36a", "شيبسي": "1f35f", "شوكولاتة": "1f36b", "ويفر": "1f36b", "جيلي": "1f36c", "لبان": "1f36c", "مكسرات": "1f95c", "لب": "1f95c", "فول سوداني": "1f95c", "سوداني": "1f95c", "تمر": "1f334", "زبيب": "1f347", "قمر الدين": "1f351", "بونبوني": "1f36c", "آيس كريم": "1f368", "فشار ميكروويف": "1f37f", "كراميل": "1f36e", "بسكويت أطفال": "1f36a", "خضار مجمدة": "1f966", "بطاطس مجمدة": "1f35f", "بامية مجمدة": "1f33f", "ملوخية مجمدة": "1f33f", "سبانخ مجمدة": "1f96c", "بسلة مجمدة": "1f96c", "فراخ مجمدة": "1f357", "سمك مجمد": "1f41f", "جمبري مجمد": "1f990", "برجر مجمد": "1f354", "كبدة مجمدة": "1f969", "ورق عنب": "1f343", "محشي مجمد": "1f33f", "ثلج": "1f9ca", "مسحوق غسيل": "1f9fa", "سائل أطباق": "1f9f4", "كلور": "1faa3", "ديتول": "1f9f4", "منظف أرضيات": "1f9f9", "منظف زجاج": "1f9fd", "منظف حمام": "1f6c1", "مزيل دهون": "1f9fd", "مبيض": "1f9fa", "منعم أقمشة": "1f9fa", "معطر جو": "1f338", "مبيد حشرات": "1f99f", "أكياس زبالة": "1f5d1", "إسفنجة": "1f9fd", "ليفة": "1f9fd", "سلك جلي": "1f9fd", "ممسحة": "1f9f9", "مقشة": "1f9f9", "قفازات": "1f9e4", "ورق ألومنيوم": "1f9fb", "ورق فرن": "1f9fb", "أكياس تجميد": "1f9fb", "مناديل ورق": "1f9fb", "ورق تواليت": "1f9fb", "مناديل مبللة": "1f9fb", "بطاريات": "1f50b", "لمبات": "1f4a1", "شمع": "1f56f", "ولاعة": "1f525", "كبريت": "1f525", "صابون": "1f9fc", "صابون حمام": "1f9fc", "جل استحمام": "1f9f4", "شامبو": "1f9f4", "بلسم": "1f9f4", "معجون أسنان": "1f9b7", "فرشاة أسنان": "1f9b7", "غسول فم": "1f9b7", "مزيل عرق": "1f9f4", "كريم": "1f9f4", "لوشن": "1f9f4", "غسول وجه": "1f9fc", "واقي شمس": "2600", "شفرات حلاقة": "1fa92", "رغوة حلاقة": "1f9f4", "فوط صحية": "1fa78", "قطن طبي": "1f9fb", "عطر": "1f338", "صبغة شعر": "1f9f4", "مناديل ورق جيب": "1f9fb", "حفاضات": "1f476", "مناديل مبللة أطفال": "1f476", "لبن أطفال": "1f37c", "سيريلاك": "1f963", "رضاعة": "1f37c", "شامبو أطفال": "1f9f4", "بودرة أطفال": "1f9f4", "كريم حفاض": "1f9f4", "عصير أطفال": "1f9c3"}, "cats": {"grocery": "1f6d2", "veg": "1f96c", "dairy": "1f95b", "meat": "1f969", "bakery": "1f35e", "grains": "1f35a", "canned": "1f96b", "spices": "1f9c2", "drinks": "1f964", "snacks": "1f36b", "frozen": "1f9ca", "clean": "1f9f4", "personal": "1f9fc", "baby": "1f37c"}};




function thumb(name,cat){const n=String(name||'').trim();let c=EMO.items[n];if(!c){const k=Object.keys(EMO.items).find(x=>n.includes(x)||(x.length>2&&x.includes(n)&&n.length>2));c=k?EMO.items[k]:EMO.cats[cat]||EMO.cats.grocery;}return `<img class="hl-thumb" src="img/${c}.svg" alt="" loading="lazy">`;}
const ITEM_CAT = {};
Object.entries(CATALOG).forEach(([c, arr]) => arr.forEach(n => { ITEM_CAT[n] = c; }));

const ICON = {
  veg: '<path d="M5 19c0-7 5-12 14-13 0 9-5 14-12 14H5z"/><path d="M5 19c3-4 6-6 10-8"/>',
  dairy: '<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3V3z"/><path d="M7 13h10"/>',
  grocery: '<path d="M4 9h16l-1.5 10a1 1 0 0 1-1 .9H6.5a1 1 0 0 1-1-.9L4 9z"/><path d="M8 9 12 3l4 6"/>',
  meat: '<path d="M14 4a5 5 0 0 1 5 5c0 3-2 5-5 5h-3a5 5 0 0 1-5-5 5 5 0 0 1 5-5h3z"/><path d="M11 14v4a3 3 0 0 0 3 3"/>',
  bakery: '<path d="M4 12a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3z"/><path d="M8 12v5M12 12v5M16 12v5"/>',
  clean: '<path d="M10 3h5v5l3 3v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9l3-3V3z"/><path d="M9 14h7"/>',
  basket: '<path d="M4 10h16l-1.7 8.2a2 2 0 0 1-2 1.6H7.7a2 2 0 0 1-2-1.6L4 10z"/><path d="M8.5 10 12 3l3.5 7"/><path d="M9.5 14v3M14.5 14v3"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/>',
  bell: '<path d="M18 15V10a6 6 0 1 0-12 0v5l-2 3h16l-2-3z"/><path d="M10 21h4"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/>',
  check: '<path d="M4 12.5 9 17.5 20 6.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 6.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h.5"/>',
  wa: '<path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-4A8 8 0 1 1 20 11.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>',
  home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10.5V20h11v-9.5"/>',
};
for (const k of ['grains','canned','spices','drinks','snacks','frozen','personal','baby']) ICON[k] = ICON.grocery;
function svg(name, size = 20, sw = 1.7) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ''}</svg>`;
}

/* ---------- state ---------- */
const S = {
  session: null,
  data: null,
  screen: 'welcome',
  tab: 'list',
  busy: false,
  known: null,
  timer: null,
  form: { role: 'wife', house: 'بيتنا', name: '', code: '' },
  joined: null,
  error: '',
};

const $ = sel => document.querySelector(sel);
const el = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
const money = n => (Math.round(Number(n || 0) * 100) / 100).toLocaleString('ar-EG', { maximumFractionDigits: 2 });
const catOf = name => ITEM_CAT[norm(name)] || 'grocery';
const initials = n => (norm(n) || '؟').slice(0, 1);

function saveSession() {
  try { localStorage.setItem(LS, JSON.stringify(S.session)); } catch (e) {}
}
function loadSession() {
  try { const raw = localStorage.getItem(LS); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}
function clearSession() {
  try { localStorage.removeItem(LS); } catch (e) {}
  S.session = null; S.data = null; S.screen = 'welcome'; S.tab = 'list';
  stopPolling(); render();
}

async function rpc(fn, body) {
  const r = await fetch(API + fn, {
    method: 'POST',
    headers: { 'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  const txt = await r.text();
  if (!r.ok) {
    let msg = txt;
    try { const j = JSON.parse(txt); msg = j.message || j.hint || txt; } catch (e) {}
    throw new Error(String(msg).replace(/^ERROR:\s*/i, ''));
  }
  return txt ? JSON.parse(txt) : null;
}

function toast(msg) {
  const t = el('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- derived ---------- */
function items() { return (S.data && S.data.items) || []; }
function prices() { return (S.data && S.data.prices) || {}; }
function myRole() { return (S.data && S.data.me && S.data.me.role) || (S.session && S.session.role) || 'other'; }
function myName() { return (S.data && S.data.me && S.data.me.name) || (S.session && S.session.name) || ''; }
function priceOf(it) {
  if (it.price != null) return Number(it.price);
  const p = prices()[norm(it.name)];
  return p != null ? Number(p) : null;
}
function totals() {
  const list = items();
  const needed = list.filter(i => i.status === 'needed');
  const bought = list.filter(i => i.status === 'bought');
  const missing = list.filter(i => i.status === 'missing');
  let expected = 0, known = 0, spent = 0;
  needed.forEach(i => { const p = priceOf(i); if (p != null) { expected += p; known++; } });
  bought.forEach(i => { const p = priceOf(i); if (p != null) spent += p; });
  return { list, needed, bought, missing, expected, known, spent, done: bought.length + missing.length };
}

/* ---------- screens ---------- */
function render() {
  const app = el('app');
  if (!app) return;
  if (S.screen === 'welcome') return renderWelcome(app);
  if (S.screen === 'create') return renderCreate(app);
  if (S.screen === 'join') return renderJoin(app);
  if (S.screen === 'code') return renderCode(app);
  renderApp(app);
}

function illus() {
  return `<svg class="hl-illus" viewBox="0 0 200 150" aria-hidden="true">
    <defs>
      <linearGradient id="hlbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DFF6EC"/><stop offset="1" stop-color="#FFE8D3"/></linearGradient>
      <linearGradient id="hlbk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2FC79E"/><stop offset="1" stop-color="#0B8A66"/></linearGradient>
    </defs>
    <circle cx="100" cy="74" r="66" fill="url(#hlbg)"/>
    <circle cx="72" cy="66" r="17" fill="#FF7A45"/>
    <circle cx="100" cy="52" r="14" fill="#3ED3A8"/>
    <circle cx="128" cy="66" r="16" fill="#FFC24B"/>
    <path d="M100 38c7-12 20-11 25-4" stroke="#0B8A66" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M50 80h100l-9 34a13 13 0 0 1-13 11H72a13 13 0 0 1-13-11z" fill="url(#hlbk)"/>
    <path d="M50 80h100" stroke="#0B8A66" stroke-width="7" stroke-linecap="round"/>
    <path d="M76 92v22M100 92v24M124 92v22" stroke="#ffffff" stroke-width="3.4" opacity=".45" stroke-linecap="round"/>
  </svg>`;
}

function renderWelcome(app) {
  app.className = 'hl-app no-nav';
  app.innerHTML = `<div class="hl-hero hl-fade">
      ${illus()}
      <h1>قايمة البيت</h1>
      <p>قايمة واحدة للبيت كله. هي تختار اللي ناقص، وهو أو الخادمة يشتروا ويعلّموا، والتحديث بيوصل للتلاتة في نفس اللحظة.</p>
      <div class="hl-pills">
        <span class="hl-mini">حساب لكل واحد</span>
        <span class="hl-mini">أسعار بتتفتكر</span>
        <span class="hl-mini">ميزانية الشهر</span>
      </div>
    </div>
    <div class="hl-card hl-fade">
      <div class="hl-actions">
        <button class="hl-btn primary" data-act="go-create">${svg('plus', 18)} اعمل قايمة جديدة</button>
        <button class="hl-btn ghost" data-act="go-join">عندي كود دعوة</button>
      </div>
      <p class="hl-note">القايمة بتتخزن أونلاين على قاعدة بيانات، فكل موبايل بيفتحها بيفضل شايف نفس الحاجة.</p>
    </div>`;
}

function rolePicker(current) {
  return `<div class="hl-roles" data-picker="role">
    ${['wife', 'husband', 'maid'].map(r => `<button type="button" class="hl-role ${current === r ? 'on' : ''}" data-role="${r}" data-act="pick-role">
      <em>${r === 'wife' ? svg('home', 20) : r === 'husband' ? svg('basket', 20) : svg('check', 20)}</em>${ROLES[r].label}
    </button>`).join('')}
  </div>`;
}

function renderCreate(app) {
  app.className = 'hl-app no-nav';
  app.innerHTML = `<div class="hl-top"><div class="hl-logo">${svg('basket', 22)}</div>
      <div class="hl-top-txt"><h1>قايمة جديدة</h1><p>${ROLES[S.form.role].label} · البداية</p></div>
      <button class="hl-sync" data-act="back" style="cursor:pointer">رجوع</button></div>
    <div class="hl-card hl-fade">
      <div class="hl-stack">
        <div class="hl-field"><label>اسم البيت</label>
          <input class="hl-input" id="f-house" value="${esc(S.form.house)}" placeholder="مثال: بيت عبدالعليم"></div>
        <div class="hl-field"><label>اسمك</label>
          <input class="hl-input" id="f-name" value="${esc(S.form.name)}" placeholder="الاسم اللي هيظهر للباقي" autocomplete="name"></div>
        <div class="hl-field"><label>دورك في البيت</label>${rolePicker(S.form.role)}</div>
      </div>
      <div class="hl-actions"><button class="hl-btn primary" data-act="create">${S.busy ? '<span class="hl-spin"></span>' : 'اعمل القايمة'}</button></div>
      <p class="hl-note">هتاخد كود 6 حروف تبعته لمراتك أو الخادمة، يدخلوا بيه على نفس القايمة.</p>
    </div>`;
}

function renderJoin(app) {
  app.className = 'hl-app no-nav';
  app.innerHTML = `<div class="hl-top"><div class="hl-logo">${svg('basket', 22)}</div>
      <div class="hl-top-txt"><h1>دخول بكود</h1><p>${ROLES[S.form.role].label}</p></div>
      <button class="hl-sync" data-act="back" style="cursor:pointer">رجوع</button></div>
    <div class="hl-card hl-fade">
      <div class="hl-stack">
        <div class="hl-field"><label>كود القايمة</label>
          <input class="hl-input" id="f-code" value="${esc(S.form.code)}" placeholder="ABCD12" maxlength="6" autocapitalize="characters" style="letter-spacing:5px;text-align:center;font-weight:800;font-size:22px"></div>
        <div class="hl-field"><label>اسمك</label>
          <input class="hl-input" id="f-name" value="${esc(S.form.name)}" placeholder="الاسم اللي هيظهر للباقي"></div>
        <div class="hl-field"><label>دورك في البيت</label>${rolePicker(S.form.role)}</div>
      </div>
      <div class="hl-actions"><button class="hl-btn primary" data-act="join">${S.busy ? '<span class="hl-spin"></span>' : 'دخول'}</button></div>
      <p class="hl-note">${esc(S.error || 'الكود بيجي من اللي عمل القايمة الأول.')}</p>
    </div>`;
}

function renderCode(app) {
  const code = (S.joined && S.joined.code) || '';
  app.className = 'hl-app no-nav';
  app.innerHTML = `<div class="hl-hero" style="padding-top:38px">
      ${illus()}
      <h1>القايمة جاهزة</h1>
      <p>ابعت الكود ده لمراتك وللخادمة. كل واحد يدخل بيه من موبايله ويكتب اسمه ودوره.</p>
    </div>
    <div class="hl-card hl-fade">
      <div class="hl-codebox"><small>كود القايمة</small><b>${esc(code)}</b><small>بيحرف كبير وأرقام</small></div>
      <div class="hl-actions">
        <button class="hl-btn primary" data-act="share">${svg('wa', 18)} ابعت الكود على واتساب</button>
        <button class="hl-btn ghost" data-act="copy-code">${svg('copy', 17)} انسخ الكود</button>
      </div>
      <div class="hl-actions"><button class="hl-btn ghost" data-act="enter-app">يلا نبدأ</button></div>
    </div>`;
}

/* ---------- app ---------- */
function syncBadge() {
  return `<div class="hl-sync" data-state="ok" id="syncBadge"><i></i>متزامن</div>`;
}

function renderApp(app) {
  app.className = 'hl-app' + (S.quiet ? ' noanim' : '');
  if (!S.data) {
    app.innerHTML = `<div class="hl-hero"><div class="hl-mark" style="width:88px;height:88px;margin:60px auto 18px;border-radius:28px;display:grid;place-items:center;background:linear-gradient(150deg,#3ED3A8,#12A97F);color:#fff">${svg('basket', 34)}</div>
      <h1>بنجهّز القايمة…</h1><p>لحظة واحدة.</p></div>`;
    return;
  }
  const t = totals();
  const role = myRole();
  const hh = (S.data && S.data.household) || {};
  app.innerHTML = `
    <header class="hl-top">
      <div class="hl-logo">${svg('basket', 22)}</div>
      <div class="hl-top-txt"><h1>${esc(hh.name || 'قايمة البيت')}</h1><p>${ROLES[role].label} · ${esc(myName())}</p></div>
      ${syncBadge()}
    </header>
    ${S.tab === 'list' ? viewList(t, role) : S.tab === 'feed' ? viewFeed() : viewSettings()}
    ${navBar()}`;
}

function summaryCard(t, role) {
  const hh = (S.data && S.data.household) || {};
  if (role === 'maid') {
    return `<div class="hl-summary maid">
      <div class="hl-sum-row">
        <div><div class="hl-sum-label">عندك تشتري</div><div class="hl-sum-value">${t.needed.length}<small>صنف</small></div></div>
        <div class="hl-sum-side"><b>${t.done}</b><span>خلصوا</span></div>
      </div>
      <div class="hl-bar"><i style="width:${t.list.length ? Math.round((t.done / t.list.length) * 100) : 0}%"></i></div>
      <div class="hl-sum-foot"><span>دوس «شطّبت» على اللي خلص</span><span>${t.list.length} إجمالي</span></div>
    </div>`;
  }
  const isBuyer = role === 'husband';
  const budget = Number(hh.budget || 0);
  const big = isBuyer ? t.spent : t.expected;
  const pct = t.list.length ? Math.round((t.done / t.list.length) * 100) : 0;
  const budgetPct = budget > 0 ? Math.min(100, Math.round((t.spent / budget) * 100)) : 0;
  return `<div class="hl-summary ${isBuyer ? 'blue' : ''}">
    <div class="hl-sum-row">
      <div>
        <div class="hl-sum-label">${isBuyer ? 'المصروف لحد دلوقتي' : 'المتوقع'}</div>
        <div class="hl-sum-value">${money(big)}<small>ج.م</small></div>
      </div>
      <div class="hl-sum-side"><b>${t.needed.length}</b><span>مستنيين</span></div>
    </div>
    <div class="hl-bar"><i style="width:${pct}%"></i></div>
    <div class="hl-sum-foot">
      <span>${t.done} من ${t.list.length} خلصوا</span>
      <span>${budget > 0 ? `ميزانية ${money(budget)} ج.م · استخدمت ${budgetPct}%` : (isBuyer ? `متوقع ${money(t.expected)} ج.م` : (t.known ? `${t.known} صنف بسعر معروف` : 'لسه مفيش أسعار محفوظة'))}</span>
    </div>
  </div>`;
}

function quickChips(t) {
  const have = new Set(t.list.map(i => norm(i.name)));
  const picks = [];
  const recent = (S.data.events || []).filter(e => e.kind === 'add').map(e => norm(String(e.body).replace(/^طلب\s*/, '').replace(/\s*\(.*\)$/, '')));
  recent.forEach(n => { if (n && !have.has(n) && !picks.includes(n) && ITEM_CAT[n]) picks.push(n); });
  const fallback = ['طماطم', 'لبن', 'بيض', 'عيش بلدي', 'أرز', 'سكر', 'فراخ', 'مناديل', 'زيت', 'جبنة بيضاء'];
  fallback.forEach(n => { if (picks.length < 8 && !have.has(n) && !picks.includes(n)) picks.push(n); });
  return picks.slice(0, 8).map(n => `<button class="hl-chip" data-act="quick" data-name="${esc(n)}">${thumb(n,catOf(n))}${esc(n)}</button>`).join('');
}

function viewList(t, role) {
  const canAdd = role === 'wife' || role === 'husband' || role === 'other';
  const groups = {};
  t.needed.forEach(i => { const c = i.category && CAT[i.category] ? i.category : catOf(i.name); (groups[c] = groups[c] || []).push(i); });
  const order = CATS.map(c => c.id).filter(c => groups[c]);
  let html = summaryCard(t, role);
  if (canAdd) {
    html += `<div class="hl-addbar">
      <input class="hl-input" id="addName" placeholder="اكتب حاجة ناقصة… (مثال: طماطم 2 كجم)" enterkeyhint="done">
      <button class="hl-add-btn" data-act="add" aria-label="ضيف">${svg('plus', 22, 2.2)}</button>
    </div>
    <button class="hl-browse-btn" data-act="b-open">🛒 تصفّح كل الأصناف (${Object.values(CATALOG).reduce((a, l) => a + l.length, 0)} صنف)</button>
    <div class="hl-chips">${quickChips(t)}</div>`;
    const dr = t.list.filter(i => i.sent === false && i.status === 'needed').length;
    if (dr) html += `<div class="hl-sendbar"><div><b>${dr}</b> صنف لسه ماتبعتوش<small>الباقي مش هيشوفهم ولا يوصله إشعار غير لما تدوس إرسال</small></div><button class="hl-btn primary" data-act="send-list">إرسال القايمة ✈</button></div>`;
  }
  if (!t.needed.length) {
    html += `<div class="hl-empty"><b>${t.list.length ? 'كل حاجة اتشترت' : 'القايمة فاضية'}</b><p>${t.list.length ? 'تمام كده. أي حاجة جديدة تضاف هتظهر عند الكل.' : (canAdd ? 'اكتب أول صنف فوق وابدأ.' : 'لسه محدش ضاف حاجة.')}</p></div>`;
  }
  order.forEach(c => {
    const g = groups[c];
    html += `<div class="hl-sec"><span class="hl-cat-dot" style="--c:${CAT[c].color}"></span><h2>${CAT[c].name}</h2><span class="hl-count">${g.length}</span></div>`;
    html += g.map(i => (role === 'maid' ? maidRow(i) : itemRow(i, role))).join('');
  });
  if (t.done) {
    html += `<div class="hl-sec"><span class="hl-cat-dot" style="--c:#7F968E"></span><h2>خلصوا</h2><span class="hl-count">${t.done}</span></div>`;
    html += [...t.bought, ...t.missing].map(i => doneRow(i, role)).join('');
  }
  if (role === 'husband' && t.bought.length) {
    html += `<div class="hl-actions" style="margin-top:16px"><button class="hl-btn ghost" data-act="clear">${svg('check', 17)} صفّي اللي خلص (${t.bought.length})</button></div>`;
  }
  return `<div class="hl-fade">${html}</div>`;
}

function itemRow(i, role) {
  const c = i.category && CAT[i.category] ? i.category : catOf(i.name);
  const p = priceOf(i);
  const est = i.price == null && p != null;
  const priceTxt = p != null ? `<span class="hl-price-tag ${est ? 'est' : ''}">${est ? '~' : ''}${money(p)} ج.م</span>` : '';
  if (role === 'husband' || role === 'other') {
    return `<div class="hl-item ${i.status}" data-id="${i.id}">
      <button class="hl-check" data-act="toggle" aria-label="اتشترى">${svg('check', 18, 2.6)}</button>
      <span class="hl-cat img" style="--c:${CAT[c].color}">${thumb(i.name,c)}</span>
      <div class="hl-item-main">
        <div class="hl-item-name">${esc(i.name)} ${i.qty ? `<span class="hl-qty">${esc(i.qty)}</span>` : ''}</div>
        <div class="hl-item-meta">${i.added_by ? `من ${esc(i.added_by)}` : ''} ${i.sent === false ? '<span class="hl-draft">مسودة</span>' : ''} ${priceTxt}</div>
      </div>
      <div class="hl-buy-side">
        <input class="hl-price" inputmode="decimal" placeholder="السعر" value="${i.price != null ? money(i.price) : ''}" data-act="price">
        <button class="hl-miss" data-act="miss">${i.status === 'missing' ? 'مش موجود' : 'مش لاقي'}</button>
      </div>
    </div>`;
  }
  return `<div class="hl-item ${i.status}" data-id="${i.id}">
    <span class="hl-cat img" style="--c:${CAT[c].color}">${thumb(i.name,c)}</span>
    <div class="hl-item-main">
      <div class="hl-item-name">${esc(i.name)} ${i.qty ? `<span class="hl-qty">${esc(i.qty)}</span>` : ''}</div>
      <div class="hl-item-meta">${i.handled_by ? `اشتراها ${esc(i.handled_by)}` : (i.added_by ? `ضافها ${esc(i.added_by)}` : '')} ${i.sent === false ? '<span class="hl-draft">مسودة</span>' : ''} ${priceTxt}</div>
    </div>
    <span class="hl-pill ${i.status}">${i.status === 'bought' ? 'اتشترى' : i.status === 'missing' ? 'مش موجود' : 'مستني'}</span>
    <button class="hl-del" data-act="del" aria-label="شيل">✕</button>
  </div>`;
}

function maidRow(i) {
  const c = i.category && CAT[i.category] ? i.category : catOf(i.name);
  return `<div class="hl-big ${i.status === 'bought' ? 'done' : ''}" data-id="${i.id}">
    <div class="hl-big-head">
      <span class="hl-cat img big" style="--c:${CAT[c].color}">${thumb(i.name,c)}</span>
      <div class="hl-big-name">${esc(i.name)}<small>${i.qty ? esc(i.qty) : 'الكمية زي ما هي'}</small></div>
    </div>
    <div class="hl-big-actions">
      <button class="hl-big-btn done" data-act="toggle">${i.status === 'bought' ? 'تم ✓' : 'شطّبت'}</button>
      <button class="hl-big-btn miss" data-act="miss">${i.status === 'missing' ? 'مش موجود' : 'مش لاقي'}</button>
    </div>
  </div>`;
}

function doneRow(i, role) {
  const c = i.category && CAT[i.category] ? i.category : catOf(i.name);
  const p = priceOf(i);
  return `<div class="hl-item ${i.status}" data-id="${i.id}">
    <span class="hl-cat img" style="--c:${CAT[c].color}">${thumb(i.name,c)}</span>
    <div class="hl-item-main">
      <div class="hl-item-name">${esc(i.name)} ${i.qty ? `<span class="hl-qty">${esc(i.qty)}</span>` : ''}</div>
      <div class="hl-item-meta">${i.handled_by ? esc(i.handled_by) : ''} ${p != null ? `<span class="hl-price-tag">${money(p)} ج.م</span>` : ''}</div>
    </div>
    <span class="hl-pill ${i.status}">${i.status === 'bought' ? 'اتشترى' : 'مش موجود'}</span>
    ${role === 'maid' ? '' : `<button class="hl-del" data-act="undo" aria-label="رجّع">↺</button>`}
  </div>`;
}

const FEED_ICON = { add: 'plus', buy: 'check', miss: 'bell', del: 'del', member: 'home', clear: 'check', budget: 'gear', undo: 'list' };
function viewFeed() {
  const evs = (S.data && S.data.events) || [];
  if (!evs.length) return `<div class="hl-empty"><b>مفيش نشاط لسه</b><p>أي حاجة تتضاف أو تتشترى هتظهر هنا.</p></div>`;
  return `<div class="hl-feed hl-fade">${evs.map(e => `<div class="hl-feed-row">
    <span class="hl-feed-ic">${svg(FEED_ICON[e.kind] && ICON[FEED_ICON[e.kind]] ? FEED_ICON[e.kind] : 'list', 17)}</span>
    <div class="hl-feed-txt">${esc(e.body)}<small>${esc(e.actor)} · ${when(e.created_at)}</small></div>
  </div>`).join('')}</div>`;
}

function viewSettings() {
  const hh = (S.data && S.data.household) || {};
  const members = (S.data && S.data.members) || [];
  const role = myRole();
  const canManage = role === 'wife' || role === 'husband' || role === 'other';
  return `<div class="hl-settings hl-fade">
    <div class="hl-set-card">
      <h3>كود القايمة</h3>
      <div class="hl-codebox" style="padding:16px"><b style="font-size:30px">${esc(hh.code || '')}</b><small>أي حد بيدخل بالكود ده على نفس القايمة</small></div>
      <div class="hl-actions">
        <button class="hl-btn primary" data-act="share">${svg('wa', 18)} ابعت الكود على واتساب</button>
        <button class="hl-btn ghost" data-act="copy-code">${svg('copy', 17)} انسخ الكود</button>
      </div>
    </div>
    <div class="hl-set-card">
      <h3>اللي في البيت</h3>
      ${members.map(m => `<div class="hl-member">
        <span class="hl-avatar ${m.role}">${esc(initials(m.name))}</span>
        <span class="m-name">${esc(m.name)}${m.id === (S.data.me && S.data.me.id) ? ' (أنت)' : ''}</span>
        <span class="m-role">${ROLES[m.role] ? ROLES[m.role].label : 'فرد'}</span>
      </div>`).join('')}
    </div>
    ${canManage ? `<div class="hl-set-card">
      <h3>ميزانية الشهر</h3>
      <div class="hl-stack">
        <div class="hl-field"><label>المبلغ بالجنيه</label>
          <input class="hl-input" id="f-budget" inputmode="decimal" value="${hh.budget ? Number(hh.budget) : ''}" placeholder="مثال: 4000"></div>
      </div>
      <div class="hl-actions"><button class="hl-btn small" data-act="save-budget" style="width:100%">حفظ الميزانية</button></div>
    </div>` : ''}
    <div class="hl-set-card">
      <h3>إشعارات</h3>
      <p style="margin:0 0 10px;font-size:13px;color:var(--muted);line-height:1.7">لما حد يضيف صنف جديد، يوصلك إشعار على الموبايل والتطبيق مفتوح.</p>
      <button class="hl-btn small" data-act="notify" style="width:100%">${window.Notification && Notification.permission === 'granted' ? 'الإشعارات شغالة ✓' : 'شغّل الإشعارات'}</button>
    </div>
    ${LN() ? `<div class="hl-set-card">
      <h3>تذكير كل ليلة</h3>
      <p style="margin:0 0 10px;font-size:13px;color:var(--muted);line-height:1.7">إشعار كل يوم في الميعاد ده بالأصناف اللي لسه مستنية أو مش موجودة. بيشتغل والتطبيق مقفول.</p>
      <div class="hl-stack"><div class="hl-field"><label>الميعاد</label><input class="hl-input" id="f-remtime" type="time" value="${remCfg().time}"></div></div>
      <div class="hl-actions" style="margin-top:10px"><button class="hl-btn small" data-act="rem-save" style="flex:1">${remOn() ? 'حفظ الميعاد' : 'شغّل التذكير'}</button>${remOn() ? '<button class="hl-btn ghost small" data-act="rem-off">وقّف</button>' : ''}</div>
    </div>` : ''}
    <div class="hl-set-card">
      <h3>حسابك</h3>
      <div class="hl-actions">
        <button class="hl-btn ghost" data-act="rename">غيّر اسمك</button>
        <button class="hl-btn danger" data-act="logout">خروج من القايمة على الجهاز ده</button>
      </div>
    </div>
  </div>`;
}

function navBar() {
  const tabs = [
    { id: 'list', name: 'القايمة', icon: 'list' },
    { id: 'feed', name: 'النشاط', icon: 'bell' },
    { id: 'settings', name: 'الحساب', icon: 'gear' },
  ];
  return `<nav class="hl-nav"><div class="hl-nav-in">
    ${tabs.map(t => `<button class="hl-tab ${S.tab === t.id ? 'on' : ''}" data-act="tab" data-tab="${t.id}">${svg(t.icon, 21)}${t.name}</button>`).join('')}
  </div></nav>`;
}

function when(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'دلوقتي';
  if (diff < 3600) return `من ${Math.floor(diff / 60)} دقيقة`;
  if (diff < 86400) return `من ${Math.floor(diff / 3600)} ساعة`;
  if (diff < 604800) return `من ${Math.floor(diff / 86400)} يوم`;
  return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
}

/* ---------- actions ---------- */
function msgFor(e) {
  const m = String((e && e.message) || e || '');
  if (/code_not_found/.test(m)) return 'الكود غلط، راجعه تاني.';
  if (/name_required/.test(m)) return 'اكتب اسمك الأول.';
  if (/bad_token/.test(m)) return 'الجلسة خلصت، ادخل تاني.';
  if (/item_not_found/.test(m)) return 'الصنف ده اتشال.';
  if (/Failed to fetch|NetworkError|fetch/i.test(m)) return 'النت قطع. جرب تاني.';
  return 'حصلت مشكلة، جرب تاني.';
}

function setSync(state) {
  const b = el('syncBadge');
  if (!b) return;
  if (b.dataset.state === state) return;
  b.dataset.state = state;
  b.innerHTML = `<i></i>${state === 'ok' ? 'متزامن' : state === 'wait' ? 'بيحدّث' : 'مش متصل'}`;
}

function sig(st) {
  return JSON.stringify([st.household, (st.members || []).map(m => [m.id, m.name, m.role]), st.items, st.prices, (st.events || []).slice(0, 10)]);
}
function isEditing() {
  const a = document.activeElement;
  return !!a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA');
}


/* ---- native (Android app) notifications ---- */
const LN = () => (window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.LocalNotifications) || null;
function remCfg() { try { const c = Object.assign({ on: null, time: '22:00' }, JSON.parse(localStorage.getItem('hl.rem') || '{}')); if (!c.v && c.time === '21:00') c.time = '22:00'; return c; } catch (e) { return { on: null, time: '22:00' }; } }
function remOn() { const c = remCfg(); return c.on == null ? (S.session && S.session.role === 'wife') : !!c.on; }
async function scheduleReminder() {
  const ln = LN(); if (!ln || !S.data) return;
  try {
    await ln.cancel({ notifications: [{ id: 1 }] });
    if (!remOn()) return;
    let perm = await ln.checkPermissions();
    if (perm.display === 'prompt' || perm.display === 'prompt-with-rationale') perm = await ln.requestPermissions();
    if (perm.display !== 'granted') return;
    const pend = (S.data.items || []).filter(i => i.status !== 'bought');
    const miss = pend.filter(i => i.status === 'missing').length;
    const names = pend.slice(0, 4).map(i => i.name).join('، ');
    const drafts = (S.data.items || []).filter(i => i.sent === false && i.status === 'needed').length;
    const body = drafts
      ? `عندك ${drafts} صنف لسه ماتبعتوش. دوسي «إرسال القايمة» عشان طلبات بكرة توصل.`
      : pend.length
        ? `طلبات بكرة: لسه ${pend.length} صنف مستني${miss ? ` (منهم ${miss} مش موجود)` : ''}: ${names}${pend.length > 4 ? '…' : ''}`
        : 'ضيفي طلبات بكرة قبل ما تنامي، والقايمة فاضية دلوقتي.';
    const [h, m] = remCfg().time.split(':').map(Number);
    await ln.schedule({ notifications: [{ id: 1, title: 'طلبات بكرة 🛒', body, schedule: { on: { hour: h, minute: m }, allowWhileIdle: true }, channelId: 'hl-reminder' }] });
  } catch (e) {}
}
async function nativeInit() {
  const ln = LN(); if (!ln) return;
  try { await ln.createChannel({ id: 'hl-reminder', name: 'تذكير القايمة', importance: 4, vibration: true }); await ln.createChannel({ id: 'hl-new', name: 'أصناف جديدة', importance: 4, vibration: true }); await ln.createChannel({ id: 'hl-status', name: 'تأكيد الشراء', importance: 4, vibration: true }); } catch (e) {}
}
nativeInit();


async function registerPush() {
  const pn = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.PushNotifications;
  if (!pn || !S.session || !S.session.token || S.pushDone === S.session.token) return;
  try {
    let p = await pn.checkPermissions();
    if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') p = await pn.requestPermissions();
    if (p.receive !== 'granted') return;
    if (!S.pushListen) {
      S.pushListen = true;
      await pn.addListener('registration', t => { rpc('hl_register_push', { p_token: S.session.token, p_fcm: t.value }).catch(() => {}); });
      await pn.createChannel({ id: 'hl-new', name: 'أصناف جديدة', importance: 4, vibration: true }).catch(() => {});
      await pn.createChannel({ id: 'hl-status', name: 'تأكيد الشراء', importance: 4, vibration: true }).catch(() => {});
    }
    S.pushDone = S.session.token;
    await pn.register();
  } catch (e) {}
}

async function refresh() {
  if (!S.session || !S.session.token) return;
  const st = await rpc('hl_state', { p_token: S.session.token });
  const prev = S.known;
  S.data = st;
  S.session.name = st.me.name;
  S.session.role = st.me.role;
  S.session.code = st.household.code;
  saveSession();
  setSync('ok');
  const ids = new Set((st.items || []).map(i => i.id));
  if (prev) {
    const fresh = (st.items || []).filter(i => !prev.has(i.id) && norm(i.added_by) !== norm(st.me.name));
    if (fresh.length) notifyNew(fresh);
  }
  S.known = ids;
  const evs = st.events || [];
  const maxEv = evs.reduce((m, e) => Math.max(m, Number(e.id) || 0), 0);
  if (S.lastEv != null) {
    const nw = evs.filter(e => Number(e.id) > S.lastEv && (e.kind === 'buy' || e.kind === 'miss') && norm(e.actor) !== norm(st.me.name));
    if (nw.length) { toast(nw.map(e => e.body).slice(0, 3).join(' · ')); }
  }
  S.lastEv = maxEv;
  scheduleReminder();
  registerPush();
  const s = sig(st);
  if (s !== S.sig && S.screen === 'app' && !isEditing()) {
    S.sig = s;
    const y = window.scrollY, app = el('app');
    S.quiet = true;
    render();
    S.quiet = false;
    window.scrollTo(0, y);
    requestAnimationFrame(() => { window.scrollTo(0, y); });
  } else if (S.screen !== 'app') S.sig = s;
}

function notifyNew(list) {
  const names = list.map(i => i.name).join('، ');
  toast('صنف جديد: ' + names);
  if (window.Notification && Notification.permission === 'granted') {
    try { new Notification('قايمة البيت', { body: 'حد ضاف: ' + names, icon: 'icon-192.png', tag: 'hl-new' }); } catch (e) {}
  }
  const ln = LN();
  if (ln) { try { ln.schedule({ notifications: [{ id: 2 + Math.floor(Math.random() * 1e6), title: 'قايمة البيت', body: 'حد ضاف: ' + names, channelId: 'hl-new', schedule: { at: new Date(Date.now() + 500) } }] }); } catch (e) {} }
}

function startPolling() {
  stopPolling();
  S.timer = setInterval(() => {
    if (document.visibilityState === 'visible') {
      refresh().catch(() => setSync('off'));
    }
  }, 4000);
}
function stopPolling() { if (S.timer) clearInterval(S.timer); S.timer = null; }

async function doCreate() {
  const house = el('f-house') ? el('f-house').value : S.form.house;
  const name = el('f-name') ? el('f-name').value : '';
  if (!norm(name)) { toast('اكتب اسمك الأول'); return; }
  S.busy = true; render();
  try {
    const r = await rpc('hl_create_household', { p_house: house, p_name: name, p_role: S.form.role });
    S.session = { token: r.token, role: r.role, name: norm(name), code: r.code };
    saveSession();
    S.joined = { code: r.code };
    S.busy = false;
    S.screen = 'code';
    await refresh().catch(() => {});
    render();
  } catch (e) {
    S.busy = false; S.error = msgFor(e); render(); toast(S.error);
  }
}

async function doJoin() {
  const code = el('f-code') ? el('f-code').value : '';
  const name = el('f-name') ? el('f-name').value : '';
  if (!norm(code)) { toast('اكتب الكود'); return; }
  if (!norm(name)) { toast('اكتب اسمك'); return; }
  S.busy = true; S.error = ''; render();
  try {
    const r = await rpc('hl_join', { p_code: code, p_name: name, p_role: S.form.role });
    S.session = { token: r.token, role: r.role, name: norm(name), code: r.code };
    saveSession();
    S.busy = false;
    S.screen = 'app'; S.tab = 'list';
    await refresh();
    render();
    startPolling();
    toast('أهلاً بيك في القايمة');
  } catch (e) {
    S.busy = false; S.error = msgFor(e); render(); toast(S.error);
  }
}

function shareCode() {
  const code = (S.data && S.data.household && S.data.household.code) || (S.joined && S.joined.code) || '';
  const url = location.origin + location.pathname;
  const text = `قايمة البيت 🧺\nادخل من اللينك: ${url}\nكود القايمة: ${code}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
}

function copyCode() {
  const code = (S.data && S.data.household && S.data.household.code) || (S.joined && S.joined.code) || '';
  const done = () => toast('الكود اتنسخ');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done).catch(done);
  else done();
}

function splitNameQty(raw) {
  const s = norm(raw);
  const m = s.match(/^(.+?)\s+(\d+(?:[.,]\d+)?\s*[^\s]*)$/);
  if (m && m[1].length > 1) return { name: m[1], qty: m[2] };
  return { name: s, qty: '' };
}

async function addItem(raw) {
  const text = norm(raw);
  if (!text) return;
  const { name, qty } = splitNameQty(text);
  const cat = catOf(name);
  S.known = null;
  try {
    await rpc('hl_add_item', { p_token: S.session.token, p_name: name, p_qty: qty, p_category: cat });
    const inp = el('addName');
    if (inp) inp.value = '';
    toast('اتضافت: ' + name);
    await refresh();
    if (isEditing()) render();
  } catch (e) { toast(msgFor(e)); }
}

async function setItem(id, patch) {
  S.known = null;
  try {
    await rpc('hl_set_item', Object.assign({ p_token: S.session.token, p_id: id }, patch));
    await refresh();
    if (isEditing()) render();
  } catch (e) { toast(msgFor(e)); }
}


/* ---------- catalog browser ---------- */
function haveSet() { return new Set((S.data && S.data.items || []).filter(i => i.status !== 'bought').map(i => norm(i.name))); }
function browseGrid() {
  const q = norm(S.bq || ''), have = haveSet();
  let list = [];
  if (q) { CATS.forEach(c => (CATALOG[c.id] || []).forEach(n => { if (n.includes(q)) list.push(n); })); }
  else list = CATALOG[S.bc] || [];
  let h = list.map(n => `<button class="hl-tile ${have.has(n) ? 'in' : ''}" data-act="b-add" data-name="${esc(n)}">${thumb(n, catOf(n))}<span>${esc(n)}</span>${have.has(n) ? '<i>✓</i>' : ''}</button>`).join('');
  if (q && !list.includes(q)) h += `<button class="hl-tile new" data-act="b-add" data-name="${esc(q)}"><b>+</b><span>ضيف «${esc(q)}»</span></button>`;
  return h || '<p class="hl-empty-s">مفيش أصناف هنا</p>';
}
function browseTabs() { return CATS.filter(c => (CATALOG[c.id] || []).length).map(c => `<button class="hl-ctab ${!norm(S.bq || '') && S.bc === c.id ? 'on' : ''}" data-act="b-cat" data-cat="${c.id}" style="--c:${c.color}">${esc(c.name)}</button>`).join(''); }
function openBrowse() {
  closeBrowse();
  S.bc = S.bc || 'veg'; S.bq = '';
  const d = document.createElement('div');
  d.id = 'browse'; d.className = 'hl-sheet';
  d.innerHTML = `<div class="hl-sheet-in"><div class="hl-sheet-top"><h2>كتالوج الأصناف</h2><button class="hl-x" data-act="b-close" aria-label="قفل">✕</button></div>
    <input class="hl-input" id="bq" placeholder="دوّر على صنف…" autocomplete="off">
    <div class="hl-ctabs" id="btabs">${browseTabs()}</div>
    <div class="hl-grid" id="bgrid">${browseGrid()}</div></div>`;
  document.body.appendChild(d);
}
function closeBrowse() { const d = document.getElementById('browse'); if (d) d.remove(); }
function refreshBrowse() { const g = document.getElementById('bgrid'); if (g) { g.innerHTML = browseGrid(); } const t = document.getElementById('btabs'); if (t) t.innerHTML = browseTabs(); }
document.addEventListener('input', ev => {
  if (ev.target.id === 'bq') { S.bq = ev.target.value; refreshBrowse(); }
  if (ev.target.id === 'addName') {
    const q = norm(ev.target.value), box = document.querySelector('.hl-chips');
    if (!box) return;
    if (!q) { box.innerHTML = quickChips(totals()); return; }
    const have = haveSet(), m = [];
    CATS.forEach(c => (CATALOG[c.id] || []).forEach(n => { if (n.includes(q) && !have.has(n) && m.length < 12) m.push(n); }));
    box.innerHTML = m.map(n => `<button class="hl-chip" data-act="quick" data-name="${esc(n)}">${thumb(n, catOf(n))}${esc(n)}</button>`).join('');
  }
});

document.addEventListener('click', async ev => {
  const btn = ev.target.closest('[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  const row = btn.closest('[data-id]');
  const id = row ? row.dataset.id : null;

  if (act === 'b-close') { closeBrowse(); return; }
  if (act === 'b-cat') { S.bc = btn.dataset.cat; S.bq = ''; const q = document.getElementById('bq'); if (q) q.value = ''; refreshBrowse(); return; }
  if (act === 'b-open') { openBrowse(); return; }
  if (act === 'b-add') { const n = btn.dataset.name; btn.classList.add('in'); await addItem(n); refreshBrowse(); return; }
  if (act === 'go-create') { S.screen = 'create'; S.error = ''; render(); return; }
  if (act === 'go-join') { S.screen = 'join'; S.error = ''; render(); return; }
  if (act === 'back') { S.screen = 'welcome'; render(); return; }
  if (act === 'pick-role') {
    const h = el('f-house'), n = el('f-name'), c = el('f-code');
    if (h) S.form.house = h.value;
    if (n) S.form.name = n.value;
    if (c) S.form.code = c.value;
    S.form.role = btn.dataset.role;
    render();
    return;
  }
  if (act === 'create') { doCreate(); return; }
  if (act === 'join') { doJoin(); return; }
  if (act === 'enter-app') { S.screen = 'app'; S.tab = 'list'; render(); startPolling(); return; }
  if (act === 'share') { shareCode(); return; }
  if (act === 'copy-code') { copyCode(); return; }
  if (act === 'tab') { S.tab = btn.dataset.tab; render(); return; }

  if (act === 'add') {
    const inp = el('addName');
    await addItem(inp ? inp.value : '');
    return;
  }
  if (act === 'send-list') {
    btn.disabled = true;
    try { const r = await rpc('hl_send_list', { p_token: S.session.token }); S.known = null; await refresh(); render(); toast(r && r.sent ? 'اتبعتت ' + r.sent + ' صنف ✓' : 'مفيش حاجة جديدة تتبعت'); } catch (e) { btn.disabled = false; toast(msgFor(e)); }
    return;
  }
  if (act === 'quick') { await addItem(btn.dataset.name); return; }

  if (act === 'toggle' && id) {
    const it = items().find(i => i.id === id);
    if (!it) return;
    const next = it.status === 'bought' ? 'needed' : 'bought';
    const priceInput = row.querySelector('.hl-price');
    const patch = { p_status: next };
    if (next === 'bought' && priceInput && norm(priceInput.value)) {
      const v = Number(String(priceInput.value).replace(/[^\d.]/g, ''));
      if (!isNaN(v) && v > 0) patch.p_price = v;
    }
    row.classList.toggle('bought');
    await setItem(id, patch);
    return;
  }
  if (act === 'miss' && id) {
    const it = items().find(i => i.id === id);
    if (!it) return;
    await setItem(id, { p_status: it.status === 'missing' ? 'needed' : 'missing' });
    return;
  }
  if (act === 'undo' && id) { await setItem(id, { p_status: 'needed' }); return; }
  if (act === 'del' && id) {
    if (!confirm('تشيل الصنف ده من القايمة؟')) return;
    S.known = null;
    try { await rpc('hl_delete_item', { p_token: S.session.token, p_id: id }); await refresh(); } catch (e) { toast(msgFor(e)); }
    return;
  }
  if (act === 'clear') {
    if (!confirm('تصفّي اللي اتشترى وتشيله من القايمة؟')) return;
    S.known = null;
    try { await rpc('hl_clear_bought', { p_token: S.session.token }); await refresh(); toast('اتصفّت'); } catch (e) { toast(msgFor(e)); }
    return;
  }
  if (act === 'save-budget') {
    const v = Number(String(el('f-budget').value || '').replace(/[^\d.]/g, '')) || 0;
    try { await rpc('hl_set_budget', { p_token: S.session.token, p_budget: v }); await refresh(); render(); toast('اتحفظت الميزانية'); } catch (e) { toast(msgFor(e)); }
    return;
  }
  if (act === 'rem-save' || act === 'rem-off') {
    const ln = LN();
    if (act === 'rem-save') {
      const p = await ln.requestPermissions();
      if (p.display !== 'granted') { toast('الإشعارات متقفلة من إعدادات الموبايل'); return; }
      localStorage.setItem('hl.rem', JSON.stringify({ on: true, v: 1, time: el('f-remtime').value || '22:00' }));
      toast('التذكير اتظبط ' + (el('f-remtime').value || '22:00'));
    } else { localStorage.setItem('hl.rem', JSON.stringify({ on: false, v: 1, time: remCfg().time })); toast('التذكير اتوقف'); }
    await scheduleReminder(); render(); return;
  }
  if (act === 'notify' && LN()) {
    const p = await LN().requestPermissions();
    toast(p.display === 'granted' ? 'الإشعارات شغالة' : 'الإشعارات متقفلة من إعدادات الموبايل');
    scheduleReminder(); return;
  }
  if (act === 'notify') {
    if (!window.Notification) { toast('المتصفح ده مش بيدعم الإشعارات'); return; }
    const p = await Notification.requestPermission();
    toast(p === 'granted' ? 'الإشعارات شغالة' : 'الإشعارات متقفلة من إعدادات المتصفح');
    render();
    return;
  }
  if (act === 'rename') {
    const n = prompt('اسمك الجديد', myName());
    if (!n || !norm(n)) return;
    try { await rpc('hl_rename_me', { p_token: S.session.token, p_name: n }); await refresh(); render(); } catch (e) { toast(msgFor(e)); }
    return;
  }
  if (act === 'logout') { clearSession(); return; }
});

document.addEventListener('change', async ev => {
  const inp = ev.target.closest('.hl-price');
  if (!inp) return;
  const row = inp.closest('[data-id]');
  if (!row) return;
  const v = Number(String(inp.value).replace(/[^\d.]/g, ''));
  if (!inp.value.trim()) return;
  if (isNaN(v) || v <= 0) { toast('السعر مش صح'); return; }
  await setItem(row.dataset.id, { p_price: v });
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' && ev.target.id === 'addName') {
    ev.preventDefault();
    addItem(ev.target.value);
  }
  if (ev.key === 'Enter' && ev.target.id === 'f-code') {
    const j = document.querySelector('[data-act="join"]');
    if (j) j.click();
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && S.session && S.screen === 'app') {
    refresh().catch(() => setSync('off'));
  }
});

/* ---------- boot ---------- */
(function boot() {
  S.session = loadSession();
  if (S.session && S.session.token) {
    S.screen = 'app';
    render();
    refresh()
      .then(() => { startPolling(); })
      .catch(e => {
        if (/bad_token/.test(String(e && e.message))) { clearSession(); return; }
        setSync('off');
        toast('مش قادر أوصل للسيرفر، بنحاول تاني');
        startPolling();
      });
  } else {
    S.screen = 'welcome';
    render();
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
