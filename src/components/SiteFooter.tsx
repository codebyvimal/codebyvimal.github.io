import Clock from '@/components/manixh/Clock';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-quote">“The journey itself is the true destination.”</p>
        <p className="footer-made">Built by Vimal Prasath ❤️</p>
        <div className="footer-bottom">
          <span className="footer-copyright">© {new Date().getUTCFullYear()} Vimal Prasath</span>
          <span className="footer-visitors">
            <Clock />
          </span>
        </div>
      </div>
    </footer>
  );
}
