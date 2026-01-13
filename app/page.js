import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Home",
  description: "Welcome to The Cozy Corner - Your curated online bookstore with hand-picked book recommendations. Browse fiction, classics, self-help, and children's books.",
  openGraph: {
    title: "The Cozy Corner | Curated Online Bookstore",
    description: "Discover hand-picked book recommendations at The Cozy Corner",
    images: ["/images/book1.png"],
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900 transition-colors">
      <main className="flex w-full max-w-3xl flex-col items-center gap-10 py-24 px-10 bg-white dark:bg-zinc-800 rounded-lg shadow-lg dark:shadow-zinc-900/50 transition-colors">
        <Image
          src="/images/book1.png"
          alt="Featured book cover at The Cozy Corner online bookstore"
          width={120}
          height={160}
          priority
          sizes="(max-width: 768px) 100vw, 120px"
          className="rounded shadow-md"
        />
        
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Welcome to The Cozy Corner
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">
            A cozy online bookstore with hand-picked recommendations for every
            reader. Discover your next favorite book today.
          </p>
        </div>
        
        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/books"
            className="flex h-12 items-center justify-center rounded-full bg-black dark:bg-zinc-100 px-6 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            Browse Our Books
          </Link>
          <Link
            href="/about"
            className="flex h-12 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-600 px-6 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors text-zinc-900 dark:text-zinc-50"
          >
            Learn More About Us
          </Link>
        </div>
        
        <section className="mt-12 text-center max-w-2xl">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Why Choose The Cozy Corner?
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">
            At The Cozy Corner, we believe books are more than stories—they're companions. 
            Our curated collection spans fiction, non-fiction, classics, and new releases, 
            carefully chosen to inspire every type of reader. Whether you're seeking 
            timeless literature or modern favorites, we've got recommendations tailored 
            just for you.
          </p>
        </section>
        
        <section className="mt-12 w-full">
          <h2 className="text-2xl font-semibold text-center text-zinc-900 dark:text-zinc-50">
            Explore Our Collections
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-6 text-zinc-700 dark:text-zinc-300">
            <li className="p-4 bg-zinc-50 dark:bg-zinc-700 rounded-lg text-center hover:bg-zinc-100 dark:hover:bg-zinc-600 transition-colors">
              <strong>Fiction & Literature</strong>
              <p className="text-sm mt-2 text-zinc-600 dark:text-zinc-400">Explore captivating stories</p>
            </li>
            <li className="p-4 bg-zinc-50 dark:bg-zinc-700 rounded-lg text-center hover:bg-zinc-100 dark:hover:bg-zinc-600 transition-colors">
              <strong>History & Culture</strong>
              <p className="text-sm mt-2 text-zinc-600 dark:text-zinc-400">Learn from the past</p>
            </li>
            <li className="p-4 bg-zinc-50 dark:bg-zinc-700 rounded-lg text-center hover:bg-zinc-100 dark:hover:bg-zinc-600 transition-colors">
              <strong>Self-Help & Inspiration</strong>
              <p className="text-sm mt-2 text-zinc-600 dark:text-zinc-400">Transform your life</p>
            </li>
            <li className="p-4 bg-zinc-50 dark:bg-zinc-700 rounded-lg text-center hover:bg-zinc-100 dark:hover:bg-zinc-600 transition-colors">
              <strong>Children's Books</strong>
              <p className="text-sm mt-2 text-zinc-600 dark:text-zinc-400">Spark young imaginations</p>
            </li>
          </ul>
        </section>
        
        <section className="mt-12 text-center max-w-2xl">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            About The Cozy Corner
          </h2>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">
            Founded with a love for reading, The Cozy Corner is an online bookstore 
            dedicated to connecting readers with books that matter. We prioritize 
            quality recommendations, affordable prices, and a cozy browsing experience 
            that feels like stepping into your favorite local bookshop.
          </p>
        </section>
        

      </main>
    </div>
  );
}