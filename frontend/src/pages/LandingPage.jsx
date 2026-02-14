import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50 py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              AI-Assisted Hip Positioning for{' '}
              <span className="text-teal-600">Precision</span> in X-ray Diagnostics
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
            >
              Improve diagnostic accuracy and reduce positioning errors with intelligent 
              image analysis. Ensuring precise leg positioning for every hip X-ray.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-10"
            >
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-4 rounded-xl bg-teal-500 text-white font-medium hover:bg-teal-600 transition-colors shadow-lg"
              >
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h2 className="text-3xl font-bold text-slate-900">Initial Problem Statement</h2>
            <div className="mt-6 p-6 rounded-2xl bg-amber-50 border border-amber-100 shadow-lg">
              <p className="text-lg text-slate-700 leading-relaxed">
                Ensuring precise leg positioning for hip X-rays to improve diagnostic 
                accuracy and reduce errors. Suboptimal positioning can lead to 
                misdiagnosis, repeat exposures, and unnecessary radiation for patients.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clinical Criteria Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 text-center mb-12"
          >
            Refined Clinical Parameters
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Obturator Foramen Symmetry',
                description: 'The obturator foramina should appear symmetric on the AP view. Asymmetry indicates pelvic rotation.',
                icon: '◉',
                color: 'primary',
              },
              {
                title: 'Coccyx–Symphysis Distance',
                description: 'The distance between coccyx and pubic symphysis must be between 1–3 cm for optimal AP pelvis positioning.',
                icon: '↔',
                color: 'accent',
              },
              {
                title: 'Lesser Trochanter Size',
                description: 'Lesser trochanter size must be less than 5 mm. Larger visibility indicates excessive rotation.',
                icon: '●',
                color: 'primary',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600 text-xl mb-4">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-slate-600">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 text-center mb-12"
          >
            Proposed Solutions
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border border-teal-100 shadow-lg"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-teal-500 text-white text-sm font-medium mb-4">
                Solution 1
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Post-Scan AI Quality Control
              </h3>
              <p className="text-slate-600 mb-4">
                An intelligent system that evaluates captured X-ray images after acquisition. 
                Automatically analyzes obturator foramen symmetry, coccyx–symphysis distance, 
                and lesser trochanter size to determine if the image meets clinical standards.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex gap-2">✓ Real-time quality scoring</li>
                <li className="flex gap-2">✓ Reposition feedback when needed</li>
                <li className="flex gap-2">✓ Reduces repeat exposures</li>
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 shadow-lg"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-blue-500 text-white text-sm font-medium mb-4">
                Solution 2
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                AI-Guided Scout Imaging
              </h3>
              <p className="text-slate-600 mb-4">
                A proactive system that provides automatic positioning feedback before final 
                exposure. Uses scout or low-dose preview images to guide technicians toward 
                optimal positioning, minimizing the need for repeats.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex gap-2">✓ Pre-exposure guidance</li>
                <li className="flex gap-2">✓ Lower radiation burden</li>
                <li className="flex gap-2">✓ First-time-right positioning</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-slate-900 text-center mb-12"
          >
            Technology Stack
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {['React', 'Tailwind CSS', 'Framer Motion', 'FastAPI', 'Python', 'AI/ML'].map((tech, i) => (
              <span
                key={tech}
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-medium shadow-lg"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-4"
          >
            Ready to improve your X-ray workflow?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-teal-100 text-lg mb-8"
          >
            Sign in and start analyzing hip X-rays with AI-powered quality control.
          </motion.p>
          <Link
            to="/login"
            className="inline-flex px-8 py-4 rounded-xl bg-white text-teal-600 font-medium hover:bg-teal-50 transition-colors"
          >
            Sign In to Dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}
