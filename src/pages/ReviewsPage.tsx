import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight } from 'lucide-react';

const allReviews = [
  {
    name: 'Waqas Sarwar',
    role: 'Hajj Pilgrim - Knee Surgery Rehab',
    rating: 5,
    text: "I had my knee operated, Dr Abu Bakr and Dr Haseeb worked with immense dedication with me for a month just before Hajj. And Allhamdulillah I was able to pray on floor a week before Hajj and managed more than 20km/day in Days of Hajj. JazakAllah for your hardwork lots of prayers for both you.",
    treatment: 'Knee Surgery Rehabilitation',
  },
  {
    name: 'Usman Abdullah',
    role: 'Frozen Shoulder Treatment',
    rating: 5,
    text: "Dr.Muhammad Abubakar at Physioway Clinic provided an exceptional treatment experience, addressing my concerns with expertise and care. Highly recommended for anyone seeking top-notch physiotherapy services in reasonable rates, with proper attention and real care.",
    treatment: 'Frozen Shoulder Treatment',
  },
  {
    name: 'Awais Ansari',
    role: 'Knee Pain Treatment - Family Member',
    rating: 5,
    text: "My father has knee issues and he has been availing Dr. Abubakar's services for quite some time now. He is pretty good at his job and also very kind and polite.",
    treatment: 'Knee Pain Treatment',
  },
  {
    name: 'Ayesha Khan',
    role: 'Back Pain Treatment',
    rating: 5,
    text: "After years of chronic back pain and trying multiple clinics, Physioway finally gave me relief. Dr. Abubakar's approach is different — he actually finds the root cause. Within 3 sessions, I could feel the difference. Highly recommend!",
    treatment: 'Back Pain Treatment',
  },
  {
    name: 'Imran Malik',
    role: 'Sports Injury Rehabilitation',
    rating: 5,
    text: "Had a shoulder injury from cricket that wouldn't heal for months. Physioway's sports rehab program got me back on the field in just 4 weeks. The exercises and manual therapy were exactly what I needed. Best physio in Lahore!",
    treatment: 'Sports Rehabilitation',
  },
  {
    name: 'Sana Raza',
    role: 'Chiropractic Care',
    rating: 5,
    text: "I was skeptical about chiropractic treatment but the results speak for themselves. My neck pain and headaches that I had for 2 years are completely gone. Dr. Abubakar is truly skilled. The clinic is clean and professional.",
    treatment: 'Chiropractic Care',
  },
  {
    name: 'Hamza Ali',
    role: 'Post-Surgery Rehabilitation',
    rating: 5,
    text: "After my ACL surgery, I was told 6 months of rehab minimum. With Physioway's expert guidance, I was back to light jogging in just 3 months. The team is incredibly knowledgeable and supportive throughout the entire process.",
    treatment: 'Post-Surgery Rehab',
  },
  {
    name: 'Nadia Hussain',
    role: 'Neck Pain & Migraines',
    rating: 5,
    text: "I suffered from daily migraines for 3 years and was on heavy medication. After just 5 chiropractic sessions at Physioway, my migraines reduced by 80%. Now, 3 months later, I rarely get them at all. Life changing!",
    treatment: 'Neck Pain Treatment',
  },
  {
    name: 'Khalid Mehmood',
    role: 'Frozen Shoulder',
    rating: 5,
    text: "Was told I'd need surgery for my frozen shoulder. Dr. Abubakar said let's try conservative treatment first. 8 weeks later, full range of motion restored. No surgery needed. Saved me money, pain, and recovery time.",
    treatment: 'Frozen Shoulder Treatment',
  },
  {
    name: 'Farah Siddiqui',
    role: 'Facial Palsy Care',
    rating: 5,
    text: "My mother developed facial palsy and we were very worried. Dr. Abubakar's specialized facial nerve therapy made a visible difference within the first week. After 4 weeks, almost complete recovery. We are so grateful.",
    treatment: 'Facial Palsy Care',
  },
  {
    name: 'Rizwan Ahmed',
    role: 'Chronic Back Pain',
    rating: 5,
    text: "10 years of back pain. Tried everything — medicines, injections, other physios. Physioway was my last hope. Dr. Abubakar found the real problem in the first session. 6 sessions later, I'm pain-free for the first time in a decade.",
    treatment: 'Back Pain Treatment',
  },
  {
    name: 'Samina Batool',
    role: 'Knee Osteoarthritis',
    rating: 5,
    text: "I have knee osteoarthritis and was told I need knee replacement. At 58, I wanted to avoid surgery. Physioway's treatment has given me my mobility back. I can walk, pray, and do household work without pain now.",
    treatment: 'Knee Pain Treatment',
  },
];

export default function ReviewsPage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4047091/pexels-photo-4047091.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-15" />
        <div className="container-narrow relative">
          <div className="text-center">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Patient Testimonials</span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4">Real Stories, Real Results</h1>
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-2xl font-bold text-white">4.9</span>
              <span className="text-gray-400">/5</span>
            </div>
            <p className="text-gray-400">Based on 199+ verified Google reviews</p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-emerald-600">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {[
              { value: '199+', label: 'Google Reviews' },
              { value: '98%', label: '5-Star Rating' },
              { value: '5000+', label: 'Patients Treated' },
              { value: '15+', label: 'Years Experience' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-emerald-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.map((review) => (
              <div key={review.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                <Quote className="w-8 h-8 text-emerald-200 mb-4" />
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">{review.text}</p>
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{review.name}</div>
                      <div className="text-gray-400 text-xs">{review.role}</div>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full font-medium">
                      {review.treatment}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-500 mb-6">Could be your story next.</p>
            <Link to="/book-appointment" className="btn-cta">
              Start Your Recovery Story
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
