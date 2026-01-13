export const metadata = {
  title: "Contact Us",
  description: "Get in touch with The Cozy Corner. We'd love to hear from you about book recommendations, questions, or feedback.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 transition-colors py-16">
      <div className="max-w-xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">
            Contact Us
          </h1>
          <p className="text-zinc-600 dark:text-zinc-300">
            We'd love to hear from you
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-lg dark:shadow-zinc-900/50 p-8 transition-colors">
          <form className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                className="w-full border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                className="w-full border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="How can we help you?"
                className="w-full border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-500 resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-black dark:bg-zinc-100 text-white dark:text-zinc-900 py-3 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors font-medium"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}