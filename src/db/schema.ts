import { int } from 'drizzle-orm/mysql-core';
import { mysqlTable, varchar, boolean, timestamp } from 'drizzle-orm/mysql-core';

// On défini le schéma ici. C'est ce qui sera utilisé pour créer la table dans la base de données.
// On utilise les types de Drizzle pour définir les colonnes de la table.
// Chaque colonne est définie avec un type, une longueur (si applicable) et des contraintes
export const todos = mysqlTable('todos', {
    id: varchar('id', { length: 36 }).primaryKey(),
    text: varchar('text', { length: 500 }).notNull(),
    isCompleted: boolean('is_completed').default(false).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export const users = mysqlTable('users', {
    id: varchar('id', { length: 36 }).primaryKey(),
    email: varchar('email', { length: 50 }).notNull(),
    firstName: varchar('first_name', { length: 50 }).notNull(),
    lastName: varchar('last_name', { length: 50 }).notNull(),
    passwordHash: varchar('passwordHash', { length: 500 }).notNull(),
    role: varchar('role', { length: 10 }).notNull(),
});

export const rooms = mysqlTable('rooms', {
    id: varchar('id', { length: 36 }).primaryKey(),
    bedroomNumber: int('bedroom_number').notNull(),
    bedroomTypeId: varchar('bedroom_type', { length: 20 }).notNull(),
    description: varchar('description', { length: 500 } ).notNull(),
    nbMaxClients: int('nb_max_clients').notNull(),
    sizeInMeterSquare: int('size_m2').notNull(),
    nbBeds: int('nb_beds').notNull(),
    bed1: varchar('bed1', { length: 20 }).notNull(),
    bed2: varchar('bed2', { length: 20 }),
    price: int('price').notNull(),
    nomHotel: varchar('hotel_name', { length: 20 }).notNull(),
    beginningAt: timestamp('begin_at').notNull(),
    endAt: timestamp('end_at').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export const transactions = mysqlTable('transactions', {
    id: varchar('id', { length: 36 }).primaryKey(),
    status: varchar('status', { length: 20 }).notNull(),
});