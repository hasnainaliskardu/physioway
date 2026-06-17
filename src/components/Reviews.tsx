import { Star, Quote, ThumbsUp } from 'lucide-react';

const reviews = [
  {
    name: 'Waqas Sarwar',
    role: 'Hajj Pilgrim - Knee Surgery Rehab',
    rating: 5,
    text: "I had my knee operated. Dr Abu Bakr and Dr Haseeb worked with immense dedication with me for a month just before Hajj. And Allhamdulillah I was able to pray on floor a week before Hajj and managed more than 20km/day in Days of Hajj. JazakAllah for your hardwork lots of prayers for both you.",
    tag: 'Verified Patient',
  },
  {
    name: 'Usman Abdullah',
    role: 'Frozen Shoulder Treatment',
    rating: 5,
    text: "Dr.Muhammad Abubakar at Physioway Clinic provided an exceptional treatment experience, addressing my concerns with expertise and care. Highly recommended for anyone seeking top-notch physiotherapy services in reasonable rates, with proper attention and real care.",
    tag: 'Verified Patient',
  },
  {
    name: 'Awais Ansari',
    role: 'Knee Pain Treatment - Family Member',
    rating: 5,
    text: "My father has knee issues and he has been availing Dr. Abubakar's services for quite some time now. He is pretty good at his job and also very kind and polite.",
    tag: 'Verified Patient',
  },
  {
    name: 'Ayesha Khan',
    role: 'Back Pain Treatment',
    rating: 5,
    text: "After years of chronic back pain and trying multiple clinics, Physioway finally gave me relief. Dr. Abubakar's approach is different — he actually finds the root cause. Within 3 sessions, I could feel the difference. Highly recommend!",
    tag: 'Verified Patient',
  },
  {
    name: 'Imran Malik',
    role: 'Sports Injury Rehabilitation',
    rating: 5,
    text: "Had a shoulder injury from cricket that wouldn't heal for months. Physioway's sports rehab program got me back on the field in just 4 weeks. The exercises and manual therapy were exactly what I needed. Best physio in Lahore!",
    tag: 'Verified Patient',
  },
  {
    name: 'Sana Raza',
    role: 'Chiropractic Care',
    rating: 5,
    text: "I was skeptical about chiropractic treatment but the results speak for themselves. My neck pain and headaches that I had for 2 years are completely gone. Dr. Abubakar is truly skilled. The clinic is clean and professional.",
    tag: 'Verified Patient',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-gray-50 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-100/50 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container-narrow">
        <div className="text-center mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 rounded-full px-4 py-2 text-sm font-semibold mb-4">
            <ThumbsUp className="w-4 h-4" />
            Patient Testimonials
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Patients{' '}
            <span className="gradient-text">Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">4.9</span>
            <span className="text-gray-400">/5</span>
          </div>
          <p className="text-gray-500">Based on 199+ verified Google reviews</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-up delay-${(i + 1) * 100}`}
            >
              <Quote className="w-8 h-8 text-emerald-200 mb-4" />
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-4 text-sm">{review.text}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                  <div className="text-gray-400 text-xs">{review.role}</div>
                </div>
                <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full font-medium">
                  {review.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">Join 199+ happy patients. Experience the Physioway difference.</p>
        </div>
      </div>
    </section>
  );
}
