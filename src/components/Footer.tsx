import { siteContent } from '../data/siteContent';

export function Footer() {
  return (
    <footer>
      <div className="subfooter">
        <div className="container text-center">
          <div className="row">
            <div className="col-md-12">{siteContent.footer.copyright}</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
