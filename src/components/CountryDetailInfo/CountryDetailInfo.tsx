import {useCallback, useEffect, useState} from 'react';
import type {ICountyDetailInfo} from '../../types';
import {axiosAPI} from '../../axiosAPI.ts';
import Spinner from '../UI/Spinner/Spinner.tsx';
import {ALPHA_CODE_URL} from '../../globalsConstants.ts';
import BorderCountry from './BorderCountry/BorderCountry.tsx';

interface Props {
  countryAlphaCode: string | null,
}

const CountryDetailInfo: React.FC<Props> = ({countryAlphaCode}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [countryInfo, setCountryInfo] = useState<ICountyDetailInfo | null>(null);

  const fetchCountryDetails = useCallback(async () => {
    if (!countryAlphaCode) return;

    try {
      setIsLoading(true);
      const {data: response} = await axiosAPI<ICountyDetailInfo>(ALPHA_CODE_URL + countryAlphaCode);
      const countryData = {
        name: response.name,
        capital: response.capital,
        flags: response.flags,
        subregion: response.subregion,
        region: response.region,
        population: response.population,
        demonym: response.demonym,
        area: response.area,
        borders: response.borders
      };

      setCountryInfo(countryData);

      console.log(countryData);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);

    }

  }, [countryAlphaCode]);

  useEffect(() => {
    void fetchCountryDetails();
  }, [fetchCountryDetails]);

  return (
    <div className="w-75 p-5  border-1 border">
      <Spinner isLoading={isLoading} />

      {countryInfo ? (
        <div>
          <div className="d-flex justify-content-between">
            <div>
              <h2 className="mb-5">{countryInfo?.name}</h2>
              <p><strong>Capital:</strong> {countryInfo?.capital}</p>
              <p><strong>Population:</strong> {countryInfo?.population}</p>
              <p><strong>Demonym:</strong> {countryInfo?.demonym}</p>
              <p><strong>Region:</strong> {countryInfo?.region}</p>
              <p><strong>SubRegion:</strong> {countryInfo?.subregion}</p>
              <p><strong>Area:</strong> {countryInfo?.area} km²</p>
            </div>
            <div className="w-25">
              <img
                className="w-100 h-auto rounded"
                src={countryInfo?.flags.svg}
                alt={countryInfo?.name}
              />
            </div>

          </div>
          <div className="mt-5">

            {countryInfo?.borders ? (
                <>
                  <h5>Borders with:</h5>
                  <ul>
                    {countryInfo?.borders.map((border) => (
                      <BorderCountry borderAlphaCode={border} />
                    ))}
                  </ul>
                </>
              )
              :
              <h3 className='text-center'>This country doesn't have borders</h3>
            }
          </div>
        </div>
      )
        :
        <h4  className='text-center'>Please select Country!!!</h4>
      }

    </div>
  );
};

export default CountryDetailInfo;