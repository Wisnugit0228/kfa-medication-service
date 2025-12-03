import { pool } from "../config/dbConn.js";


class KFAService {
    async getKfaByName(keyword) {
        if (!keyword) return [];

        // LIKE query untuk partial match
        const sql = `
            SELECT name_obat, display_name, kfa_code, dosage_form_code, dosage_form_name, nama_dagang, manufacturer
            FROM kfa_medications
            WHERE name_obat LIKE ? OR nama_dagang LIKE ?
            LIMIT 100
        `;
        const params = [`%${keyword}%`, `%${keyword}%`];

        const [rows] = await pool.query(sql, params);
        return rows;
    }
}

export default KFAService;