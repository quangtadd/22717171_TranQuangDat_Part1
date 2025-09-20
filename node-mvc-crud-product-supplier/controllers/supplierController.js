const Supplier = require('../models/supplier');

// Lấy danh sách supplier
exports.getSuppliers = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
};

// Hiển thị form thêm mới
exports.newSupplier = (req, res) => {
  res.render('suppliers/new');
};

// Tạo supplier mới
exports.createSupplier = async (req, res) => {
  await Supplier.create(req.body);
  res.redirect('/suppliers');
};

// Hiển thị form edit
exports.editSupplier = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  res.render('suppliers/edit', { supplier });
};

// Update supplier
exports.updateSupplier = async (req, res) => {
  await Supplier.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/suppliers');
};

// Xóa supplier
exports.deleteSupplier = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
