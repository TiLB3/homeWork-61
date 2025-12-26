import './App.css';
import {useState} from 'react';
import Countries from './components/Countries/Countries.tsx';

const App = () => {
  const [countries, setCountries] = useState<ICountry[]>([
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
    {name: 'Kyrgyzstan', alpha3Code: 'KGZ', independent: false},
  ]);
  const [countryAlphaCode, setCountryAlphaCode] = useState<string | null>(null);

  const clickOnCountry = (alphaCode: string) => {
    if (!countryAlphaCode) return;

    setCountryAlphaCode(alphaCode);
  };

  return (
    <>
      <div className="container">
        <div className="row row-cols-2">
          <Countries
            countries={countries}
            clickOnCountry={clickOnCountry}
          />

          <div className="w-75">Информация</div>
        </div>
      </div>
    </>
  );
};


export default App;
