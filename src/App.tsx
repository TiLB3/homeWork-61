import './App.css';
import {useCallback, useEffect, useState} from 'react';
import Countries from './components/Countries/Countries.tsx';
import {axiosAPI} from './axiosAPI.ts';
import CountryDetailInfo
  from './components/CountryDetailInfo/CountryDetailInfo.tsx';
import type {ICountry} from './types';

const App = () => {
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [countryAlphaCode, setCountryAlphaCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const COUNTRIES_URL = 'all?fields=alpha3Code,name';

  const getAllCountries = useCallback(async () => {
    try {
      setIsLoading(true);
      const {data: response} = await axiosAPI<ICountry[]>(COUNTRIES_URL);

      setCountries(response);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }

  },[]);

  useEffect(() => {
    void getAllCountries();
  },[getAllCountries]);

  const clickOnCountry = (alphaCode: string) => {
    if (!alphaCode) return;


    setCountryAlphaCode(alphaCode);
  };

  return (
    <>
      <div className="container mt-5">
        <h1 className="text-center">Country Info</h1>
        <div className="row row-cols-2">
          <Countries
            isLoading={isLoading}
            countries={countries}
            clickOnCountry={clickOnCountry}
          />

          <CountryDetailInfo countryAlphaCode={countryAlphaCode}/>
        </div>
      </div>
    </>
  );
};


export default App;
