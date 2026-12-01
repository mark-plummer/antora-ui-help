'use strict'

// dark.css is generated from dark.src.css; regenerate it before every gulp run.
require('./scripts/generate-dark-css')()

const builder = require('@djencks/antora-ui-builder')

module.exports = builder
