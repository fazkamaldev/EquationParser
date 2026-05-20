import { EquationCard } from './features/equation/EquationCard.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 container py-5">
        <div className="row justify-content-start">
          <div className="col-12 col-md-8 col-lg-6">
            <EquationCard />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
