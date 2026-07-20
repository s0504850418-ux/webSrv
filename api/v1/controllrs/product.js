const productModel = require('../modoels/product');

module.exports = {
    getAll: async (req, res) => {
        try {
            const data = await productModel.find().lean();
            return res.render("products",{layouts:"main",data})
        }
        catch (err) {
            res.status(500).json(err);
        }
    },

    getById: async (req, res) => {
        try {
            const pid = req.params.pid;
            const data = await productModel.find({ pid }).lean();
            let prod = {};
            if (data.length > 0)
                prod = data[0];
            return res.render("product", { layouts: "main", prod });
        }
        catch (err) {
            res.status(500).json(err);
        }
    },

    delete: async (req, res) => {
        try {
            const pid = req.params.pid;
            const data = await productModel.deleteOne({ pid: pid });
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },

    update: async (req, res) => {
        try {
            const pid = req.params.id;
            const data = await productModel.findOneAndUpdate({ pid: pid }, req.body, { new: true });
            return res.status(200).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    },

    add: async (req, res) => {
        try {
            // יוצר instance חדש של ה-model עם הנתונים שהגיעו ב-body
            const product = new productModel(req.body);

            // save() שומר את המסמך ב-MongoDB
            const data = await product.save();

            // 201 = Created (נוצר בהצלחה) - שונה מ-200 שזה רק "הצלחה"
            return res.status(201).json(data);
        }
        catch (err) {
            res.status(500).json(err);
        }
    }

};
