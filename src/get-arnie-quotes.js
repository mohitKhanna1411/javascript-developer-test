const { httpGet } = require('./mock-http-interface');

/**
 * @param {GetArnieQuotesInput} urls
 * @returns {ArnieQuoteResponse}
 */
const getArnieQuotes = async (urls) => {
  const results = await Promise.all(
    urls.map(async (url) => {
      const response = await httpGet(url);
      const { message } = JSON.parse(response.body);

      return response.status === 200
        ? { 'Arnie Quote': message }
        : { FAILURE: message };
    })
  );

  return results;
};

module.exports = {
  getArnieQuotes,
};