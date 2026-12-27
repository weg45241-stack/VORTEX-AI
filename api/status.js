module.exports = (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  try {
    response.status(200).json({
      configured: Boolean(process.env.OPENAI_API_KEY),
      model: process.env.OPENAI_MODEL || "gpt-4.1",
    });
  } catch (error) {
    response.status(500).json({ error: "Serverless status function failed." });
  }
}
