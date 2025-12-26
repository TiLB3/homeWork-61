interface Props {
  name: string;
  clickOnCountry: React.MouseEventHandler;
}

const Country: React.FC<Props> = ({name, clickOnCountry}) => {
  return (
    <div
      className="country p-2 fw-bold border-1 border-bottom"
      onClick={clickOnCountry}
    >{name}</div>
  );
};

export default Country;