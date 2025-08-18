import axios from "axios";

export async function identifyUsers(dataPlaneUrl, writeKey) {
  
  const url = `${dataPlaneUrl}/v1/identify`;
  //const authHeader = 'Basic ' + Buffer.from(`${writeKey}:`).toString('base64');

  const payload = {
    userId: "user123",
    traits: {
      name: "Darothi",
      role: "SDET",
      email: "dorothy@example.com",
      plan: "Pro"
    },
    context: {
      source: "automation_testing"
    }
  };

  const response = await axios.post(url, payload, {
    auth: {
      username: writeKey,
      password: ""          
    },
    headers: {
      'Content-Type': 'application/json'
    }
  });

  return response;
}
