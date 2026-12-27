// Server component: native <details> needs no client JS.
// Keep answers to confirmed facts only; the same list feeds the FAQPage schema.

export const HOME_FAQS = [
    {
        question: 'How do I book a private taxi?',
        answer: 'Use the quote form at the top of this page or send your trip on WhatsApp at +966 57 580 6733 with your pickup, drop-off, date, time, passengers and luggage. We check availability, confirm the vehicle and price, and the booking is confirmed once you accept.',
    },
    {
        question: 'How much is a taxi from Jeddah Airport to Makkah?',
        answer: 'Starting prices are from SAR 300 in a Toyota Camry sedan, and from SAR 450 in a GMC Yukon. Family vans, group vans and minibuses are quoted on request. The final price depends on the vehicle, date and any extra stops.',
    },
    {
        question: 'How much is a taxi from Makkah to Madinah?',
        answer: 'From SAR 400 in a Toyota Camry, from SAR 550 in a Hyundai Staria and from SAR 1,000 in a GMC Yukon. Going via Badr is from SAR 500 (Camry) or SAR 1,200 (GMC Yukon). Larger vehicles are quoted on request. The drive is about 435–450 km and usually takes 4–5 hours plus stops.',
    },
    {
        question: 'Can we stop for prayer or food on a long journey?',
        answer: 'Yes. Tell us when you book if you want a stop for prayer, food or rest, so it can be planned into the journey. Extra or long stops may change the price, which we confirm in advance.',
    },
    {
        question: 'How do I pay?',
        answer: 'Card payments are accepted. The payment method and timing are confirmed with you when the booking is made.',
    },
    {
        question: 'Do your drivers speak English?',
        answer: 'English-speaking drivers are available. Mention it when you book and we will confirm it with your quote.',
    },
    {
        question: 'Are child seats available?',
        answer: 'Child seats can be requested and are subject to availability. Tell us the children’s ages when you book so we can confirm before your trip.',
    },
    {
        question: 'Do you travel to Bahrain, Qatar, the UAE and other GCC countries?',
        answer: 'Cross-border trips can be requested. Availability depends on the route and vehicle permissions, and travel documents and visas are the traveller’s responsibility. Send us your route for a quote.',
    },
];

export default function HomeFAQ() {
    return (
        <section className="py-20 bg-white border-t border-gray-100" id="faq" aria-labelledby="home-faq">
            <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
                <div>
                    <p className="text-xs font-black text-brand-navy uppercase tracking-widest mb-3">Before you book</p>
                    <h2 id="home-faq" className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-tight">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-4 text-gray-600 leading-relaxed">
                        Can’t find your answer?{' '}
                        <a href="https://wa.me/966575806733?text=Hello%20Haram%20Taxi%20Service%2C%20I%20have%20a%20question%20about%20booking"
                            target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline underline-offset-4">
                            Ask us on WhatsApp
                        </a>.
                    </p>
                </div>

                <div className="divide-y divide-gray-200 border-y border-gray-200">
                    {HOME_FAQS.map(f => (
                        <details key={f.question} className="group">
                            <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                <h3 className="font-semibold text-gray-900 text-base md:text-lg leading-snug">{f.question}</h3>
                                <span aria-hidden="true" className="flex-none mt-0.5 text-xl leading-none text-brand-navy transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="pb-5 -mt-1 text-gray-600 leading-relaxed">{f.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
