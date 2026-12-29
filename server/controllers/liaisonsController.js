// Import dependencies
const Liaison = require("../models/liaisonModel");

class LiaisonService {
  // LIST Liaisons
  static list() {
    // Find liaisons
    return Liaison.find({}).then((liaisons) => {
      return liaisons;
    });
  }

  // FIND Liaison (by name)
  static read(liaisonPath) {
    // Find liaison
    return Liaison.find({ name: new RegExp(liaisonPath, "i") }).then((liaison) => {
      return liaison;
    });
  }

  // FIND Liaison (by area)
  static readArea(areaPath) {
    // Find liaison
    return Liaison.find({ area: areaPath }).then((liaison) => {
      return liaison;
    });
  }

  // CREATE Liaison
  static create(liaisonSubmission) {
    let liaison = new Liaison(liaisonSubmission);
    return liaison.save();
  }

  // UPDATE Liaison
  static edit(liaisonPath, liaisonSubmission) {
    // Find liaison
    return Liaison.findOne({ name: new RegExp(liaisonPath, "i") }).then((liaison) => {
      // Update liaison from API and save
      liaison.set(liaisonSubmission);
      liaison.save();
      return liaison;
    });
  }

  // REMOVE Liaison
  static remove(liaisonPath) {
    return Liaison.findOneAndRemove({ name: new RegExp(liaisonPath, "i") }).then((liaison) => {
      return liaison;
    });
  }
}

// Export module
module.exports.LiaisonService = LiaisonService;
