import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} Tomás Chipont
        </p>
        <p className="footer__meta">
          Designed & built in Buenos Aires
        </p>
      </div>
    </footer>
  );
}
