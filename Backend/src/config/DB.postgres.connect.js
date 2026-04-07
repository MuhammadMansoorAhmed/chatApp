import { Client } from "pg";

const con = new Client({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "root",
  database: "chat",
});

export const postGresConnect = async () => {
  try {
    con.connect().then(() => console.log("connected to DB"));
  } catch (error) {
    console.log(error);
  }
};
