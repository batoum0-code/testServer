'use strict';

/**
 * rooms router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::rooms.rooms');
