const express = require("express");
const Customer = require("../models/customer");
const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const customer = await Customer.create(req.body);
        res.status(201).json(customer);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

router.get("/", async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json(customers);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

router.get("/:id", async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) {
            return res.status(404).json({message: "Customer not found"});
        }
        res.json(customer);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

router.put("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );
        if (!customer) {
            return res.status(404).json({message: "Customer not found"});
        }
        res.json(customer);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);
        if (!customer) {
            return res.status(404).json({message: "Customer not found"});
        }
        res.json({message: "Customer deleted successfully"});
    } catch (error) {
        res.status(400).json({message: error.message});
    }
});

module.exports = router;