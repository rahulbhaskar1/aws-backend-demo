const mongoose = require("mongoose");
const Repository = require("../models/repoModel");
const User = require("../models/userModel");
const Issue = require("../models/issueModel");

const createIssue = async (req, res) => {
  const { title, description } = req.body;
  const { id } = req.params;
  try {
    const newIssue = new Issue({
      title,
      description,
      repository: id,
    });

    await newIssue.save();

    res.status(201).json(newIssue);
  } catch (error) {
    console.error("Error during issue creation : ", error.message);
    res.status(500).send("Server error");
  }
};

const updateIssueById = async (req, res) => {
  const { title, description, status } = req.body;
  const { id } = req.params;
  try {
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found!" });
    }
    issue.title = title;
    issue.description = description;
    issue.status = status;

    const updatedIssue = await issue.save();
    res.json({ message: "Issue updated", issue: updatedIssue });
  } catch (error) {
    console.error("Error during issue updation  : ", error.message);
    res.status(500).send("Server error");
  }
};

const deleteIssueById = async (req, res) => {
  const { id } = req.params;
  try {
    const issue = await Issue.findByIdAndDelete(id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found!" });
    }
    res.json({ message: "Issue deleted" });
  } catch (error) {
    console.error("Error during issue deletion : ", error.message);
    res.status(500).send("Server error");
  }
};

const getAllIssues = async (req, res) => {
  const { id } = req.params;
  try {
    const issues = await Issue.find({ repository: id });
    if (!issues) {
      return res.status(404).json({ message: "Issue not found!" });
    }
    res.status(200).json(issues);
  } catch (error) {
    console.error("Error during issue deletion : ", error.message);
    res.status(500).send("Server error");
  }
};

const getIssueById = async (req, res) => {
  const { id } = req.params;
  try {
    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found!" });
    }
    res.json(issue);
  } catch (error) {
    console.error("Error during issue  : ", error.message);
    res.status(500).send("Server error");
  }
};

module.exports = {
  createIssue,
  updateIssueById,
  deleteIssueById,
  getAllIssues,
  getIssueById,
};
