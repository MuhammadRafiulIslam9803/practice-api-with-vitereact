import { use } from "react";
import Country from "../Country/Country";


const Countries = ({countriesData}) => {
    const countries = use(countriesData)
    return (
        <div>
            <h3>All Countries Details are here</h3>
            <div className="display">
                {
                    countries.map((country) => (
                        <Country key={country.cca3} country={country}></Country>
                    ))
                }
            </div>
        </div>
    );
};

export default Countries;