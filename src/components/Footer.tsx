const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-muted-foreground text-sm">
          © Developer Portfolio by{" "}
          <a
            href="https://www.linkedin.com/in/muhammad-usman-0145311b7"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Muhammad Usman
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
