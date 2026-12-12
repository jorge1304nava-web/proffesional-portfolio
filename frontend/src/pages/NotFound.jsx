import { Link } from "react-router-dom";

export default function NotFound() {

  return (

    <div className="text-center py-32">

      <h1 className="text-8xl font-bold text-lime">
        404
      </h1>

      <p className="text-white/60 mt-4">
        Page not found
      </p>

      <Link to="/" className="text-lime">
        Return to home
      </Link>

    </div>

  );

}