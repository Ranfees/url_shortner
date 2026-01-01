const Url = require("../models/Url");
const shortid = require("shortid");

exports.getHome = (req, res) => {
  res.render("index", { shortUrl: null });
};

exports.shortenUrl = async (req, res) => {
    
  const { fullUrl } = req.body;

  const shortCode = shortid.generate();

  const newUrl = await Url.create(
    {
      fullUrl,
      shortCode
 });

  res.render("index", { shortUrl: `${req.protocol}://${req.get("host")}/${newUrl.shortCode}` });
};

exports.redirectUrl = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.shortCode });
  res.redirect(url.fullUrl);
};
