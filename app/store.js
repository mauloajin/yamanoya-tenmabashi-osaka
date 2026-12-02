export const name = "やまのや 天満橋店 ｜omakase sushi izakaya";
export const roman = 'Yamanoya Tenmabashi';
export const site = 'https://yamanoya-tenmabashi-osaka.vercel.app';
export const address = '〒540-0008 大阪府大阪市中央区大手前１丁目５−４ 大手前ハイツ 2F';
export const phone = '06-4790-8788';
export const tel = 'tel:+81647908788';
export const book = 'https://tabelog.com/osaka/A2701/A270104/27087568/';
export const instagram = 'https://www.instagram.com/yamanoya.tenmabashi22/';
export const official = 'https://www.yamanoya-sakana.co.jp/tenmabashi';
export const map = 'https://www.google.com/maps?cid=11483947553086768187';
export const hours = '月〜土 17:00〜23:00（料理L.O. 22:00／ドリンクL.O. 22:30）';
export const description = 'やまのや 天満橋店 ｜omakase sushi izakaya。大阪・大手前、天満橋駅から徒歩5分。赤酢の握り鮨、お造り、一品料理と日本酒を楽しむ鮨居酒屋。おまかせコース6,000円（税込）から。営業時間・アクセス・ご予約をご案内します。';
export const courses = [
 ['雪','Yuki',6000,'当日のおすすめを14品程度。鮨と一品料理を楽しむおまかせ。','Around 14 dishes featuring sushi and seasonal small plates.'],
 ['月','Tsuki',8000,'14品程度。雪コースより食材をグレードアップしたおまかせ。','Around 14 dishes with upgraded ingredients compared with Yuki.'],
 ['花','Hana',10000,'14品程度。月コースよりさらに食材をグレードアップ。','Around 14 dishes with upgraded ingredients compared with Tsuki.']
];
export const faq = [
 ['どこにあるお店ですか？',address+'。Osaka Metro谷町線・天満橋駅3番出口、京阪天満橋駅から徒歩5分です。'],
 ['どんな料理を楽しめますか？','赤酢の握り鮨、お造り、魚介の一品料理を楽しむ鮨居酒屋です。鮪ミルフィーユ鮨、とろとろ玉子のかに玉鮨、手巻きドックなどをご用意しています。'],
 ['おまかせコースの料金は？','雪6,000円、月8,000円、花10,000円（各税込）。いずれも14品程度で、食材の内容が異なります。各コースに2,300円で飲み放題を追加できます。詳細・提供条件は予約画面をご確認ください。'],
 ['おまかせ以外の注文もできますか？','握り鮨、巻き鮨、お造り、海老チリ、だし巻などをアラカルトでもご注文いただけます。'],
 ['営業時間と定休日は？',hours+'。日曜・祝日は定休日です。臨時の営業案内は予約時にご確認ください。'],
 ['予約はどうすればよいですか？','食べログのネット予約をご利用ください。電話は'+phone+'です。席の位置指定は承っておりません。2名のテーブル予約でも予約状況によりカウンターへご案内する場合があります。'],
 ['入口は何階ですか？','大手前ハイツの2階です。外階段でお上がりください。エレベーターはありません。'],
 ['Where is Yamanoya Tenmabashi?','Otemae Heights 2F, 1-5-4 Otemae, Chuo-ku, Osaka 540-0008, Japan. Walk about five minutes from Tenmabashi Station, Osaka Metro Tanimachi Line Exit 3 or Keihan Railway. Access is by outdoor stairs; there is no elevator.'],
 ['What does the omakase cost?','Yuki costs JPY 6,000, Tsuki JPY 8,000 and Hana JPY 10,000, including tax. Each offers around 14 dishes with different ingredients. An all-you-can-drink option costs an additional JPY 2,300. Check the booking page for current conditions.'],
 ['How can I reserve?','Book through Tabelog or call +81 6-4790-8788. Open Monday–Saturday, 17:00–23:00; closed Sundays and Japanese public holidays. Specific seat requests cannot be guaranteed.']
];
const jaAreas=["やまのや 天満橋店 ｜omakase sushi izakaya",'天満橋','天満橋駅','天満橋駅3番出口','京阪天満橋駅','大手前','大阪市中央区','大阪市','大阪府','大阪'];
const jaTerms=['鮨居酒屋','寿司','握り鮨','赤酢の鮨','おまかせ鮨','雪コース','月コース','花コース','お造り','鮪ミルフィーユ鮨','かに玉鮨','手巻きドック','煮穴子','海老チリ','だし巻','日本酒','焼酎','夕食','ネット予約','営業時間','アクセス'];
const enAreas=['Yamanoya Tenmabashi','Tenmabashi','Tenmabashi Station','Tenmabashi Exit 3','Keihan Tenmabashi','Otemae','Chuo Ward Osaka','Osaka City','Osaka Prefecture','Osaka'];
const enTerms=['sushi izakaya','sushi restaurant','nigiri sushi','red vinegar sushi rice','omakase sushi','Yuki course','Tsuki course','Hana course','sashimi','tuna millefeuille sushi','crab and egg sushi','hand roll sushi','simmered conger eel','shrimp chili','Japanese omelet','Japanese sake','shochu','dinner','online booking','opening hours','directions'];
export const searches=[['ja','関連検索語',jaAreas.flatMap(a=>jaTerms.map(t=>a+' '+t))],['en','Related searches',enAreas.flatMap(a=>enTerms.map(t=>t+' in '+a))]];
