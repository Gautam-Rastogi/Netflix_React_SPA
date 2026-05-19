import { Link } from "react-router-dom";


function MovieCard({img, slug}) {
    return (
        <>
            <Link to={`/details/${slug}`}>
                <div>
                    <img src={img} className="w-40 h-56 rounded-xl object-cover grow" alt="" />
                </div>
            </Link>
        </>
    );
}

export default MovieCard;