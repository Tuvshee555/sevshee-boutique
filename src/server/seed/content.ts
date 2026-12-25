// Default store content written once by the seed (then owned by the database and
// edited from /admin/settings): SEVSHEE's, or the MANAN reference for the engine's
// tests (STORE_CATALOG=reference, see ./catalog-data.ts).
import type { Policies, SizeGuide } from '@/lib/settings'
import * as sevshee from './sevshee/content'
import * as reference from './reference/content'

const data = process.env.STORE_CATALOG === 'reference' ? reference : sevshee

export const DEFAULT_STORE_INFO = data.DEFAULT_STORE_INFO
export const DEFAULT_POLICIES = data.DEFAULT_POLICIES
export const DEFAULT_SIZE_GUIDE: SizeGuide = data.DEFAULT_SIZE_GUIDE
export const DEFAULT_SHIPPING_METHODS = data.DEFAULT_SHIPPING_METHODS

/** A stored size guide with the shoe charts filled in when it was saved before them. */
export function withShoeChart(guide: SizeGuide): SizeGuide {
  return {
    ...guide,
    shoes: guide.shoes ?? DEFAULT_SIZE_GUIDE.shoes,
    kids: guide.kids ?? DEFAULT_SIZE_GUIDE.kids,
  }
}

// ---------------------------------------------------------------------------
// Test shop texts (server/seed/test-prices.ts): test prices, free delivery, sample payment.
// ---------------------------------------------------------------------------

export const TEST_ANNOUNCEMENT = 'Туршилтын үнээр захиалаад үзээрэй · Хүргэлт үнэгүй'

export const TEST_POLICIES = {
  delivery: {
    title: 'Хүргэлт',
    body: [
      'Туршилт тул бүх хүргэлт үнэгүй.',
      'Улаанбаатар хот: энгийн хүргэлт ажлын 1–2 өдөрт очно.',
      'Шуурхай хүргэлт: 14:00 цагаас өмнө баталгаажсан захиалгыг тухайн өдөрт нь хүргэнэ.',
      'Орон нутаг: захиалгыг хот хоорондын унаанд тушааж, баримтын зургийг танд илгээнэ. Ихэвчлэн 2–5 хоногт очно.',
      'Захиалга баталгаажмагц манай ажилтан холбогдож хүргэлтийн цагаа тохирно.',
      'Жишээ дэлгүүр тул бараа үнэхээр хүргэгдэхгүй.',
    ].join('\n\n'),
  },
  ordering: {
    title: 'Хэрхэн захиалах вэ',
    body: [
      '1. Бараагаа нээгээд өнгө, хэмжээгээ сонгоно. Хэд үлдсэн нь шууд харагдана.',
      '2. «Сагсанд нэмэх» дарна.',
      '3. «Захиалах» дарна. Туршилтын нэр, утас, хаяг бэлэн бөглөсөн байгаа.',
      '4. Банкаа сонгож төлнө. Жишээ төлбөр үү, жинхэнэ төлбөр үү гэдэг нь төлбөрийн хуудсан дээр бичээтэй байгаа.',
      '5. Захиалгынхаа явцыг «Миний захиалга» хэсгээс харна.',
      'Захиалгаа өөрчлөх: хүргэлтэд гарахаас өмнө чатаар захиалгын дугаараа хэлж хэмжээ, хаягаа солиулна. Хүргэлтэд гарсан захиалгыг буцаалт, солилтын журмаар шийднэ.',
    ].join('\n\n'),
  },
  payment: {
    title: 'Төлбөр',
    body: [
      'QPay: захиалга үүсмэгц төлбөрийн хуудас гарна. Банкаа сонгоод төлнө.',
      'Хүргэлтээр төлөх: бараагаа авахдаа бэлнээр эсвэл картаар төлнө.',
      'Жишээ дэлгүүр тул бараа 50–500₮. Төлбөр жишээ үү, жинхэнэ үү гэдэг нь төлбөрийн хуудсан дээр бичээтэй байгаа. Мөнгө төлөхгүйгээр ч үзэж болно.',
    ].join('\n\n'),
  },
  privacy: {
    title: 'Нууцлал',
    body: [
      'Захиалгад бичсэн нэр, утас, хаягийг зөвхөн тэр захиалгад ашиглана.',
      'Жишээ дэлгүүр тул жинхэнэ мэдээллээ бичих шаардлагагүй, туршилтын хүний мэдээлэл бэлэн бөглөсөн байгаа. Таны захиалга зөвхөн таны утас, компьютерт харагдана, өөр хүнд харагдахгүй. Бичсэн мэдээлэл 30 хоногийн дараа устна.',
    ].join('\n\n'),
  },
} satisfies Partial<Policies>
