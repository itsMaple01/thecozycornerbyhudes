import Image from "next/image";

export const metadata = {
  title: "About Us",
  description: "Learn about The Cozy Corner, an online bookstore dedicated to connecting readers with meaningful stories. Discover our mission, values, and passion for curated book recommendations.",
  openGraph: {
    title: "About The Cozy Corner | Our Story",
    description: "Learn about our mission to connect readers with books that inspire, comfort, and transform.",
    images: ["/images/book1.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 transition-colors py-16">
      <article className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            About The Cozy Corner
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto">
            A passion for books, a love for readers, and a commitment to creating meaningful connections through literature.
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-lg dark:shadow-zinc-900/50 p-8 md:p-12 mb-12 transition-colors">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Our Story
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4 leading-relaxed">
              The Cozy Corner was born from a simple belief: books are more than just pages and words. They are companions during quiet evenings, teachers in moments of curiosity, and friends that understand us in ways others cannot.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Founded by book lovers for book lovers, we created The Cozy Corner as a refuge from the overwhelming noise of mass market algorithms. Here, every book is hand selected, every recommendation is thoughtful, and every reader is welcomed into a community that values quality over quantity.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Our Mission
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              We exist to help readers discover books that resonate with their souls. Whether you seek adventure, wisdom, comfort, or inspiration, we curate collections that speak to the heart of what makes reading transformative. Our goal is simple: to make finding your next favorite book feel like coming home.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              What We Believe
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-zinc-50 dark:bg-zinc-700 rounded-lg transition-colors">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Quality Over Quantity
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 text-sm">
                  Every book in our collection is carefully chosen for its ability to move, teach, or inspire readers.
                </p>
              </div>
              <div className="p-6 bg-zinc-50 dark:bg-zinc-700 rounded-lg transition-colors">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Readers First
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 text-sm">
                  Your reading experience matters most. We prioritize recommendations that truly serve your interests and tastes.
                </p>
              </div>
              <div className="p-6 bg-zinc-50 dark:bg-zinc-700 rounded-lg transition-colors">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Thoughtful Curation
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 text-sm">
                  No algorithms, just passionate readers who understand the magic of a perfectly matched book.
                </p>
              </div>
              <div className="p-6 bg-zinc-50 dark:bg-zinc-700 rounded-lg transition-colors">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  Community Focused
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 text-sm">
                  We are building a space where readers feel welcomed, understood, and excited to share their love of books.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Why Choose Us
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-4 leading-relaxed">
              In a world of endless options and aggressive marketing, The Cozy Corner offers something different: authenticity. We are not trying to sell you the most books. We are trying to help you find the right books.
            </p>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Our team consists of avid readers who spend their days immersed in literature across genres. We understand that finding the perfect book is personal, and we take that responsibility seriously. When you shop with us, you are not just buying a book. You are trusting us to enrich your reading journey.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
              Join Our Community
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 mb-6 leading-relaxed">
              The Cozy Corner is more than a bookstore. It is a gathering place for those who believe in the power of stories. Whether you are a lifelong bibliophile or just beginning your reading adventure, we invite you to explore our collections and become part of our growing community.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="/books"
                className="inline-flex h-12 items-center justify-center rounded-full bg-black dark:bg-zinc-100 px-6 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                Explore Our Books
              </a>
              <a
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-600 px-6 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors text-zinc-900 dark:text-zinc-50"
              >
                Get in Touch
              </a>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}