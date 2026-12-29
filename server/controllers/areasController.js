// Import dependencies
const Area = require("../models/areaModel");

class AreaService {
  // LIST Areas
  static list() {
    // Find areas
    return Area.find({}).then((areas) => {
      return areas;
    });
  }

  // FIND Area (by area)
  static read(areaPath) {
    // Find area
    return Area.find({ area: areaPath }).then((area) => {
      return area;
    });
  }

  // CREATE Area
  static create(areaSubmission) {
    let area = new Area(areaSubmission);
    return area.save();
  }

  // UPDATE Area
  static edit(areaPath, areaSubmission) {
    // Find area
    return Area.findOne({ area: areaPath }).then((area) => {
      // Update area from API and save
      area.set(areaSubmission);
      area.save();
      return area;
    });
  }

  // REMOVE Area
  static remove(areaPath) {
    return Area.findOneAndRemove({ area: areaPath }).then((area) => {
      return area;
    });
  }
}

// Export module
module.exports.AreaService = AreaService;
