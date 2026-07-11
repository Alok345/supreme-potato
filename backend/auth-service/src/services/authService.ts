import pool from '@jpsip/shared-lib/db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jpsip_key';

export const registerUser = async (userData: any) => {
    const { name, email, password, role_id } = userData;
    
    // Check if user exists
    const [existingUsers]: any = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
        const error: any = new Error('Email already registered');
        error.statusCode = 400;
        throw error;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    
    // Generate simple UUID for now (in production use uuid package)
    const id = `user-${Date.now()}`;

    // Insert user
    await pool.query(
        'INSERT INTO users (id, name, email, password_hash, role_id) VALUES (?, ?, ?, ?, ?)',
        [id, name, email, password_hash, role_id || 1]
    );

    return { id, name, email };
};

export const loginUser = async (email: string, password: string) => {
    const [users]: any = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    
    if (users.length === 0) {
        const error: any = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    
    if (!isMatch) {
        const error: any = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    const token = jwt.sign({ id: user.id, role_id: user.role_id }, JWT_SECRET, { expiresIn: '1d' });
    
    // Remove password hash from response
    delete user.password_hash;
    
    return { user, token };
};
