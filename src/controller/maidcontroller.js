const maidmodel = require("../model/maidmodel");
const MaidService = require("../service/maidservice");

exports.createmaid = async (req, res) => {
  try {
    const maid = await MaidService.createmaid(req.body);
    res.status(201).json(maid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getallmaids = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const pagesize = Number(req.query.pagesize) || 10;
    const { search } = req.query;

    const query = {};

    if (search) {
      if (/^[0-9a-fA-F]{24}$/.test(search)) {
        query._id = search;
      } else {
        const searchRegex = { $regex: search, $options: "i" };
        query.$or = [{ name: searchRegex }];
        query.$or.push({ jobrole: searchRegex });
        query.$or.push({ sex: searchRegex });
        query.$or.push({ age: isNaN(Number(search)) ? -1 : Number(search) });
        query.$or.push({ workinghours: searchRegex });
      }
    }
    const total = await maidmodel.countDocuments(query);
    const data = await maidmodel
      .find(query)
      .skip((page - 1) * pagesize)
      .limit(pagesize);

    const response = {
      data: data,
      page: page,
      pagesize: pagesize,
      total: total,
      totalpages: Math.ceil(total / pagesize),
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error in getallmaids:", error);
    res.status(500).json({ message: error.message });
  }
};

exports.getbyid = async (req, res) => {
  try {
    const maid = await MaidService.getmaidbyid(req.params.id);
    res.status(200).json(maid);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.updatemaid = async (req, res) => {
  try {
    const maid = await MaidService.updatemaid(req.params.id, req.body);
    res.status(200).json({ message: "Maid updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deletemaid = async (req, res) => {
  try {
    const maid = await MaidService.deletemaid(req.params.id);
    res.status(200).json({ message: "Maid deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
