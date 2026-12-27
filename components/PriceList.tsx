import Link from 'next/link';
import { PRICE_GROUPS, sar } from '@/lib/priceList';

type Props = {
    /** Show only these group ids (default: all) */
    groups?: string[];
    /** Dark text on light background (default) or light text on dark */
    tone?: 'light' | 'dark';
    headingLevel?: 'h2' | 'h3';
};

export default function PriceList({ groups, tone = 'light', headingLevel = 'h3' }: Props) {
    const list = groups ? PRICE_GROUPS.filter(g => groups.includes(g.id)) : PRICE_GROUPS;
    const dark = tone === 'dark';
    const H = headingLevel;

    return (
        <div className="space-y-10">
            {list.map(g => (
                <div key={g.id}>
                    <H className={`font-serif text-xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{g.title}</H>
                    <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left text-[15px]">
                            <caption className="sr-only">{g.title} — starting prices per vehicle in Saudi riyals</caption>
                            <thead>
                                <tr className={`border-b-2 text-xs uppercase tracking-[0.14em] ${dark ? 'border-white/30 text-white/60' : 'border-gray-900 text-gray-500'}`}>
                                    <th scope="col" className="py-2.5 pr-4 font-semibold">Trip</th>
                                    <th scope="col" className="py-2.5 pr-4 font-semibold text-right">Sedan <span className="normal-case tracking-normal font-normal">(Camry, 4)</span></th>
                                    <th scope="col" className="py-2.5 font-semibold text-right">GMC Yukon <span className="normal-case tracking-normal font-normal">(7)</span></th>
                                </tr>
                            </thead>
                            <tbody className={dark ? 'divide-y divide-white/10' : 'divide-y divide-gray-200'}>
                                {g.rows.map(r => (
                                    <tr key={r.trip}>
                                        <th scope="row" className="py-3 pr-4 font-normal">
                                            {r.href ? (
                                                <Link href={r.href} className={`font-semibold underline-offset-4 hover:underline ${dark ? 'text-white' : 'text-gray-900'}`}>{r.trip}</Link>
                                            ) : (
                                                <span className="font-semibold">{r.trip}</span>
                                            )}
                                            {r.note && <span className={`ml-2 text-xs ${dark ? 'text-white/55' : 'text-gray-500'}`}>{r.note}</span>}
                                        </th>
                                        <td className={`py-3 pr-4 text-right font-bold whitespace-nowrap ${r.sedan == null ? 'font-normal text-sm opacity-70' : ''}`}>{sar(r.sedan)}</td>
                                        <td className={`py-3 text-right font-bold whitespace-nowrap ${r.gmc == null ? 'font-normal text-sm opacity-70' : ''}`}>{sar(r.gmc)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
            <p className={`text-sm ${dark ? 'text-white/60' : 'text-gray-500'}`}>
                Prices are per vehicle, not per person, and one way unless marked. Hyundai Staria, Toyota Hiace and Toyota Coaster
                are quoted on request. Your price is confirmed on WhatsApp before you book.
            </p>
        </div>
    );
}
