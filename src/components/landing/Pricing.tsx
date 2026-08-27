import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    description: 'Get started with basic document analysis and legal questions.',
    features: [
      '3 document analyses per month',
      '10 legal questions per month',
      'Basic clause detection',
      'Single jurisdiction',
      '7-day chat history',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '₹999',
    period: 'per month',
    description: 'For professionals who need deeper analysis and more questions.',
    features: [
      'Unlimited document analyses',
      'Unlimited legal questions',
      'Advanced risk detection',
      'Multi-jurisdiction support',
      'Full chat history',
      'PDF report downloads',
      'Saved insights',
      'Priority processing',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '₹2,999',
    period: 'per month',
    description: 'For teams handling high volumes of legal documents.',
    features: [
      'Everything in Pro',
      '5 team member seats',
      'Shared document library',
      'Bulk document processing',
      'Custom jurisdiction sets',
      'API access',
      'Dedicated support',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export function Pricing() {
  const navigate = useNavigate();

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-slate-mist/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-soft uppercase tracking-wide">Pricing</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-midnight-500">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Start free. Upgrade when you need more. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative card p-7 ${plan.highlighted ? 'ring-2 ring-indigo-soft shadow-xl shadow-indigo-soft/10' : ''}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="chip bg-gradient-brand text-white border-0 px-4 py-1.5 shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="font-display font-bold text-xl text-midnight-500">{plan.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{plan.description}</p>

              <div className="mt-5 mb-5">
                <span className="font-display text-4xl font-bold text-midnight-500">{plan.price}</span>
                <span className="text-sm text-slate-400 ml-1">/ {plan.period}</span>
              </div>

              <button
                onClick={() => navigate('/signup')}
                className={`w-full ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} mb-6`}
              >
                {plan.cta}
                <ArrowRight size={16} />
              </button>

              <ul className="space-y-3">
                {plan.features.map((feature, fi) => (
                  <li key={fi} className="flex items-start gap-2.5">
                    <Check size={16} className="text-indigo-soft flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
