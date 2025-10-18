import { useState } from "react";
import { Box, Container, Typography, Divider, Paper } from "@mui/material";
import { Form, Input } from "./components";
import "./App.css";

function App() {
  const [controlledValue, setControlledValue] = useState("");

  const handleFormSubmit = (values: Record<string, any>) => {
    console.log("Form submitted with values:", values);
    alert(JSON.stringify(values, null, 2));
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom>
        Input Component Examples
      </Typography>

      {/* Example 1: Used within Form (controlled by react-hook-form) */}
      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          1. Controlled Field in Form (with react-hook-form)
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          This input is controlled by react-hook-form within a Form component.
          It includes validation and error handling.
        </Typography>
        <Form
          defaultValues={{ username: "", email: "", password: "" }}
          onSubmit={handleFormSubmit}
          submitText="Submit"
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 2 }}>
            <Input
              name="username"
              label="Username"
              rules={{
                required: "Username is required",
                minLength: {
                  value: 3,
                  message: "Username must be at least 3 characters",
                },
              }}
              helperText="Enter your username (min 3 characters)"
            />
            <Input
              name="email"
              label="Email"
              type="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              }}
              helperText="Enter your email address"
            />
            <Input
              name="password"
              label="Password"
              type="password"
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              }}
              helperText="Enter your password (min 6 characters)"
            />
          </Box>
        </Form>
      </Paper>

      <Divider sx={{ my: 4 }} />

      {/* Example 2: Standalone Controlled Component */}
      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          2. Standalone Controlled Component
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          This input is controlled manually using React state (value/onChange).
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Input
            name="controlled"
            label="Controlled Input"
            value={controlledValue}
            onChange={(e) => setControlledValue(e.target.value)}
            helperText="Type something here"
          />
          <Typography variant="body2">
            Current value: <strong>{controlledValue || "(empty)"}</strong>
          </Typography>
        </Box>
      </Paper>

      <Divider sx={{ my: 4 }} />

      {/* Example 3: Uncontrolled Component */}
      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          3. Uncontrolled Component
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          This input is uncontrolled with a default value. The value is managed
          by the DOM.
        </Typography>
        <Input
          name="uncontrolled"
          label="Uncontrolled Input"
          defaultValue="Default value"
          helperText="This has a default value"
        />
      </Paper>
    </Container>
  );
}

export default App;
