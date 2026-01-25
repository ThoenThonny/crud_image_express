import conn from "../configs/db.js";

export const creatprd = async (prd) =>{
    const sql = `INSERT INTO product_tbl (prd_name, prd_qty, prd_price, prd_image, prd_image_publicid)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`
    return await conn.query(sql,prd);
}