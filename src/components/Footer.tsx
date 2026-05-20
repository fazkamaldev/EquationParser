export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-light border-top mt-auto py-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <span className="text-muted">
              &copy; {year} Equation Parser. All rights reserved.
            </span>
          </div>
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <span className="text-muted small">
              Built with Vite, React, TypeScript &amp; Redux
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
