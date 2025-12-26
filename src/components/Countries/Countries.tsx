import Country from './Country/Country.tsx';
import Spinner from '../UI/Spinner/Spinner.tsx';
import type {ICountry} from '../../types';

interface Props {
  countries: ICountry[];
  clickOnCountry: (alphaCode: string) => void;
  isLoading: boolean;
}

const Countries: React.FC<Props> = ({countries, clickOnCountry,isLoading}) => {
  return (
    <div className="overflow-auto w-25 vh-100 border border-bottom-0">
      <Spinner isLoading={isLoading} />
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