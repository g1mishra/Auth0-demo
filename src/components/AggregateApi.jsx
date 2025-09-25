import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import { Alert, Button, Card, CardBody, Form } from "reactstrap";

const AggregateApi = () => {
  const { getAccessTokenSilently } = useAuth0();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const sendAuthenticatedRequest = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let token;
      try {
        token = await getAccessTokenSilently();
      } catch (error) {
        console.error("Error getting access token:", error);
      }

      const response = await fetch("https://bjv3tm.buildship.run/v1/aggregate", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseData = await response.json();

      if (response.ok) {
        console.log("Request sent successfully:", responseData);
        setResult(responseData);
      } else {
        throw new Error(`HTTP ${response.status}: ${responseData.message || "Request failed"}`);
      }
    } catch (err) {
      console.error("Error sending authenticated request:", err);
      console.error("Error details:", {
        message: err.message,
        stack: err.stack,
        name: err.name,
      });
      setError(`${err.name}: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-4">
      <CardBody>
        <h3>Aggregate API</h3>
        <p className="text-muted">
          Endpoint: <code>https://bjv3tm.buildship.run/v1/aggregate</code>
        </p>

        <Form onSubmit={sendAuthenticatedRequest}>
          <Button color="success" type="submit" disabled={loading} block>
            {loading ? "Sending Request..." : "Send Authenticated Request"}
          </Button>
        </Form>

        {error && (
          <Alert color="danger" className="mt-3">
            <strong>Error:</strong> {error}
          </Alert>
        )}

        {result && (
          <div className="mt-3">
            <h5>API Response:</h5>
            <span>{JSON.stringify(result, null, 2)}</span>
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default AggregateApi;
