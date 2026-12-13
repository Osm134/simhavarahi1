import pool from '../config/db.js';

export const getProducts = async (req ,res)=>{
    try{
        const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
        res.json(result.rows);
    }catch(error){
        res.status(500).json({message:`Error fetching products`});
    }
};

export const addProduct = async (req, res) => {
  const { name, description, price, original_price, category, badge, image, stock } = req.body;
 
  try {
    const result = await pool.query(
      'INSERT INTO products (name, description, price, original_price, category, badge, image, stock) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [name, description, price, original_price, category, badge, image, stock]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error adding product' });
  }
};
 
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, original_price, category, badge, image, stock } = req.body;
 
  try {
    const result = await pool.query(
      'UPDATE products SET name=$1, description=$2, price=$3, original_price=$4, category=$5, badge=$6, image=$7, stock=$8 WHERE id=$9 RETURNING *',
      [name, description, price, original_price, category, badge, image, stock, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product' });
  }
};
 export const deleteProduct = async (req, res) => {
  const { id } = req.params;
 
  try {
    await pool.query('DELETE FROM products WHERE id=$1', [id]);
    res.json({ message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product' });
  }
};