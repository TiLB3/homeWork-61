import Country from './Country/Country.tsx';

interface Props {
  countries: ICountry[];
  clickOnCountry: (alphaCode: string) => void;
}

const Countries: React.FC<Props> = ({countries, clickOnCountry}) => {
  return (
    <div className="overflow-auto w-25">
      {countries.map((country) => (
        <Country
          key={country.alpha3Code}
          name={country.name}
          clickOnCountry={() => clickOnCountry(country.alpha3Code)}
        />
      ))}
    </div>
  );
};

export default Countries;