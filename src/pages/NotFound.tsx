import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="wrap py-28 sm:py-40">
    <h1 className="t-page">This page does not exist</h1>
    <p className="lead mt-5">The address may be wrong, or the page may have moved.</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <Link to="/projects" className="btn btn-main">
        See my projects
      </Link>
      <Link to="/" className="btn btn-line">
        Go to the home page
      </Link>
    </div>
  </div>
);

export default NotFound;
