import { hotels } from "../jsfiles/hotels.js";
import mysql from "mysql2/promise";

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "GRPrak@081107",
    database: "cove_db",
    allowPublicKeyRetrieval: true
});

for(const hotel of hotels){
    await db.execute(
        `INSERT INTO  hotels (id, name, recommended, city, type, rating, reviews, wifi, pool, spa, gym, restaurant, parking, cover_image, pool_image, restaurant_image, description) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        [hotel.id, hotel.name, hotel.recommended, hotel.city, hotel.type, hotel.rating, hotel.reviews, hotel.amenities.wifi, hotel.amenities.pool, hotel.amenities.spa, hotel.amenities.gym, hotel.amenities.restaurant, hotel.amenities.parking, hotel.images.cover, hotel.images.pool, hotel.images.restaurant, hotel.description]
    );
    for(const r of hotel.room){
        await db.execute(
            `INSERT INTO rooms (hotel_id, name, price, image, guests, bed, breakfast, refundable) VALUES (?,?,?,?,?,?,?,?)`,
            [hotel.id, r.name, r.price, r.image, r.guests, r.bed, r.breakfast, r.refundable]
        );
    }
    console.log(`Inserted hotel: ${hotel.name}`);
}

console.log("Data migration completed successfully!");
await db.end();