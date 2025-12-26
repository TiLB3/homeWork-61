interface Props {
  name: string;
  clickOnCountry: React.MouseEventHandler;
}

const Country: React.FC<Props> = ({name}) => {
  return (
    <div className="country p-2 fw-bold border-1 border-bottom">{name}</div>
  );
};

export default Country;