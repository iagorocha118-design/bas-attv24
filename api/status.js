module.exports = async function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({
    status: 'online',
    version: 'V24 Pace Intelligence',
    message: 'API pronta para integração do feed Superbet.'
  }));
}
