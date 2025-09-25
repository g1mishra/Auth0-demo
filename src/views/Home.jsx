import { useAuth0 } from "@auth0/auth0-react";
import { Fragment } from "react";
import { Alert } from "reactstrap";
import AggregateApi from "../components/AggregateApi";
import TestAuthApi from "../components/TestAuthApi";

const Home = () => {
  const { isAuthenticated, user } = useAuth0();

  return (
    <Fragment>
      {!isAuthenticated ? null : (
        <Alert color="success">
          <strong>Welcome, {user?.name || user?.email}!</strong> You are authenticated and can now
          call the APIs.
        </Alert>
      )}

      <AggregateApi />
      {/* <TestAuthApi /> */}
    </Fragment>
  );
};

export default Home;
