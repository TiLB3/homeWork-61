interface Props {
  isLoading: boolean;
}

const Spinner: React.FC<Props> = ({isLoading}) => {
  return (
    <>
      {isLoading && (
        <div className="text-center mt-5">
          <div
            className="spinner-border"
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        )
      }
    </>
  );
};

export default Spinner;