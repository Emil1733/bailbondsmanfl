import type { Metadata } from 'next';
import VerifiedJailGuide from '@/components/VerifiedJailGuide';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = pageMetadata({ title: 'Orient Road Jail Booking & Inmate Guide', description: 'Find the verified Orient Road Jail address, official Hillsborough County phone number, inmate-search resource, and current detention source links.', path: '/jail/orient-road-jail' });
export default function Page() { return <VerifiedJailGuide jail={{ name: 'Orient Road Jail', countyName: 'Hillsborough', countySlug: 'hillsborough', address: '1201 Orient Road, Tampa, FL 33619', phone: '(813) 247-8300', phoneHref: '+18132478300', inmateSearchUrl: 'https://webapps.hcso.tampa.fl.us/ArrestInquiry', facilitySourceUrl: 'https://teamhcso.com/Section/708bcd1f-1d7b-4029-8428-39aac7343910/Department-of-Detention-Services', jailSlug: 'orient-road-jail' }} additionalContent={
  <section className="rounded-xl border border-yellow-500/30 bg-slate-900/50 p-8" aria-labelledby="orient-bond-help">
    <h2 id="orient-bond-help" className="text-2xl font-serif font-bold text-white">Request bail assistance for an Orient Road booking</h2>
    <p className="mt-4 leading-relaxed text-slate-300">HCSO identifies Orient Road as its primary receiving facility. Check the arrest inquiry for the current location and bond status before making arrangements. A booking record alone does not establish eligibility for release.</p>
    <h3 className="mt-6 text-xl font-bold text-white">What to do next</h3>
    <ol className="mt-4 list-decimal space-y-3 pl-6 text-slate-300">
      <li>Match the full name and booking number in the official arrest inquiry.</li>
      <li>Note each charge, displayed bond amount or status, and current facility.</li>
      <li>Request assistance with those details and a callback number. Ask for written terms and verify the agent’s Florida license before signing.</li>
    </ol>
    <Link href="/contact" className="mt-6 inline-flex rounded-lg bg-yellow-500 px-5 py-3 font-bold text-slate-950">Request Orient Road bail assistance</Link>
    <p className="mt-6 text-sm leading-relaxed text-slate-400">For official instructions on posting a bond, consult <a className="text-yellow-500 underline" href="https://www.teamhcso.com/Section/82ecca5f-63aa-4cc7-a8ed-36049eb41f14/Posting-Bond" target="_blank" rel="noopener noreferrer">HCSO’s posting bond page</a>. Facility and court requirements can affect release.</p>
  </section>
} />; }
