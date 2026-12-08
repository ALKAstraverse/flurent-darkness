const config = require('flarum-webpack-config')();
config.entry = {forum: './src/forum.js'};
// Release bundles are readable through source in this repository, not public maps.
config.devtool = false;
module.exports = config;
