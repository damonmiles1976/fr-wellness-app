exports.handler = async function(event, context) {
  // Only allow POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" })
    };
  }

  try {
    const { systemPrompt, sectionId, ping } = JSON.parse(event.body);
    
    // Support testing function availability
    if (ping) {
      return {
        statusCode: 200,
        body: JSON.stringify({ message: "pong" })
      };
    }

    if (!systemPrompt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "systemPrompt is required" })
      };
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Anthropic API Key is not configured on the server." })
      };
    }

    // Call Anthropic API using global fetch
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1500,
        temperature: 0.4,
        system: systemPrompt,
        messages: [
          { role: 'user', content: `Generate section ${sectionId || 'S01'} for the client.` }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: `Anthropic API error: ${response.statusText}`, details: errorText })
      };
    }

    const data = await response.json();
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
