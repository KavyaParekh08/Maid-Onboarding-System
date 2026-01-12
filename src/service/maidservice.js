const maidmodel = require("../model/maidmodel");
class MaidService {
  async createmaid(data) {
    try {
      const maid = new maidmodel(data);
      return await maid.save();
    } catch (error) {
      throw new Error("error creating maid: " + error.message);
    }
  }
  async getpagemaids(page = 1, pagesize = 10) {
    page = Number(page);
    pagesize = Number(pagesize);
    if (page < 1) page = 1;
    if (pagesize < 1) pagesize = 10;
    if (pagesize > 100) pagesize = 100;
    const skip = (page - 1) * pagesize;
    const maid = await maidmodel.find().skip(skip).limit(pagesize);
    const total = await maidmodel.countDocuments();
    return {
      data: maid,
      page: page,
      pagesize: pagesize,
      total: total,
      totalpages: Math.ceil(total / pagesize),
    };
  }

  async getallmaids() {
    try {
      return await maidmodel.find();
    } catch (error) {
      throw new Error("error fetching maids: " + error.message);
    }
  }
  async getmaidbyid(id) {
    try {
      return await maidmodel.findById(id);
    } catch (error) {
      throw new Error("error fetching maid by ID:" + error.message);
    }
  }
  async updatemaid(id, data) {
    try {
      return await maidmodel.findByIdAndUpdate(id, data);
    } catch (error) {
      throw new Error("error updating maid info:" + error.message);
    }
  }
  async deletemaid(id) {
    try {
      return await maidmodel.findByIdAndDelete(id);
    } catch (error) {
      throw new Error("error deleteing maid info:" + error.message);
    }
  }
}
module.exports = new MaidService();
