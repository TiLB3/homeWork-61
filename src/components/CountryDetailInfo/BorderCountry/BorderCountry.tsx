import {useCallback, useEffect, useState} from 'react';
import {axiosAPI} from '../../../axiosAPI.ts';
import type {ICountyDetailInfo} from '../../../types';
import {ALPHA_CODE_URL} from '../../../globalsConstants.ts';

interface Props {
  borderAlphaCode: string;
}

const BorderCountry: React.FC<Props> = ({borderAlphaCode}) => {
  const [borderCountry, setBorderCountry] = useState<string | null>();

  const fetchCountryName = useCallback(async () => {
    try {
      const {data: response} = await axiosAPI<ICountyDetailInfo>(ALPHA_CODE_URL + borderAlphaCode);
      setBorderCountry(response.name);
    } catch (err) {
      console.log(err);
    }
  }, [borderAlphaCode]);

  useEffect(() => {
    void fetchCountryName();
  },[fetchCountryName]);

  return (
    <li>{borderCountry}</li>
  );
};

export default BorderCountry;