import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="text-center py-5"><div className="display-1 fw-bold text-primary">404</div><h1 className="h3 fw-bold">Page not found</h1><p className="text-secondary">The page you requested does not exist.</p><Link to="/" className="btn btn-primary">Go to dashboard</Link></div>;
}
