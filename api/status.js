module.exports = (request, response) => {
  response.status(200).json({
    configured: typeof process.env.OPENAI_API_KEY === "string" && process.env.OPENAI_API_KEY.length > 10,
    model: process.env.OPENAI_MODEL || "gpt-4.1",
  });
}
