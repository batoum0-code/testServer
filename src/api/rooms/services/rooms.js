'use strict';

/**
 * rooms service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::rooms.rooms');
