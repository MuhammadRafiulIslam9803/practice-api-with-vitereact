

const Country = ({country}) => {
    console.log(country)
    return (
        <div className="card">
            <h4>Country Name : {country.name.common}</h4>
            <p>Subregion : {country.subregion}</p>
            <p>Capital : {country.capital}</p>
            <p>Area : {country.area}</p>
            <p>Region : {country.region}</p>
            <p>Flag : {country.flag}</p>

            {/* <p>currencies : {country.currencies}</p> */}
        </div>
    );
};

export default Country;