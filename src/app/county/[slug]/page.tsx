import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, MapPin, Phone, Search, ShieldAlert } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmergencyHeader from '@/components/EmergencyHeader';
import { getAllCounties, getCounty } from '@/lib/data';
import { pageMetadata } from '@/lib/seo';
import { jailLocalityBySlug } from '@/lib/internal-links';
import { approvedServiceCityPages } from '@/lib/service-city-seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() { return (await getAllCounties()).map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const county = await getCounty((await params).slug);
  if (!county) return { title: 'County Not Found' };
  return pageMetadata({
    title: `${county.name} Bail Bonds & Jail Guide`,
    description: `Find the official inmate-search resource, primary detention contact, selected local agencies, and source-based bail information for ${county.name}.`,
    path: `/county/${county.slug}`,
  });
}

export default async function CountyPage({ params }: Props) {
  const county = await getCounty((await params).slug);
  if (!county) notFound();
  const jailGuides = Object.entries(jailLocalityBySlug).filter(([, locality]) => locality.countySlug === county.slug);
  const countyCitySlugs = new Set(county.cities?.map((city) => city.slug));
  const reviewedServiceGuides = approvedServiceCityPages.filter((page) => countyCitySlugs.has(page.citySlug));
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200">
      <EmergencyHeader />
      <section className="border-b border-white/5 bg-gradient-to-b from-slate-900 to-slate-950 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumbs items={[{ label: county.name, href: `/county/${county.slug}` }]} />
          <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-yellow-500">County directory</p>
          <h1 className="mt-4 text-4xl font-serif font-bold text-white md:text-6xl">{county.slug === 'broward' ? 'Broward County bail bonds and next steps' : `${county.name} jail and bail information`}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-400">Use the official county resource to verify custody, charges, bond status, and current facility procedures. Bond Florida does not control or guarantee release.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            {county.slug === 'broward' && <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-8" aria-labelledby="broward-assistance">
              <h2 id="broward-assistance" className="text-2xl font-serif font-bold text-white">Need help with a Broward County bail bond?</h2>
              <p className="mt-4 leading-relaxed text-slate-300">Start by checking the current custody record, then gather the details needed to discuss assistance. Whether the arrest happened in Fort Lauderdale, Hollywood, or Pompano Beach, verify where the person is currently held before making arrangements.</p>
              <h3 className="mt-6 text-xl font-bold text-white">Before contacting a bondsman</h3>
              <ul className="mt-4 list-disc space-y-3 pl-6 text-slate-300">
                <li>Have the person&apos;s full name and arrest or booking number, if available.</li>
                <li>Check the listed charges, bond information, and current facility in the official BSO arrest search.</li>
                <li>Keep your callback number ready and explain what you have already confirmed.</li>
                <li>Ask the licensed agent to explain eligibility, paperwork, premium, collateral, and your responsibilities before signing.</li>
              </ul>
              <Link href="/contact" className="mt-7 inline-flex rounded-lg bg-yellow-500 px-5 py-3 font-bold text-slate-950">Request Broward bail assistance</Link>
              <p className="mt-3 text-sm text-slate-400">Send a request to discuss the next steps. Court orders and detention procedures determine eligibility and release timing.</p>
              <h3 className="mt-8 text-xl font-bold text-white">Where to check charges and bond information</h3>
              <p className="mt-4 leading-relaxed text-slate-300">BSO directs families to its arrest search for charge and bond information. Open the arrest number for additional booking details. For questions about the record, use BSO&apos;s detention information resources; a private assistance request does not replace confirmation with the agency.</p>
              <a href="https://www.sheriff.org/DOD/faq" className="mt-3 inline-block text-yellow-500 underline" target="_blank" rel="noopener noreferrer">BSO detention questions and official contact information</a>
              <h3 className="mt-8 text-xl font-bold text-white">Confirm the facility before traveling</h3>
              <p className="mt-4 leading-relaxed text-slate-300">BSO explains that housing assignments depend on detention criteria rather than proximity to home. Do not assume that the arrest location tells you where someone is housed. Confirm the current facility and any pickup instructions directly.</p>
              <Link href="/jail/broward-county-main-jail" className="mt-3 inline-block text-yellow-500 underline">Broward Main Jail address, inmate search, and facility guide</Link>
              <h3 className="mt-8 text-xl font-bold text-white">What should I ask about costs?</h3>
              <p className="mt-4 leading-relaxed text-slate-300">Request written terms covering the premium, any collateral, payment obligations, and the responsibilities of the person signing. Verify the agent through the Florida license search below. A quoted payment does not establish when the facility will finish processing.</p>
              <p className="mt-6 text-sm text-slate-400">Sources: BSO Arrest Search and Department of Detention frequently asked questions, linked on this page.</p>
            </section>}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-8">
              <h2 className="text-2xl font-serif font-bold text-white">Primary detention contact</h2>
              <dl className="mt-6 space-y-5 text-slate-400">
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Facility</dt><dd className="mt-1 text-white">{county.jail.name}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Address</dt><dd className="mt-1 flex gap-2"><MapPin className="h-5 w-5 text-yellow-500" />{county.jail.address}</dd></div>
                <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</dt><dd className="mt-1 flex gap-2"><Phone className="h-5 w-5 text-yellow-500" />{county.jail.phone}</dd></div>
              </dl>
              <a className="mt-7 inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-5 py-3 font-bold text-slate-950" href={county.jail.inmateSearchUrl} rel="noopener noreferrer" target="_blank"><Search className="h-5 w-5" />Official inmate resource <ExternalLink className="h-4 w-4" /></a>
            </div>
            <div className="rounded-xl border border-amber-900/40 bg-amber-950/20 p-8">
              <h2 className="flex items-center gap-3 text-xl font-bold text-white"><ShieldAlert className="h-6 w-6 text-yellow-500" />Verify before paying or traveling</h2>
              <p className="mt-4 leading-relaxed text-slate-400">Roster entries, addresses, phone numbers, visitation policies, and court schedules can change. Confirm time-sensitive details with the responsible government agency. Verify any private agent through Florida&apos;s official license search and read all premium, collateral, and indemnitor terms before signing.</p>
              <div className="mt-5 flex flex-wrap gap-5 text-sm"><a className="text-yellow-500 underline" href="https://licenseesearch.fldfs.com/" target="_blank" rel="noopener noreferrer">Florida license search</a><a className="text-yellow-500 underline" href="https://www.myfloridacfo.com/division/consumers/understanding-insurance/bail-bonds-overview" target="_blank" rel="noopener noreferrer">Florida DFS consumer guide</a></div>
            </div>
            {reviewedServiceGuides.length > 0 && <section className="rounded-xl border border-slate-800 bg-slate-900/50 p-8" aria-labelledby="reviewed-county-service-guides"><h2 id="reviewed-county-service-guides" className="text-2xl font-serif font-bold text-white">Reviewed local service guides</h2><p className="mt-4 leading-relaxed text-slate-400">These city-and-service guides include unique local context and links to the official county custody resource.</p><ul className="mt-5 space-y-3">{reviewedServiceGuides.map((page) => <li key={`${page.serviceSlug}-${page.citySlug}`}><Link className="font-bold text-yellow-500 underline" href={`/services/${page.serviceSlug}/${page.citySlug}`}>{page.heading}</Link></li>)}</ul></section>}
          </div>
          <aside className="rounded-xl border border-slate-800 bg-slate-900/50 p-7">
            <h2 className="text-xl font-bold text-white">Selected city guides</h2>
            <ul className="mt-5 space-y-3">{county.cities?.map((city) => <li key={city.slug}><Link className="text-yellow-500 underline" href={`/county/${county.slug}/${city.slug}`}>{county.slug === 'palm-beach' && city.slug === 'west-palm-beach' ? 'West Palm Beach bail bonds and jail information' : city.name}</Link></li>)}</ul>
            {jailGuides.length > 0 && <><h2 className="mt-8 border-t border-slate-800 pt-7 text-xl font-bold text-white">Verified facility guides</h2><ul className="mt-5 space-y-3">{jailGuides.map(([jailSlug]) => <li key={jailSlug}><Link className="text-yellow-500 underline" href={`/jail/${jailSlug}`}>{jailSlug === 'tgk-correctional-center' ? 'TGK inmate search and release information' : jailSlug === 'broward-county-main-jail' ? 'Broward Main Jail address, phone and inmate search' : jailSlug === 'land-o-lakes-detention-center' ? 'Land O\' Lakes jail inmate search, phone and address' : jailSlug.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ')}</Link></li>)}</ul></>}
          </aside>
        </div>
      </section>
    </main>
  );
}
