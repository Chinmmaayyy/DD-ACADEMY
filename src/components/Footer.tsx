const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-xl font-serif font-bold gold-gradient mb-1">
          DD Chess Academy
        </h3>
        <p className="text-muted-foreground text-sm mb-2">
          Chess Classes – Beginners to Advanced
        </p>
        <p className="text-muted-foreground text-sm mb-4">
          Contact: +91 99206 05578
        </p>
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} DD Chess Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
