import { useParams, useNavigate } from "react-router-dom";

export default function CountryDetails({ countries }) {

  const { name } = useParams();
  const navigate = useNavigate();

 
  const country = countries.find(
    (c) => c.name === name
  );

  
  if (!country) {
    return <h1 className="p-10 text-xl">Loading...</h1>;
  }

  return (
    <div
      className="min-h-screen px-6 py-10"
      style={{
        backgroundColor: "var(--Background)",
        color: "var(--Text)",
      }}
    >

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="px-6 py-2 rounded-md shadow-md mb-10"
        style={{
          backgroundColor: "var(--Elements)",
        }}
      >
        <i className="fa-solid fa-arrow-left mr-3"  ></i>
        Back
      </button>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* Flag */}
        <img
          src={country.flags?.png}
          alt={country.name}
          className="w-full shadow-lg"
        />

        {/* Info */}
        <div className="space-y-4">

          <h1 className="text-3xl font-bold mb-6">
            {country.name}
          </h1>

          <p>
            <span className="font-semibold">Population:</span>{" "}
            {country.population}
          </p>

          <p>
            <span className="font-semibold">Region:</span>{" "}
            {country.region}
          </p>

          <p>
            <span className="font-semibold">Capital:</span>{" "}
            {country.capital}
          </p>

          <p>
            <span className="font-semibold">Native Name:</span>{" "}
            {country.nativeName}
          </p>

          <p>
            <span className="font-semibold">Sub Region:</span>{" "}
            {country.subregion}
          </p>

        </div>

      </div>

    </div>
  );
}