import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { DemoAdminButton } from '@/components/store/demo-admin-link'
import { buttonClass } from '@/components/ui/button'
import { BRAND } from '@/lib/brand'
import { EDITORIAL } from '@/lib/editorial'

export const metadata: Metadata = {
  title: 'Бутикийн тухай',
  description: `${BRAND.name}: эмэгтэйчүүдэд зориулсан зохиомол бутик, ${BRAND.agencyName}-ын хийсэн жишээ дэлгүүр.`,
  alternates: { canonical: '/about' },
}

const FEATURES = [
  ['Өнгө, хэмжээ бүрийн үлдэгдэл', 'Худалдан авагч зөвхөн байгааг нь сонгоно. Дууссан бол шууд харагдана.'],
  ['Захиалга андуурагдахгүй', 'Нэг барааг хоёр хүн зэрэг авахгүй. Үнэ, нийт дүнг систем өөрөө тооцно.'],
  ['Админ', 'Бараа, үнэ, үлдэгдэл, захиалга, худалдан авагч бүгд нэг дор.'],
  ['Чатбот', 'Үнэ, үлдэгдлийг өдөр шөнөгүй хэлж, захиалга авна.'],
  ['QPay', 'Банкаа сонгоод шууд төлнө. Төлбөр ормогц захиалга өөрөө баталгаажна.'],
]

export default function AboutPage() {
  return (
    <>
      <section className="container-page grid items-center gap-12 pt-10 sm:pt-14 lg:grid-cols-2">
        <div>
          <h1 className="display text-[40px] sm:text-[60px]">Сэвшээ салхи шиг хөнгөн</h1>
          <div className="prose-store mt-6 max-w-xl text-[17px] leading-relaxed text-charcoal">
            <p>
              {BRAND.name} («сэвшээ» — зөөлөн салхи) бол Улаанбаатарын эмэгтэйчүүдэд зориулсан жижиг бутик. Даашинз, цамц, сүлжмэл, банзал, өмд, гадуур
              хувцас, цүнх — улирал бүр цөөн, хоорондоо зохицох загвар сонгоно.
            </p>
            <p>Хэмжээ, өнгө бүрийн үлдэгдэл бодит цагт харагдана. Хэмжээ таарахгүй бол 14 хоногт нэг удаа үнэгүй солино.</p>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-bone">
          <Image src={EDITORIAL.about.src} alt={EDITORIAL.about.alt} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="mt-24 bg-ink text-white">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-label">Жишээ дэлгүүр</p>
            <h2 className="display mt-3 text-[32px] sm:text-[44px]">Дэлгүүр нь жишээ, систем нь жинхэнэ</h2>
            <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-white/75">
              {BRAND.name} бол {BRAND.agencyName}-ын хийсэн жишээ дэлгүүр. Бараа нь зохиомол тул хүргэгдэхгүй. Харин захиалга, үлдэгдэл, админ,
              чатбот нь үнэхээр ажилладаг. Өөрөө захиалаад үзээрэй.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DemoAdminButton next="/admin" label="Админыг үзэх" variant="light" />
              <a href={BRAND.orderUrl} target="_blank" rel="noopener" className={buttonClass('outline', 'lg', 'border-white text-white hover:bg-white hover:text-ink')}>
                Ийм сайт хийлгэх <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <ul className="grid gap-px bg-white/10 sm:grid-cols-2">
            {FEATURES.map(([title, text]) => (
              <li key={title} className="bg-ink p-6">
                <p className="font-medium">{title}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pt-20 text-[16px] text-stone-600">
        Зургууд: Burst (Shopify)-ийн арилжааны зориулалтаар чөлөөтэй ашиглах гэрэл зургууд.{' '}
        <Link href="/credits" className="underline underline-offset-4">
          Эх сурвалж, лицензийн жагсаалт
        </Link>
      </section>
    </>
  )
}
