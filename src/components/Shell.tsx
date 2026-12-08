import Header from "./Header";
import Footer from "./Footer";

// Gemensam ram för listsidor: sidhuvud, innehåll och sidfot.
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-14">{children}</main>
      <Footer />
    </div>
  );
}
