import { useNavigate, useRouteError } from 'react-router-dom';
import LinkButton from './LinkButton';

function Error() {
  const navigate = useNavigate();
 const error = useRouteError();
  console.log(error);
  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>{error?.message || "An unexpected error occurred."}</p>
      <LinkButton onClick={() => navigate(-1)}>&larr; Go back</LinkButtonbutton>
    </div>
  );
}

export default Error;
