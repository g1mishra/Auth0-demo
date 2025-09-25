import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import { Alert, Button, Card, CardBody, Form, FormGroup, Input, Label } from "reactstrap";

const TestAuthApi = () => {
  const { getAccessTokenSilently } = useAuth0();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "Hello from BuildShip API Demo",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const callApi = async (e) => {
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

      const response = await fetch("https://5t2k3j.buildship.run/auth-request", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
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
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-4">
      <CardBody>
        <h3>Call BuildShip API</h3>
        <p className="text-muted">
          Endpoint: <code>https://5t2k3j.buildship.run/auth-request</code>
        </p>

        <Form onSubmit={callApi}>
          <FormGroup>
            <Label for="name">name</Label>
            <Input
              name="name"
              id="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
            />
          </FormGroup>

          <Button color="primary" type="submit" disabled={loading} block>
            {loading ? "Sending Request..." : "Call API"}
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

export default TestAuthApi;
