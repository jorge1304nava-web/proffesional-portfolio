function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 mt-20">

      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">

        <p className="text-text-muted text-sm">
          © {new Date().getFullYear()} — Engineering & Innovation
        </p>

        <p className="text-text-muted text-sm">
          Designed & Developed by Jorge Navacerrada Busquets
        </p>
      </div>

    </footer>
  );
}

export default Footer;